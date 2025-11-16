import { Router } from 'express';
import {
  getTemplates,
  getTemplateById,
  createTemplate,
} from '../controllers/templateController';
import { authenticate } from '../middlewares/auth';

const router = Router();

// Public routes
router.get('/', getTemplates);
router.get('/:id', getTemplateById);

// Protected routes (admin only - simplified for now)
router.post('/', authenticate, createTemplate);

export default router;
