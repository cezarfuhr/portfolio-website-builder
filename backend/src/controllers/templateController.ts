import { Request, Response } from 'express';
import Template from '../models/Template';
import { AppError } from '../middlewares/errorHandler';

export const getTemplates = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { category, isPremium } = req.query;

    const filter: any = {};
    if (category) filter.category = category;
    if (isPremium !== undefined) filter.isPremium = isPremium === 'true';

    const templates = await Template.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: templates,
      count: templates.length,
    });
  } catch (error) {
    throw error;
  }
};

export const getTemplateById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const template = await Template.findById(id);

    if (!template) {
      throw new AppError('Template não encontrado', 404);
    }

    res.json({
      success: true,
      data: template,
    });
  } catch (error) {
    throw error;
  }
};

export const createTemplate = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const template = await Template.create(req.body);

    res.status(201).json({
      success: true,
      data: template,
      message: 'Template criado com sucesso',
    });
  } catch (error) {
    throw error;
  }
};
