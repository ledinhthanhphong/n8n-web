import { getBlogType } from "../../utils/blog.util";

const BlogTypeLabel = ({ type }) => {
  const { icon: Icon, label, color } = getBlogType(type);

  return (
    <span className="blog-type" style={{ color }}>
      <Icon size={14} />
      {label}
    </span>
  );
};

export default BlogTypeLabel;
