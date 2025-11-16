import { Response } from 'express';
import { AuthRequest } from '../types';
import cloudinary from '../config/cloudinary';
import { AppError } from '../middlewares/errorHandler';

export const uploadImage = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.file) {
      throw new AppError('Nenhuma imagem foi enviada', 400);
    }

    // Upload to Cloudinary
    const result = await new Promise<any>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: 'portfolio-builder',
          resource_type: 'auto',
          transformation: [
            { width: 1920, height: 1080, crop: 'limit' },
            { quality: 'auto:good' },
          ],
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      uploadStream.end(req.file!.buffer);
    });

    res.json({
      success: true,
      data: {
        url: result.secure_url,
        publicId: result.public_id,
        width: result.width,
        height: result.height,
        format: result.format,
      },
      message: 'Imagem enviada com sucesso',
    });
  } catch (error) {
    throw error;
  }
};

export const uploadMultipleImages = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      throw new AppError('Nenhuma imagem foi enviada', 400);
    }

    const uploadPromises = req.files.map((file) => {
      return new Promise<any>((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: 'portfolio-builder',
            resource_type: 'auto',
            transformation: [
              { width: 1920, height: 1080, crop: 'limit' },
              { quality: 'auto:good' },
            ],
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );

        uploadStream.end(file.buffer);
      });
    });

    const results = await Promise.all(uploadPromises);

    const images = results.map((result) => ({
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      format: result.format,
    }));

    res.json({
      success: true,
      data: images,
      count: images.length,
      message: `${images.length} imagens enviadas com sucesso`,
    });
  } catch (error) {
    throw error;
  }
};

export const deleteImage = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { publicId } = req.body;

    if (!publicId) {
      throw new AppError('Public ID é obrigatório', 400);
    }

    await cloudinary.uploader.destroy(publicId);

    res.json({
      success: true,
      message: 'Imagem excluída com sucesso',
    });
  } catch (error) {
    throw error;
  }
};
