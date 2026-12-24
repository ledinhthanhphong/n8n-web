import { CalendarDays, Clock3, Eye } from "lucide-react";

import { formatDate } from "../../utils/blog-resource.util";
import { getBlogDate, getReadingTime } from "../../utils/blog.util";

const BlogMeta = ({ blog, showViews = false }) => {
  const date = getBlogDate(blog);

  return (
    <p className="blog-meta">
      <span>
        <CalendarDays size={14} />
        <time dateTime={date}>{formatDate(date, "en-US")}</time>
      </span>
      <span>
        <Clock3 size={14} />
        {getReadingTime(blog.content)} min read
      </span>
      {showViews && (
        <span>
          <Eye size={14} />
          {(blog.view_count ?? 0).toLocaleString("en-US")} views
        </span>
      )}
    </p>
  );
};

export default BlogMeta;
