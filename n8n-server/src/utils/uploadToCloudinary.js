import cloudinary from "../configs/cloudinary.js";

const upload = (file, options) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(options, (error, result) => (error ? reject(error) : resolve(result.secure_url)))
      .end(file.buffer);
  });

export const uploadImage = (file, folder) => upload(file, { folder });

export const uploadRawFile = (file, folder) =>
  upload(file, {
    folder,
    resource_type: "raw",
    public_id: file.originalname.split(".")[0],
  });
