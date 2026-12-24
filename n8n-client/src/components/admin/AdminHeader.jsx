const AdminHeader = ({ title, text }) => (
  <header className="admin-header">
    <h1>{title}</h1>
    {text && <p>{text}</p>}
  </header>
);

export default AdminHeader;
