import express from "express";

import upload from "../middleware/uploadMiddleware.js";

import { uploadImage } from "../controllers/imageController.js";

const router = express.Router();

router.post(
  "/upload",

  upload.single("image"),

  uploadImage,
);

export default router;
