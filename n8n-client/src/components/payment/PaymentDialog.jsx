import { Dialog } from "@mui/material";
import { X } from "lucide-react";

const PaymentDialog = ({ open, title, onClose, children }) => (
  <Dialog
    open={open}
    onClose={onClose}
    maxWidth="xs"
    fullWidth
    aria-labelledby="payment-title"
    slotProps={{ paper: { className: "payment" } }}
  >
    <header className="payment__header">
      <h2 id="payment-title">{title}</h2>
      <button type="button" aria-label="Close" onClick={onClose}>
        <X size={18} />
      </button>
    </header>
    {children}
  </Dialog>
);

export default PaymentDialog;
