import { useState } from "react";
import { Link } from "react-router-dom";

import { getOptimizedImage } from "../../utils/image.util";
import { getResourceType } from "../../utils/resource.util";

const ResourceIdentity = ({ resource, type = getResourceType(resource.type), link }) => {
  const [failedSrc, setFailedSrc] = useState("");
  const { title, thumbnail, is_featured: isFeatured } = resource;
  const { icon: Icon, label } = type;

  return (
    <div className="admin-identity">
      <span className="admin-thumb">
        {thumbnail && thumbnail !== failedSrc ? (
          <img
            src={getOptimizedImage(thumbnail, 160)}
            alt=""
            loading="lazy"
            onError={() => setFailedSrc(thumbnail)}
          />
        ) : (
          <Icon size={18} />
        )}
      </span>
      <div className="admin-identity__text">
        <Link {...link}>{title}</Link>
        <span>
          {label}
          {isFeatured && " · Featured"}
        </span>
      </div>
    </div>
  );
};

export default ResourceIdentity;
