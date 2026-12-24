import { v2 as cloudinary } from "cloudinary";

import { CONSTANTS } from "./constants.js";

cloudinary.config({
  cloud_name: CONSTANTS.CLOUD_NAME,
  api_key: CONSTANTS.CLOUD_API_KEY,
  api_secret: CONSTANTS.CLOUD_API_SECRET,
});

export default cloudinary;
