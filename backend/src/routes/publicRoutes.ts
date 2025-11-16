import { Router } from 'express';
import { getPortfolioBySlug } from '../controllers/portfolioController';

const router = Router();

// Public route to view published portfolios
router.get('/portfolio/:slug', getPortfolioBySlug);

export default router;
