import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import {
  addContractor,
  getContractorByEmail,
  getApprovedContractors
} from "../controllers/contractorController.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Multer Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|pdf/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error("Only images & PDF allowed!"));
    }
  }
});

// Routes
router.post(
  "/add",
  upload.fields([
    { name: "licenseFile", maxCount: 1 },
    { name: "photo", maxCount: 1 }
  ]),
  addContractor
);

router.get("/get-by-email/:email", getContractorByEmail);

// ⭐ NEW: Get only approved contractors (for homepage)
router.get("/approved", getApprovedContractors);

export default router;