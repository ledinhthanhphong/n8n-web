import { Copy } from "lucide-react";

import { showError, showSuccess } from "../../utils/toast";

const InfoRow = ({ label, value, copyable = false }) => {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      showSuccess(`${label} copied`);
    } catch {
      showError("Couldn't copy the text");
    }
  };

  return (
    <div>
      <dt>{label}</dt>
      <dd>
        {value}
        {copyable && (
          <button type="button" aria-label={`Copy ${label.toLowerCase()}`} onClick={handleCopy}>
            <Copy size={14} />
          </button>
        )}
      </dd>
    </div>
  );
};

export default InfoRow;
