import { useState } from "react";
import { Sparkles } from "lucide-react";

import { getOptimizedImage } from "../../utils/image.util";
import { getResourceType } from "../../utils/resource.util";

const ResourceCover = ({
  resource,
  type = getResourceType(resource.type),
  className = "",
  loading = "lazy",
  imageWidth = 800,
}) => {
  const [failedSrc, setFailedSrc] = useState(null);
  const { icon: Icon, color } = type;
  const showImage = resource.thumbnail && resource.thumbnail !== failedSrc;

  return (
    <div className={`resource-cover ${className}`} style={{ "--type-color": color }}>
      {showImage ? (
        <img
          src={getOptimizedImage(resource.thumbnail, imageWidth)}
          alt=""
          loading={loading}
          decoding="async"
          onError={() => setFailedSrc(resource.thumbnail)}
        />
      ) : (
        <span className="resource-cover__icon">
          <Icon size={26} />
        </span>
      )}

      {resource.is_featured && (
        <span className="resource-cover__badge">
          <Sparkles size={12} />
          Featured
        </span>
      )}
    </div>
  );
};

export default ResourceCover;
