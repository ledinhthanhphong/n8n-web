const ArticleFormSection = ({ title, children }) => (
  <section className="admin-card article-section">
    <h2>{title}</h2>
    {children}
  </section>
);

export default ArticleFormSection;
