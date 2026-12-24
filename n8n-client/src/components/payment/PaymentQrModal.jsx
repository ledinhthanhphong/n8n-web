import { CircularProgress } from "@mui/material";

import InfoRow from "./InfoRow";
import PaymentDialog from "./PaymentDialog";

const PaymentQrModal = ({ open, order, onClose }) => {
  if (!order) return null;

  const { bank, qrUrl, transferAmount, transferCode } = order;

  return (
    <PaymentDialog open={open} title="Scan to pay" onClose={onClose}>
      <img className="payment__qr" src={qrUrl} alt="Payment QR code" />

      <dl className="payment__rows">
        <InfoRow label="Bank" value={bank.bankName} />
        <InfoRow label="Account name" value={bank.accountName} />
        <InfoRow label="Account number" value={bank.accountNumber} copyable />
        <InfoRow label="Amount" value={`${transferAmount.toLocaleString("vi-VN")} ₫`} />
        <InfoRow label="Transfer content" value={transferCode} copyable />
      </dl>

      <p className="payment__status" role="status">
        <CircularProgress size={15} color="inherit" />
        Waiting for your payment...
      </p>
    </PaymentDialog>
  );
};

export default PaymentQrModal;
