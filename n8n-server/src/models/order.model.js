import mongoose from "mongoose";

import { ORDER_STATUS } from "../configs/enum.js";

const orderSchema = new mongoose.Schema(
  {
    article: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Article",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    amount: {
      type: Number,
      required: true,
    },
    // Amount in VND that the bank transfer must reach.
    transferAmount: Number,
    transferCode: {
      type: String,
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: Object.values(ORDER_STATUS),
      default: ORDER_STATUS.PENDING,
    },
    paidAt: Date,
    // SePay transaction that paid the order; empty when an admin confirmed it.
    transactionId: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
