import { ArrowRight } from "lucide-react";

import PaymentDialog from "./PaymentDialog";

const OrderConfirmModal = ({ open, article, loading, onClose, onConfirm }) => (
  <PaymentDialog open={open} title="Confirm your order" onClose={onClose}>
    <dl className="payment__rows">
      <div>
        <dt>Workflow</dt>
        <dd>{article.title}</dd>
      </div>
      {article.discount > 0 && (
        <>
          <div>
            <dt>Price</dt>
            <dd>{article.original_price_formatted}</dd>
          </div>
          <div>
            <dt>Discount</dt>
            <dd>-{article.discount}%</dd>
          </div>
        </>
      )}
      <div className="payment__total">
        <dt>Total</dt>
        <dd>{article.price_formatted}</dd>
      </div>
    </dl>

    <button type="button" className="home-btn home-btn--primary" disabled={loading} onClick={onConfirm}>
      {loading ? "Creating order..." : "Proceed to payment"}
      {!loading && <ArrowRight size={17} />}
    </button>
  </PaymentDialog>
);

export default OrderConfirmModal;
