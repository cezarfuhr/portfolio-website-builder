import { Router } from 'express';
import multer from 'multer';
import {
  uploadImage,
  uploadMultipleImages,
  deleteImage,
} from '../controllers/uploadController';
import { authenticate } from '../middlewares/auth';

const router = Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();

const fileFilter = (req: any, file: any, cb: any) => {
  // Accept images only
  if (!file.mimetype.startsWith('image/')) {
    return cb(new Error('Apenas imagens são permitidas'), false);
  }
  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
});

// All routes require authentication
router.use(authenticate);

// Single image upload
router.post('/image', upload.single('image'), uploadImage);

// Multiple images upload
router.post('/images', upload.array('images', 10), uploadMultipleImages);

// Delete image
router.delete('/image', deleteImage);

export default router;
