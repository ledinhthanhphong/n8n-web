// Only matches untransformed uploads, whose public id directly follows the version.
const CLOUDINARY_UPLOAD = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(v\d+\/.+)$/;

/** Lets Cloudinary resize and compress its own images; other URLs are returned as they are. */
export const getOptimizedImage = (url, width) =>
  url.replace(CLOUDINARY_UPLOAD, `$1f_auto,q_auto,c_limit,w_${width}/$2`);
