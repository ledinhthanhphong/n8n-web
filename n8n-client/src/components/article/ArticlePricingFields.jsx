import { formatUsd, getFinalPrice } from "../../utils/article.util";
import FormQuoteField from "../form/FormQuoteField";
import AdminFormSection from "../admin/AdminFormSection";

const ArticlePricingFields = ({ form }) => (
  <AdminFormSection title="Pricing">
    <div className="admin-form__row">
      <FormQuoteField id="price" type="number" title="Price ($)" placeholder="49" form={form} />
      <FormQuoteField id="discount" type="number" title="Discount (%)" placeholder="0" form={form} />
    </div>
    <p className="admin-form__total">
      Customers pay
      <strong>{formatUsd(getFinalPrice(form.values.price, form.values.discount))}</strong>
    </p>
  </AdminFormSection>
);

export default ArticlePricingFields;
