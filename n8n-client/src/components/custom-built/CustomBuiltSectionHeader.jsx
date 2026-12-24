const CustomBuiltSectionHeader = ({ id, eyebrow, title, text }) => (
  <header className="custom-header">
    <span className="home-eyebrow">{eyebrow}</span>
    <h2 id={id} className="custom-title">
      {title}
    </h2>
    <p className="custom-text">{text}</p>
  </header>
);

export default CustomBuiltSectionHeader;
