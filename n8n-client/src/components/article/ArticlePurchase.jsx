import { useState } from "react";
import { Download, ShieldCheck, ShoppingCart } from "lucide-react";

import { PURCHASEITEMS } from "../../configs/constants";
import useArticleOrder from "../../hooks/useArticleOrder";
import { showError } from "../../utils/toast";
import OrderConfirmModal from "../payment/OrderConfirmModal";
import PaymentQrModal from "../payment/PaymentQrModal";

const ArticlePurchase = ({ article }) => {
  const [confirming, setConfirming] = useState(false);
  const [creating, setCreating] = useState(false);
  const [paying, setPaying] = useState(false);
  const { order, createOrder } = useArticleOrder(article._id, paying);

  const paid = order?.status === "paid";
  const pending = order?.status === "pending";

  const handleCreateOrder = async () => {
    setCreating(true);

    try {
      await createOrder();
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

      {order?.workflow ? (
        <a className="home-btn home-btn--primary" href={order.workflow} target="_blank" rel="noopener noreferrer">
          <Download size={17} />
          Download workflow
        </a>
      ) : (
        <button
          type="button"
          className="home-btn home-btn--primary"
          disabled={paid}
          onClick={() => (pending ? setPaying(true) : setConfirming(true))}
        >
          <ShoppingCart size={17} />
          {pending ? "Continue payment" : "Buy workflow"}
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
      <PaymentQrModal open={paying && !paid} order={order} onClose={() => setPaying(false)} />
    </aside>
  );
};

export default ArticlePurchase;
