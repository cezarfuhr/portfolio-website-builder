import mongoose, { Schema, Document } from 'mongoose';
import { ISection, ITheme } from '../types';

export interface ITemplateDocument extends Document {
  name: string;
  description: string;
  thumbnail: string;
  category: string;
  sections: ISection[];
  defaultTheme: ITheme;
  isPremium: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TemplateSchema = new Schema<ITemplateDocument>(
  {
    name: {
      type: String,
      required: [true, 'Nome do template é obrigatório'],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Descrição é obrigatória'],
      trim: true,
    },
    thumbnail: {
      type: String,
      required: [true, 'Thumbnail é obrigatória'],
    },
    category: {
      type: String,
      required: true,
      enum: ['creative', 'professional', 'minimal', 'modern', 'developer'],
    },
    sections: {
      type: [Schema.Types.Mixed],
      required: true,
    },
    defaultTheme: {
      type: Schema.Types.Mixed,
      required: true,
    },
    isPremium: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

TemplateSchema.index({ category: 1, isPremium: 1 });

export default mongoose.model<ITemplateDocument>('Template', TemplateSchema);
