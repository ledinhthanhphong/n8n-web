import { useEffect, useState } from "react";
import { Download, ShieldCheck, ShoppingCart } from "lucide-react";

import orderApi from "../../api/order.api";
import { PURCHASEITEMS } from "../../configs/constants";
import { showError, showSuccess } from "../../utils/toast";
import OrderConfirmModal from "../payment/OrderConfirmModal";
import PaymentQrModal from "../payment/PaymentQrModal";

const PAYMENT_CHECK_MS = 3000;

const ArticlePurchase = ({ article }) => {
  const [confirming, setConfirming] = useState(false);
  const [creating, setCreating] = useState(false);
  const [paying, setPaying] = useState(false);
  const [order, setOrder] = useState(null);
  const [paid, setPaid] = useState(false);
  const [workflowUrl, setWorkflowUrl] = useState(null);

  useEffect(() => {
    if (!paying) return undefined;

    let ignore = false;
    const checkPayment = async () => {
      try {
        const { data } = await orderApi.getById(order.orderId);
        if (ignore || data.status !== "paid") return;

        setPaid(true);
        setWorkflowUrl(data.article?.workflow);
        setPaying(false);
        showSuccess("Payment received. Your workflow is ready to download.");
      } catch (error) {
        // The next check tries again.
        console.error("Check payment failed:", error);
      }
    };

    const interval = setInterval(checkPayment, PAYMENT_CHECK_MS);
    return () => {
      ignore = true;
      clearInterval(interval);
    };
  }, [paying, order]);

  const handleCreateOrder = async () => {
    setCreating(true);

    try {
      const { data } = await orderApi.create(article._id);
      setOrder(data);
      setConfirming(false);
      setPaying(true);
    } catch (error) {
      showError(error?.message || "Unable to create the order");
    } finally {
      setCreating(false);
    }
  };

  return (
    <aside className="article-purchase" aria-label="Purchase">
      <p className="article-purchase__price">
        <strong>{article.price_formatted}</strong>
        {article.discount > 0 && (
          <>
            <s>{article.original_price_formatted}</s>
            <span>-{article.discount}%</span>
          </>
        )}
      </p>
      <p className="article-purchase__note">One-time payment, lifetime access</p>

      {workflowUrl ? (
        <a className="home-btn home-btn--primary" href={workflowUrl} target="_blank" rel="noopener noreferrer">
          <Download size={17} />
          Download workflow
        </a>
      ) : (
        <button type="button" className="home-btn home-btn--primary" disabled={paid} onClick={() => setConfirming(true)}>
          <ShoppingCart size={17} />
          Buy workflow
        </button>
      )}

      <h2>What&apos;s included</h2>
      <ul>
        {PURCHASEITEMS.map((item) => (
          <li key={item.label}>
            <item.icon size={16} />
            {item.label}
          </li>
        ))}
      </ul>

      <p className="article-purchase__guarantee">
        <ShieldCheck size={16} />
        30-day money-back guarantee
      </p>

      <OrderConfirmModal
        open={confirming}
        article={article}
        loading={creating}
        onClose={() => setConfirming(false)}
        onConfirm={handleCreateOrder}
      />
      <PaymentQrModal open={paying} order={order} onClose={() => setPaying(false)} />
    </aside>
  );
};

export default ArticlePurchase;
