import { randomBytes } from "node:crypto";

import { CONSTANTS } from "../configs/constants.js";
import { ARTICLE_STATUS, ORDER_STATUS } from "../configs/enum.js";
import { messageNotFound } from "../configs/messages.js";
import Article from "../models/article.model.js";
import Order from "../models/order.model.js";
import { AppError } from "../utils/app-error.js";
import { getFinalPrice } from "../utils/price.util.js";

const { BANK, USD_TO_VND } = CONSTANTS;

const generateTransferCode = () => randomBytes(4).toString("hex").toUpperCase();

const buildQrUrl = (amount, transferCode) =>
  `https://img.vietqr.io/image/${BANK.bankName}-${BANK.accountNumber}-compact.png` +
  `?amount=${amount}&addInfo=${transferCode}&accountName=${encodeURIComponent(BANK.accountName)}`;

const ensureFound = (order) => {
  if (!order) throw AppError.notFound(messageNotFound("Order"));
  return order;
};

export const orderService = {
  async create(articleId, userId) {
    const article = await Article.findOne({
      _id: articleId,
      status: ARTICLE_STATUS.PUBLISHED,
    }).lean();
    if (!article) throw AppError.notFound(messageNotFound("Article"));

    const order = await Order.create({
      article: article._id,
      user: userId,
      amount: getFinalPrice(article.price, article.discount),
      transferCode: generateTransferCode(),
    });
    const transferAmount = Math.round(order.amount * USD_TO_VND);

    return {
      orderId: order._id,
      amount: order.amount,
      transferAmount,
      transferCode: order.transferCode,
      qrUrl: buildQrUrl(transferAmount, order.transferCode),
      bank: BANK,
      status: order.status,
    };
  },

  async getById(id) {
    const order = ensureFound(await Order.findById(id).populate("article").lean());

    // The download link is released only once the order is paid.
    if (order.status !== ORDER_STATUS.PAID) delete order.article?.workflow;

    return order;
  },

  async markPaid(id) {
    const order = await Order.findByIdAndUpdate(
      id,
      { status: ORDER_STATUS.PAID, paidAt: new Date() },
      { returnDocument: "after" },
    )
      .populate("article")
      .lean();

    return ensureFound(order);
  },
};
