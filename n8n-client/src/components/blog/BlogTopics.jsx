import { Hash } from "lucide-react";

const BlogTopics = ({ tags, onSelect }) => {
  if (tags.length === 0) return null;

  return (
    <section className="blog-topics" aria-labelledby="blog-topics-title">
      <h2 id="blog-topics-title" className="blog-heading">
        Popular topics
      </h2>
      <ul>
        {tags.map((tag) => (
          <li key={tag}>
            <button type="button" onClick={() => onSelect(tag)}>
              <Hash size={14} />
              {tag}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default BlogTopics;
