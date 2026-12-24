import { useEffect, useState } from "react";

import orderApi from "../api/order.api";
import { showSuccess } from "../utils/toast";

const PAYING_CHECK_MS = 3000;
const BACKGROUND_CHECK_MS = 15000;

const storageKey = (articleId) => `order:${articleId}`;

/**
 * Keeps the order of an article across page reloads and checks its payment.
 * `paying` means the QR code is on screen, so payments are checked more often.
 */
const useArticleOrder = (articleId, paying) => {
  const [orderId, setOrderId] = useState(() => localStorage.getItem(storageKey(articleId)));
  const [order, setOrder] = useState(null);
  const waiting = Boolean(orderId) && order?.status !== "paid";

  useEffect(() => {
    if (!waiting) return undefined;

    let ignore = false;
    const checkPayment = async () => {
      try {
        const { data } = await orderApi.getById(orderId);
        if (ignore) return;

        setOrder(data);
        if (paying && data.status === "paid") {
          showSuccess("Payment received. Your workflow is ready to download.");
        }
      } catch (error) {
        // The next check tries again.
        console.error("Check payment failed:", error);
      }
    };

    checkPayment();
    const interval = setInterval(checkPayment, paying ? PAYING_CHECK_MS : BACKGROUND_CHECK_MS);
    return () => {
      ignore = true;
      clearInterval(interval);
    };
  }, [orderId, paying, waiting]);

  const createOrder = async () => {
    const { data } = await orderApi.create(articleId);
    localStorage.setItem(storageKey(articleId), data.orderId);
    setOrder(data);
    setOrderId(data.orderId);
  };

  return { order, createOrder };
};

export default useArticleOrder;
