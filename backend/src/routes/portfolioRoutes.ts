import { Router } from 'express';
import { body } from 'express-validator';
import {
  createPortfolio,
  getPortfolios,
  getPortfolioById,
  updatePortfolio,
  deletePortfolio,
  publishPortfolio,
  unpublishPortfolio,
  updateSections,
} from '../controllers/portfolioController';
import { authenticate } from '../middlewares/auth';
import { validate } from '../middlewares/validate';

const router = Router();

// Validation
const validateCreatePortfolio = [
  body('title').notEmpty().withMessage('Título é obrigatório'),
  body('slug')
    .notEmpty()
    .withMessage('Slug é obrigatório')
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Slug deve conter apenas letras minúsculas, números e hífens'),
  body('template').notEmpty().withMessage('Template é obrigatório'),
  body('theme').isObject().withMessage('Theme deve ser um objeto'),
  validate,
];

const validateUpdateSections = [
  body('sections').isArray().withMessage('Sections deve ser um array'),
  validate,
];

// Routes - all require authentication
router.use(authenticate);

router.post('/', validateCreatePortfolio, createPortfolio);
router.get('/', getPortfolios);
router.get('/:id', getPortfolioById);
router.put('/:id', updatePortfolio);
router.delete('/:id', deletePortfolio);
router.post('/:id/publish', publishPortfolio);
router.post('/:id/unpublish', unpublishPortfolio);
router.put('/:id/sections', validateUpdateSections, updateSections);

export default router;
