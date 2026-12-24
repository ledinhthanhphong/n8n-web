const AdminHeader = ({ title, text, children }) => (
  <header className="admin-header">
    <div>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </div>
    {children}
  </header>
);

export default AdminHeader;
