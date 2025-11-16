export interface User {
  id: string;
  email: string;
  name: string;
  createdAt?: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: User;
    token: string;
  };
  message?: string;
}

export interface Portfolio {
  _id: string;
  userId: string;
  title: string;
  slug: string;
  template: string;
  theme: Theme;
  sections: Section[];
  published: boolean;
  customDomain?: string;
  analytics?: Analytics;
  createdAt: string;
  updatedAt: string;
}

export interface Section {
  id: string;
  type: SectionType;
  order: number;
  visible: boolean;
  content: Record<string, any>;
  style?: Record<string, any>;
}

export type SectionType = 'hero' | 'about' | 'projects' | 'skills' | 'contact' | 'custom';

export interface Theme {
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

export interface Template {
  _id: string;
  name: string;
  description: string;
  thumbnail: string;
  category: TemplateCategory;
  sections: Section[];
  defaultTheme: Theme;
  isPremium: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type TemplateCategory = 'creative' | 'professional' | 'minimal' | 'modern' | 'developer';

export interface Analytics {
  pageViews: number;
  uniqueVisitors: number;
  lastVisit?: string;
  sources: Array<{
    name: string;
    count: number;
  }>;
}

export interface Project {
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
  count?: number;
}

export interface DragItem {
  id: string;
  type: string;
  order: number;
}
