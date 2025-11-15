import { Response } from 'express';
import Portfolio from '../models/Portfolio';
import { AuthRequest } from '../types';
import { AppError } from '../middlewares/errorHandler';

export const createPortfolio = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!._id;
    const { title, slug, template, theme, sections } = req.body;

    // Check if slug already exists
    const existingPortfolio = await Portfolio.findOne({ slug });
    if (existingPortfolio) {
      throw new AppError('Este slug já está em uso', 400);
    }

    const portfolio = await Portfolio.create({
      userId,
      title,
      slug,
      template,
      theme,
      sections: sections || [],
    });

    res.status(201).json({
      success: true,
      data: portfolio,
      message: 'Portfólio criado com sucesso',
    });
  } catch (error) {
    throw error;
  }
};

export const getPortfolios = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!._id;

    const portfolios = await Portfolio.find({ userId }).sort({ updatedAt: -1 });

    res.json({
      success: true,
      data: portfolios,
      count: portfolios.length,
    });
  } catch (error) {
    throw error;
  }
};

export const getPortfolioById = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!._id;

    const portfolio = await Portfolio.findOne({ _id: id, userId });

    if (!portfolio) {
      throw new AppError('Portfólio não encontrado', 404);
    }

    res.json({
      success: true,
      data: portfolio,
    });
  } catch (error) {
    throw error;
  }
};

export const getPortfolioBySlug = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { slug } = req.params;

    const portfolio = await Portfolio.findOne({ slug, published: true });

    if (!portfolio) {
      throw new AppError('Portfólio não encontrado', 404);
    }

    // Update analytics
    await Portfolio.findByIdAndUpdate(portfolio._id, {
      $inc: { 'analytics.pageViews': 1 },
      'analytics.lastVisit': new Date(),
    });

    res.json({
      success: true,
      data: portfolio,
    });
  } catch (error) {
    throw error;
  }
};

export const updatePortfolio = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!._id;
    const updates = req.body;

    // Don't allow userId to be updated
    delete updates.userId;

    const portfolio = await Portfolio.findOneAndUpdate(
      { _id: id, userId },
      updates,
      { new: true, runValidators: true }
    );

    if (!portfolio) {
      throw new AppError('Portfólio não encontrado', 404);
    }

    res.json({
      success: true,
      data: portfolio,
      message: 'Portfólio atualizado com sucesso',
    });
  } catch (error) {
    throw error;
  }
};

export const deletePortfolio = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!._id;

    const portfolio = await Portfolio.findOneAndDelete({ _id: id, userId });

    if (!portfolio) {
      throw new AppError('Portfólio não encontrado', 404);
    }

    res.json({
      success: true,
      message: 'Portfólio excluído com sucesso',
    });
  } catch (error) {
    throw error;
  }
};

export const publishPortfolio = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!._id;

    const portfolio = await Portfolio.findOneAndUpdate(
      { _id: id, userId },
      { published: true },
      { new: true }
    );

    if (!portfolio) {
      throw new AppError('Portfólio não encontrado', 404);
    }

    res.json({
      success: true,
      data: portfolio,
      message: 'Portfólio publicado com sucesso',
    });
  } catch (error) {
    throw error;
  }
};

export const unpublishPortfolio = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!._id;

    const portfolio = await Portfolio.findOneAndUpdate(
      { _id: id, userId },
      { published: false },
      { new: true }
    );

    if (!portfolio) {
      throw new AppError('Portfólio não encontrado', 404);
    }

    res.json({
      success: true,
      data: portfolio,
      message: 'Portfólio despublicado com sucesso',
    });
  } catch (error) {
    throw error;
  }
};

export const updateSections = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!._id;
    const { sections } = req.body;

    const portfolio = await Portfolio.findOneAndUpdate(
      { _id: id, userId },
      { sections },
      { new: true, runValidators: true }
    );

    if (!portfolio) {
      throw new AppError('Portfólio não encontrado', 404);
    }

    res.json({
      success: true,
      data: portfolio,
      message: 'Seções atualizadas com sucesso',
    });
  } catch (error) {
    throw error;
  }
};
