import { useState } from "react";
import { Sparkles } from "lucide-react";

import articleApi from "../../api/article.api";
import { ARTICLE_MAX_INTEGRATIONS, CATEGORY_OPTIONS } from "../../configs/constants";
import useAsyncData from "../../hooks/useAsyncData";
import { showError } from "../../utils/toast";
import FormQuoteField from "../form/FormQuoteField";
import FormTagsInput from "../form/FormTagsInput";
import AdminFormSection from "../admin/AdminFormSection";

const DEFAULT_CATEGORIES = CATEGORY_OPTIONS.map((option) => option.value);

const fetchCategories = async () => (await articleApi.getCategories()).categories;

const ArticleContentFields = ({ form }) => {
  const [generating, setGenerating] = useState(false);
  const { data: savedCategories } = useAsyncData(fetchCategories);
  const categories = [...new Set([...DEFAULT_CATEGORIES, ...(savedCategories ?? [])])];
  const title = form.values.title.trim();

  const handleGenerateSlug = async () => {
    setGenerating(true);

    try {
      const { slug } = await articleApi.generateSlug(title);
      form.setFieldValue("slug", slug);
    } catch (error) {
      showError(error?.message || "Unable to generate a slug");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <AdminFormSection title="Content">
      <FormQuoteField id="title" title="Title" placeholder="AI lead qualification for HubSpot" form={form} />
      <FormQuoteField
        id="slug"
        title="Slug"
        placeholder="Generate it from the title"
        readOnly
        form={form}
        endAdornment={
          <button
            type="button"
            className="admin-form__generate"
            disabled={!title || generating}
            onClick={handleGenerateSlug}
          >
            <Sparkles size={15} />
            {generating ? "Generating..." : "Generate"}
          </button>
        }
      />
      <FormQuoteField
        id="description"
        title="Description"
        placeholder="What does this workflow automate, and who is it for?"
        multiline
        minRows={8}
        form={form}
      />
      <FormTagsInput
        id="integrations"
        title="Integrations"
        placeholder="HubSpot, Slack, OpenAI"
        maxTags={ARTICLE_MAX_INTEGRATIONS}
        form={form}
      />
      <FormQuoteField
        id="requirements"
        title="Requirements"
        placeholder="Accounts, API keys and n8n version the buyer needs"
        multiline
        minRows={4}
        form={form}
      />
      <div className="admin-form__row">
        <FormQuoteField
          id="category"
          title="Category"
          placeholder="Pick or type one"
          autoComplete="off"
          slotProps={{ input: { list: "article-categories" } }}
          form={form}
        />
        <FormQuoteField id="node_count" type="number" title="Node count" placeholder="0" form={form} />
      </div>
      <datalist id="article-categories">
        {categories.map((category) => (
          <option key={category} value={category} />
        ))}
      </datalist>
    </AdminFormSection>
  );
};

export default ArticleContentFields;
