import { Request } from 'express';

export interface IUser {
  _id: string;
  email: string;
  password: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthRequest extends Request {
  user?: IUser;
}

export interface IPortfolio {
  _id: string;
  userId: string;
  title: string;
  slug: string;
  template: string;
  theme: ITheme;
  sections: ISection[];
  published: boolean;
  customDomain?: string;
  analytics?: IAnalytics;
  createdAt: Date;
  updatedAt: Date;
}

export interface ISection {
  id: string;
  type: 'hero' | 'about' | 'projects' | 'skills' | 'contact' | 'custom';
  order: number;
  visible: boolean;
  content: Record<string, any>;
  style?: Record<string, any>;
}

export interface ITheme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  spacing: {
    base: number;
  };
}

export interface ITemplate {
  _id: string;
  name: string;
  description: string;
  thumbnail: string;
  category: string;
  sections: ISection[];
  defaultTheme: ITheme;
  isPremium: boolean;
}

export interface IAnalytics {
  pageViews: number;
  uniqueVisitors: number;
  lastVisit?: Date;
  sources: Array<{
    name: string;
    count: number;
  }>;
}

export interface IProject {
  id: string;
  title: string;
  description: string;
  images: string[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
