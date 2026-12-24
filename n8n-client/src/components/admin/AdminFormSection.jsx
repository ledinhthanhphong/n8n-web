const AdminFormSection = ({ title, children }) => (
  <section className="admin-card admin-section">
    <h2>{title}</h2>
    {children}
  </section>
);

export default AdminFormSection;
