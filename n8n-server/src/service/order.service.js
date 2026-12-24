import { randomBytes } from "node:crypto";

import { Types } from "mongoose";

import { CONSTANTS } from "../configs/constants.js";
import { ARTICLE_STATUS, ORDER_STATUS } from "../configs/enum.js";
import { logger } from "../configs/logger.js";
import { messageNotFound } from "../configs/messages.js";
import Article from "../models/article.model.js";
import Order from "../models/order.model.js";
import { AppError } from "../utils/app-error.js";
import { getFinalPrice } from "../utils/price.util.js";

const { BANK, USD_TO_VND } = CONSTANTS;

const TRANSFER_CODE_PREFIX = "NHUB";
const TRANSFER_CODE_PATTERN = new RegExp(`${TRANSFER_CODE_PREFIX}[0-9A-F]{8}`);

const generateTransferCode = () =>
  TRANSFER_CODE_PREFIX + randomBytes(4).toString("hex").toUpperCase();

// Banks may change the case of the content or insert spaces and punctuation.
const findTransferCode = (content) =>
  content?.toUpperCase().replace(/[^0-9A-Z]/g, "").match(TRANSFER_CODE_PATTERN)?.[0];

const buildQrUrl = (amount, transferCode) =>
  `https://img.vietqr.io/image/${BANK.bankName}-${BANK.accountNumber}-compact.png` +
  `?amount=${amount}&addInfo=${transferCode}&accountName=${encodeURIComponent(BANK.accountName)}`;

const toOrderDetails = async (order) => {
  if (!order) throw AppError.notFound(messageNotFound("Order"));

  const { _id, article: articleId, amount, transferCode, status } = order;
  const transferAmount = order.transferAmount ?? Math.round(amount * USD_TO_VND);
  const details = {
    orderId: _id,
    amount,
    transferAmount,
    transferCode,
    qrUrl: buildQrUrl(transferAmount, transferCode),
    bank: BANK,
    status,
  };
  if (status !== ORDER_STATUS.PAID) return details;

  // The download link is released only once the order is paid.
  const article = await Article.findById(articleId).select("workflow").lean();
  return { ...details, workflow: article?.workflow ?? null };
};

export const orderService = {
  async create(articleId, userId) {
    const article = await Article.findOne({
      _id: articleId,
      status: ARTICLE_STATUS.PUBLISHED,
    }).lean();
    if (!article) throw AppError.notFound(messageNotFound("Article"));

    const amount = getFinalPrice(article.price, article.discount);
    const order = await Order.create({
      // The ID gives access to the download, so it must not be guessable like a default ObjectId.
      _id: new Types.ObjectId(randomBytes(12)),
      article: article._id,
      user: userId,
      amount,
      transferAmount: Math.round(amount * USD_TO_VND),
      transferCode: generateTransferCode(),
    });

    return toOrderDetails(order);
  },

  async getById(id) {
    return toOrderDetails(await Order.findById(id).lean());
  },

  async markPaid(id) {
    const order = await Order.findByIdAndUpdate(
      id,
      { status: ORDER_STATUS.PAID, paidAt: new Date() },
      { returnDocument: "after" },
    ).lean();

    return toOrderDetails(order);
  },

  // Repeated deliveries are harmless: only a pending order can become paid.
  async payByTransfer({ id: transactionId, transferType, transferAmount, content }) {
    if (transferType !== "in") return;

    const transferCode = findTransferCode(content);
    const order =
      transferCode &&
      (await Order.findOneAndUpdate(
        {
          transferCode,
          status: ORDER_STATUS.PENDING,
          transferAmount: { $lte: transferAmount },
        },
        { status: ORDER_STATUS.PAID, paidAt: new Date(), transactionId },
      ).lean());

    if (order) {
      logger.info(`Order ${transferCode} paid by SePay transaction ${transactionId}`);
    } else if (!(await Order.exists({ transactionId }))) {
      // Wrong content, too little money or an order paid twice: needs a manual check.
      logger.warn(`SePay transaction ${transactionId} (${transferAmount} VND) matches no order`);
    }
  },
};
