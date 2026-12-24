const AdminMessage = ({ icon, title, text, children }) => {
  const Icon = icon;

  return (
    <div className="admin-message">
      <Icon size={24} aria-hidden />
      <h2>{title}</h2>
      <p>{text}</p>
      {children}
    </div>
  );
};

export default AdminMessage;
