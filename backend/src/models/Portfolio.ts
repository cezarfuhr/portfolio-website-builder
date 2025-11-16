import mongoose, { Schema, Document } from 'mongoose';
import { ISection, ITheme, IAnalytics } from '../types';

export interface IPortfolioDocument extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  template: string;
  theme: ITheme;
  sections: ISection[];
  published: boolean;
  customDomain?: string;
  analytics: IAnalytics;
  createdAt: Date;
  updatedAt: Date;
}

const SectionSchema = new Schema<ISection>(
  {
    id: { type: String, required: true },
    type: {
      type: String,
      enum: ['hero', 'about', 'projects', 'skills', 'contact', 'custom'],
      required: true,
    },
    order: { type: Number, required: true },
    visible: { type: Boolean, default: true },
    content: { type: Schema.Types.Mixed, required: true },
    style: { type: Schema.Types.Mixed },
  },
  { _id: false }
);

const ThemeSchema = new Schema<ITheme>(
  {
    name: { type: String, required: true },
    colors: {
      primary: { type: String, required: true },
      secondary: { type: String, required: true },
      background: { type: String, required: true },
      text: { type: String, required: true },
      accent: { type: String, required: true },
    },
    fonts: {
      heading: { type: String, required: true },
      body: { type: String, required: true },
    },
    spacing: {
      base: { type: Number, required: true },
    },
  },
  { _id: false }
);

const AnalyticsSchema = new Schema<IAnalytics>(
  {
    pageViews: { type: Number, default: 0 },
    uniqueVisitors: { type: Number, default: 0 },
    lastVisit: { type: Date },
    sources: [
      {
        name: String,
        count: Number,
      },
    ],
  },
  { _id: false }
);

const PortfolioSchema = new Schema<IPortfolioDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Título é obrigatório'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9-]+$/, 'Slug deve conter apenas letras minúsculas, números e hífens'],
    },
    template: {
      type: String,
      required: true,
      default: 'modern',
    },
    theme: {
      type: ThemeSchema,
      required: true,
    },
    sections: [SectionSchema],
    published: {
      type: Boolean,
      default: false,
    },
    customDomain: {
      type: String,
      trim: true,
    },
    analytics: {
      type: AnalyticsSchema,
      default: () => ({
        pageViews: 0,
        uniqueVisitors: 0,
        sources: [],
      }),
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
PortfolioSchema.index({ userId: 1, slug: 1 });
PortfolioSchema.index({ published: 1 });

export default mongoose.model<IPortfolioDocument>('Portfolio', PortfolioSchema);
