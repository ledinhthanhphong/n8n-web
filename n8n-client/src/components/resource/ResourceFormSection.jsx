const ResourceFormSection = ({ icon, title, children }) => {
  const Icon = icon;

  return (
    <section className="resource-form__section">
      <h2 className="resource-form__heading">
        <Icon size={16} />
        {title}
      </h2>
      {children}
    </section>
  );
};

export default ResourceFormSection;
