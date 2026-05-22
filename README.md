# 📤 File Upload API

A backend API for uploading and managing images using Node.js, Express.js, MongoDB, Multer, and Cloudinary.

This project demonstrates a real-world backend file upload system including image validation, temporary local storage, cloud storage, and MongoDB integration.

---

# 🚀 Features

- Upload Single Image
- Multer Middleware Setup
- Cloudinary Cloud Storage
- Store Image URL in MongoDB
- File Validation
- File Size Limiting
- Unique Filename Generation
- MVC Architecture
- Environment Variables
- Error Handling Middleware
- Postman Tested

---

# 🧠 Concepts Learned

- multipart/form-data
- Multer Middleware
- req.file & req.file.path
- Temporary File Storage
- Cloudinary Upload Flow
- secure_url vs public_id
- Backend File Handling
- Cloud Storage Systems
- Middleware Flow
- Image Hosting

---

# 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- Cloudinary
- dotenv

---

# 📁 Folder Structure

```txt
project/
│
├── uploads/
│
├── src/
│   ├── config/
│   │   └── cloudinary.js
│   │
│   ├── controllers/
│   │   └── imageController.js
│   │
│   ├── middlewares/
│   │   └── uploadMiddleware.js
│   │
│   ├── models/
│   │   └── imageModel.js
│   │
│   ├── routes/
│   │   └── imageRoutes.js
│   │
│   └── app.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

---

# 📤 API Endpoint

## Upload Image

### Request

```http
POST /api/upload
```

---

# 📌 Postman Testing

## Body → form-data

| KEY   | TYPE | VALUE        |
| ----- | ---- | ------------ |
| name  | Text | Bibek        |
| image | File | Select Image |

---

# ✅ Successful Response

```json
{
  "message": "Image uploaded successfully",
  "data": {
    "_id": "123456",
    "name": "Bibek",
    "imageUrl": "https://res.cloudinary.com/...",
    "publicId": "abc123"
  }
}
```

---

# 🔒 File Validation

Allowed image types:

- image/png
- image/jpg
- image/jpeg

Maximum file size:

```txt
5MB
```

---

# ☁️ Cloudinary Usage

Cloudinary is used to:

- Store uploaded images
- Generate public image URLs
- Manage image deletion/update
- Provide cloud-based image hosting

---

# 🧠 Upload Flow

```txt
Frontend
   ↓
multipart/form-data
   ↓
Multer Middleware
   ↓
uploads/ folder
   ↓
req.file.path
   ↓
Cloudinary Upload
   ↓
secure_url + public_id
   ↓
MongoDB Save
   ↓
JSON Response
```

---

# 📦 Installed Packages

```bash
npm install express mongoose multer cloudinary dotenv
```

---

# 🚀 Future Improvements

- Multiple Image Upload
- Delete Image API
- Update Image API
- JWT Authentication
- Profile Picture Upload
- User Ownership Checks
- Image Compression
- Folder Organization

---

# 👨‍💻 Author

Built while learning backend development with:

- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- Cloudinary
