import { Schema, model } from "mongoose";

import { ARTICLE_BADGES, ARTICLE_STATUS } from "../configs/enum.js";

const articleSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },

    description: { type: String, required: true },

    price: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },

    discount: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    final_price: {
      type: Number,
      default: 0,
      min: 0,
    },

    status: {
      type: String,
      enum: Object.values(ARTICLE_STATUS),
      default: ARTICLE_STATUS.DRAFT,
    },

    image: {
      type: String,
      default: null,
    },

    workflow: {
      type: String,
      default: null,
    },

    category: {
      type: String,
      default: "marketing",
      trim: true,
    },

    badge: {
      type: String,
      enum: ARTICLE_BADGES,
      default: "none",
    },

    featured: {
      type: Boolean,
      default: false,
    },

    sales_count: {
      type: Number,
      default: 0,
      min: 0,
    },

    node_count: {
      type: Number,
      default: 0,
      min: 0,
    },

    integrations: {
      type: [String],
      default: [],
    },

    requirements: {
      type: String,
      default: "",
      trim: true,
    },

    created_by: { type: Schema.Types.ObjectId, ref: "User" },
    updated_by: { type: Schema.Types.ObjectId, ref: "User" },
  },
  {
    timestamps: true,
  },
);

export default model("Article", articleSchema);
