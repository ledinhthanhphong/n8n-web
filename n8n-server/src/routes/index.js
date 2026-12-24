import express from "express";

import articleRoute from "./article.route.js";
import blogRoute from "./blog.route.js";
import orderRoute from "./order.route.js";
import paymentRoute from "./payment.route.js";
import quoteRoute from "./quote.route.js";
import resourceRoute from "./resource.route.js";
import subscribeRoute from "./subscribe.route.js";
import userRoute from "./user.route.js";

const router = express.Router();

router.use("/users", userRoute);
router.use("/articles", articleRoute);
router.use("/quotes", quoteRoute);
router.use("/resources", resourceRoute);
router.use("/blogs", blogRoute);
router.use("/orders", orderRoute);
router.use("/payments", paymentRoute);
router.use("/subscribe", subscribeRoute);

export default router;
