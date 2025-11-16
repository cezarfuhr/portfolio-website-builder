export const defaultTemplates = [
  {
    name: 'Modern Developer',
    description: 'Template moderno para desenvolvedores com foco em projetos',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
    category: 'developer',
    isPremium: false,
    defaultTheme: {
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
    },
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
            'Sou um desenvolvedor apaixonado por criar soluções inovadoras e experiências digitais que fazem a diferença. Com experiência em desenvolvimento web full stack, estou sempre buscando aprender novas tecnologias e aprimorar minhas habilidades.',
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
            { name: 'MongoDB', level: 80 },
            { name: 'PostgreSQL', level: 75 },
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
              title: 'Meu Projeto Incrível',
              description:
                'Um projeto incrível que resolve problemas reais usando tecnologias modernas.',
              images: [],
              tags: ['React', 'TypeScript', 'Node.js'],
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
          title: 'Entre em Contato',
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
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    category: 'creative',
    isPremium: false,
    defaultTheme: {
      name: 'Creative',
      colors: {
        primary: '#F59E0B',
        secondary: '#EF4444',
        background: '#FFFFFF',
        text: '#1F2937',
        accent: '#8B5CF6',
      },
      fonts: {
        heading: 'Playfair Display, serif',
        body: 'Inter, sans-serif',
      },
      spacing: {
        base: 8,
      },
    },
    sections: [
      {
        id: 'hero-2',
        type: 'hero',
        order: 0,
        visible: true,
        content: {
          title: 'Designer & Artista',
          subtitle: 'Transformando ideias em realidade',
          description: 'Criando designs únicos e memoráveis',
        },
      },
      {
        id: 'about-2',
        type: 'about',
        order: 1,
        visible: true,
        content: {
          title: 'Sobre',
          description:
            'Designer criativo com paixão por criar experiências visuais impactantes. Especializado em UI/UX, branding e ilustração digital.',
        },
      },
      {
        id: 'projects-2',
        type: 'projects',
        order: 2,
        visible: true,
        content: {
          title: 'Portfólio',
          projects: [],
        },
      },
      {
        id: 'contact-2',
        type: 'contact',
        order: 3,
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
    thumbnail: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
    category: 'professional',
    isPremium: false,
    defaultTheme: {
      name: 'Professional',
      colors: {
        primary: '#1E40AF',
        secondary: '#059669',
        background: '#FFFFFF',
        text: '#1F2937',
        accent: '#DC2626',
      },
      fonts: {
        heading: 'Merriweather, serif',
        body: 'Open Sans, sans-serif',
      },
      spacing: {
        base: 8,
      },
    },
    sections: [
      {
        id: 'hero-3',
        type: 'hero',
        order: 0,
        visible: true,
        content: {
          title: 'Soluções Profissionais',
          subtitle: 'Excelência em cada projeto',
          description: 'Transformando desafios em oportunidades',
        },
      },
      {
        id: 'about-3',
        type: 'about',
        order: 1,
        visible: true,
        content: {
          title: 'Sobre',
          description:
            'Profissional experiente com histórico comprovado de entrega de resultados excepcionais. Comprometido com a excelência e inovação.',
        },
      },
      {
        id: 'skills-3',
        type: 'skills',
        order: 2,
        visible: true,
        content: {
          title: 'Competências',
          skills: [
            { name: 'Gestão de Projetos', level: 95 },
            { name: 'Liderança', level: 90 },
            { name: 'Comunicação', level: 95 },
            { name: 'Estratégia', level: 85 },
          ],
        },
      },
      {
        id: 'projects-3',
        type: 'projects',
        order: 3,
        visible: true,
        content: {
          title: 'Cases de Sucesso',
          projects: [],
        },
      },
      {
        id: 'contact-3',
        type: 'contact',
        order: 4,
        visible: true,
        content: {
          title: 'Entre em Contato',
          email: 'contato@profissional.com',
        },
      },
    ],
  },
  {
    name: 'Minimal',
    description: 'Template minimalista com foco no conteúdo',
    thumbnail: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800',
    category: 'minimal',
    isPremium: false,
    defaultTheme: {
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
    },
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
        id: 'about-4',
        type: 'about',
        order: 1,
        visible: true,
        content: {
          title: 'About',
          description: 'Minimalista por escolha. Focado em criar experiências simples e elegantes.',
        },
      },
      {
        id: 'projects-4',
        type: 'projects',
        order: 2,
        visible: true,
        content: {
          title: 'Work',
          projects: [],
        },
      },
      {
        id: 'contact-4',
        type: 'contact',
        order: 3,
        visible: true,
        content: {
          title: 'Contact',
          email: 'hello@email.com',
        },
      },
    ],
  },
];
