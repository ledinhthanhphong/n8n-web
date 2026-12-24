const ResourceMessage = ({ icon, title, text, children }) => {
  const Icon = icon;

  return (
    <div className="resource-message">
      <span className="custom-icon">
        <Icon size={20} />
      </span>
      <h2>{title}</h2>
      <p>{text}</p>
      {children}
    </div>
  );
};

export default ResourceMessage;
