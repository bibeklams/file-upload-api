import cloudinary from "../config/cloudinary.js";
import Image from "../models/image.js";

export const uploadImage = async (req, res) => {
  try {
    // multer uploaded local file path
    const imagePath = req.file.path;

    // upload image to cloudinary
    const result = await cloudinary.uploader.upload(imagePath);

    // save data in mongodb
    const data = await Image.create({
      name: req.body.name,

      imageUrl: result.secure_url,

      publicId: result.public_id,
    });

    // send response
    res.status(201).json({
      message: "Image uploaded successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
