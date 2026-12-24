import { formatUsd, getFinalPrice } from "../../utils/article.util";
import FormQuoteField from "../form/FormQuoteField";
import ArticleFormSection from "./ArticleFormSection";

const ArticlePricingFields = ({ form }) => (
  <ArticleFormSection title="Pricing">
    <div className="article-form__row">
      <FormQuoteField id="price" type="number" title="Price ($)" placeholder="49" form={form} />
      <FormQuoteField id="discount" type="number" title="Discount (%)" placeholder="0" form={form} />
    </div>
    <p className="article-form__total">
      Customers pay
      <strong>{formatUsd(getFinalPrice(form.values.price, form.values.discount))}</strong>
    </p>
  </ArticleFormSection>
);

export default ArticlePricingFields;
