import { Trash2 } from "lucide-react";

import { isDataUrl } from "../../utils/file.util";
import FormQuoteField from "../form/FormQuoteField";
import AdminFileField from "./AdminFileField";

const AdminCoverFields = ({ form }) => {
  const { thumbnail, thumbnail_file: file } = form.values;
  // Older blog posts store the image itself instead of its URL.
  const isEmbedded = isDataUrl(thumbnail);

  return (
    <>
      <AdminFileField
        name="thumbnail"
        title="Cover image"
        accept="image/png,image/jpeg,image/webp"
        hint="PNG, JPG or WebP up to 5 MB"
        form={form}
      />
      {/* An uploaded file replaces the URL. */}
      {!file && !isEmbedded && (
        <FormQuoteField
          id="thumbnail"
          type="url"
          title="Or use an image URL"
          placeholder="https://example.com/cover.png"
          form={form}
        />
      )}
      {!file && isEmbedded && (
        <button type="button" className="admin-btn" onClick={() => form.setFieldValue("thumbnail", "")}>
          <Trash2 size={16} />
          Remove image
        </button>
      )}
    </>
  );
};

export default AdminCoverFields;
