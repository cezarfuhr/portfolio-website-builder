import { Template, Theme } from '@types/index';

export const defaultTheme: Theme = {
  name: 'Default',
  colors: {
    primary: '#3B82F6',
    secondary: '#10B981',
    background: '#FFFFFF',
    text: '#1F2937',
    accent: '#F59E0B',
  },
  fonts: {
    heading: 'Inter, sans-serif',
    body: 'Inter, sans-serif',
  },
  spacing: {
    base: 8,
  },
};

export const modernTheme: Theme = {
  name: 'Modern',
  colors: {
    primary: '#8B5CF6',
    secondary: '#EC4899',
    background: '#FFFFFF',
    text: '#111827',
    accent: '#06B6D4',
  },
  fonts: {
    heading: 'Poppins, sans-serif',
    body: 'Inter, sans-serif',
  },
  spacing: {
    base: 8,
  },
};

export const darkTheme: Theme = {
  name: 'Dark',
  colors: {
    primary: '#60A5FA',
    secondary: '#34D399',
    background: '#111827',
    text: '#F9FAFB',
    accent: '#FBBF24',
  },
  fonts: {
    heading: 'Space Grotesk, sans-serif',
    body: 'Inter, sans-serif',
  },
  spacing: {
    base: 8,
  },
};

export const minimalTheme: Theme = {
  name: 'Minimal',
  colors: {
    primary: '#000000',
    secondary: '#6B7280',
    background: '#FFFFFF',
    text: '#1F2937',
    accent: '#3B82F6',
  },
  fonts: {
    heading: 'Helvetica, Arial, sans-serif',
    body: 'Helvetica, Arial, sans-serif',
  },
  spacing: {
    base: 8,
  },
};

export const defaultTemplates: Omit<Template, '_id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: 'Modern Developer',
    description: 'Template moderno para desenvolvedores com foco em projetos',
    thumbnail: '/templates/modern-developer.jpg',
    category: 'developer',
    isPremium: false,
    defaultTheme: modernTheme,
    sections: [
      {
        id: 'hero-1',
        type: 'hero',
        order: 0,
        visible: true,
        content: {
          title: 'Olá, eu sou [Seu Nome]',
          subtitle: 'Desenvolvedor Full Stack',
          description: 'Criando experiências digitais incríveis',
          cta: {
            text: 'Ver Projetos',
            link: '#projects',
          },
        },
      },
      {
        id: 'about-1',
        type: 'about',
        order: 1,
        visible: true,
        content: {
          title: 'Sobre Mim',
          description:
            'Sou um desenvolvedor apaixonado por criar soluções inovadoras...',
          image: '/placeholder-avatar.jpg',
        },
      },
      {
        id: 'skills-1',
        type: 'skills',
        order: 2,
        visible: true,
        content: {
          title: 'Habilidades',
          skills: [
            { name: 'React', level: 90 },
            { name: 'TypeScript', level: 85 },
            { name: 'Node.js', level: 80 },
            { name: 'Python', level: 75 },
          ],
        },
      },
      {
        id: 'projects-1',
        type: 'projects',
        order: 3,
        visible: true,
        content: {
          title: 'Projetos',
          projects: [
            {
              id: 'proj-1',
              title: 'Projeto 1',
              description: 'Descrição do projeto',
              images: ['/placeholder-project.jpg'],
              tags: ['React', 'TypeScript'],
              featured: true,
            },
          ],
        },
      },
      {
        id: 'contact-1',
        type: 'contact',
        order: 4,
        visible: true,
        content: {
          title: 'Contato',
          email: 'seu@email.com',
          social: {
            github: 'https://github.com/seu-usuario',
            linkedin: 'https://linkedin.com/in/seu-usuario',
          },
        },
      },
    ],
  },
  {
    name: 'Creative Portfolio',
    description: 'Template criativo para designers e artistas',
    thumbnail: '/templates/creative.jpg',
    category: 'creative',
    isPremium: false,
    defaultTheme: defaultTheme,
    sections: [
      {
        id: 'hero-2',
        type: 'hero',
        order: 0,
        visible: true,
        content: {
          title: 'Designer & Artista',
          subtitle: 'Transformando ideias em realidade',
          backgroundImage: '/placeholder-bg.jpg',
        },
      },
      {
        id: 'projects-2',
        type: 'projects',
        order: 1,
        visible: true,
        content: {
          title: 'Portfólio',
          layout: 'masonry',
          projects: [],
        },
      },
      {
        id: 'contact-2',
        type: 'contact',
        order: 2,
        visible: true,
        content: {
          title: 'Vamos trabalhar juntos?',
          email: 'contato@email.com',
        },
      },
    ],
  },
  {
    name: 'Professional',
    description: 'Template profissional para empresas e freelancers',
    thumbnail: '/templates/professional.jpg',
    category: 'professional',
    isPremium: false,
    defaultTheme: minimalTheme,
    sections: [
      {
        id: 'hero-3',
        type: 'hero',
        order: 0,
        visible: true,
        content: {
          title: 'Soluções Profissionais',
          subtitle: 'Excelência em cada projeto',
        },
      },
      {
        id: 'about-3',
        type: 'about',
        order: 1,
        visible: true,
        content: {
          title: 'Sobre',
          description: 'Experiência e qualidade comprovadas...',
        },
      },
      {
        id: 'projects-3',
        type: 'projects',
        order: 2,
        visible: true,
        content: {
          title: 'Cases de Sucesso',
          projects: [],
        },
      },
      {
        id: 'contact-3',
        type: 'contact',
        order: 3,
        visible: true,
        content: {
          title: 'Entre em Contato',
        },
      },
    ],
  },
  {
    name: 'Minimal',
    description: 'Template minimalista com foco no conteúdo',
    thumbnail: '/templates/minimal.jpg',
    category: 'minimal',
    isPremium: false,
    defaultTheme: minimalTheme,
    sections: [
      {
        id: 'hero-4',
        type: 'hero',
        order: 0,
        visible: true,
        content: {
          title: '[Seu Nome]',
          subtitle: 'Designer / Developer',
        },
      },
      {
        id: 'projects-4',
        type: 'projects',
        order: 1,
        visible: true,
        content: {
          title: 'Work',
          layout: 'grid',
          projects: [],
        },
      },
    ],
  },
];

export const themes = [defaultTheme, modernTheme, darkTheme, minimalTheme];
