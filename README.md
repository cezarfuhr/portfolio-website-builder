# Portfolio Website Builder

🎨 **Construtor de sites de portfólio profissional sem código** com drag-and-drop, templates prontos e personalização total.

## 🎯 Objetivo

Permitir que **desenvolvedores, designers, freelancers e artistas** criem **portfólios profissionais em minutos** sem escrever código. Interface 100% visual com drag-and-drop, editores intuitivos e preview em tempo real.

## ✨ Features Implementadas

### 🎨 Editor Visual Completo
- ✅ **Drag-and-Drop** para reorganizar seções
- ✅ **Editores específicos** para cada tipo de conteúdo (Hero, About, Projects, Skills, Contact)
- ✅ **Preview em tempo real** com renderização profissional
- ✅ **Upload de imagens** integrado (Cloudinary)
- ✅ **Theme Customizer** com color picker visual

### 📐 Templates Prontos
- ✅ **Modern Developer** - Para desenvolvedores com foco em projetos
- ✅ **Creative Portfolio** - Para designers e artistas
- ✅ **Professional** - Para empresas e freelancers
- ✅ **Minimal** - Foco no conteúdo

### 🎨 Personalização
- ✅ **Color Picker** interativo para todas as cores
- ✅ **Seletor de fontes** (títulos e corpo)
- ✅ **Presets de temas** prontos
- ✅ **Customização completa** de cores, fontes e espaçamentos

### 📊 Sistema de Seções
- ✅ **Hero** - Banner principal com título, subtítulo, CTA e imagem de fundo
- ✅ **About** - Sobre mim com foto, descrição e contato
- ✅ **Projects** - Galeria de projetos com múltiplas imagens, tags e links
- ✅ **Skills** - Habilidades com barras de progresso visuais
- ✅ **Contact** - Informações de contato e redes sociais

### 🚀 Publicação
- ✅ **URLs públicas** (`/portfolio/seu-slug`)
- ✅ **Publicar/Despublicar** com um clique
- ✅ **Analytics básico** (pageviews, visitantes únicos)
- ✅ **Portfólios responsivos** (mobile/tablet/desktop)

### 🔐 Autenticação & Segurança
- ✅ **JWT Authentication** completa
- ✅ **Rate limiting** e proteção contra ataques
- ✅ **Validação de dados** (backend + frontend)
- ✅ **Upload seguro** de imagens (validação de tipo e tamanho)

## 🛠 Stack Tecnológica

### Backend (Microsserviço API)
- **Node.js** + **Express** - Framework web
- **TypeScript** - Tipagem estática
- **MongoDB** + **Mongoose** - Banco de dados NoSQL
- **JWT** - Autenticação segura
- **Cloudinary** - Storage de imagens
- **Jest** + **Supertest** - Testes (unit + integration)

### Frontend (Microsserviço Web)
- **React 18** + **TypeScript** - Biblioteca UI
- **React DnD** - Sistema drag-and-drop
- **Styled Components** - CSS-in-JS
- **Zustand** - Gerenciamento de estado
- **React Router** - Roteamento SPA
- **Framer Motion** - Animações
- **React Colorful** - Color picker
- **Vite** - Build tool ultra-rápido
- **Vitest** - Testes

### Infraestrutura
- **Docker** + **Docker Compose** - Containerização
- **Nginx** - Servidor web (produção)
- **MongoDB** - Banco de dados
- **Health checks** - Monitoramento

## 📁 Arquitetura

```
portfolio-website-builder/
├── backend/                      # Microsserviço Backend (API)
│   ├── src/
│   │   ├── controllers/         # Lógica de negócio (auth, portfolio, upload)
│   │   ├── models/              # Schemas MongoDB (User, Portfolio, Template)
│   │   ├── routes/              # Rotas da API REST
│   │   ├── middlewares/         # Auth, error handling, validation
│   │   ├── config/              # Database, Cloudinary
│   │   ├── scripts/             # Seed de dados
│   │   └── types/               # TypeScript types
│   ├── tests/                   # Unit + Integration tests
│   │   ├── unit/                # Testes de modelos
│   │   └── integration/         # Testes de rotas
│   ├── Dockerfile               # Produção
│   └── Dockerfile.dev           # Desenvolvimento
│
├── frontend/                     # Microsserviço Frontend (React)
│   ├── src/
│   │   ├── components/          # Componentes React
│   │   │   ├── DragDrop/       # Sistema drag-and-drop
│   │   │   ├── SectionEditors/ # Editores por tipo de seção
│   │   │   ├── PortfolioSections/ # Renderização de seções
│   │   │   ├── Upload/         # Upload de imagens
│   │   │   └── ThemeCustomizer/ # Customização de temas
│   │   ├── pages/               # Páginas (Login, Dashboard, Editor, Templates)
│   │   ├── stores/              # Zustand stores (auth, portfolio)
│   │   ├── services/            # API client
│   │   ├── templates/           # Templates default
│   │   ├── styles/              # Estilos globais
│   │   └── types/               # TypeScript types
│   ├── tests/                   # Component tests
│   ├── Dockerfile               # Produção (Nginx)
│   └── Dockerfile.dev           # Desenvolvimento
│
├── docker-compose.yml           # Dev: backend + frontend + MongoDB
├── docker-compose.prod.yml      # Produção
└── README.md                    # Esta documentação
```

## 🚀 Instalação e Uso

### Opção 1: Docker (Recomendado)

```bash
# 1. Clone o repositório
git clone <repository-url>
cd portfolio-website-builder

# 2. Configure variáveis de ambiente
cp .env.example .env
# Edite .env com suas credenciais do Cloudinary

# 3. Inicie com Docker Compose
docker-compose up

# 4. Popular templates iniciais
docker exec -it portfolio-backend npm run seed

# 5. Acesse
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000
# MongoDB: mongodb://localhost:27017
```

### Opção 2: Desenvolvimento Local

#### Backend

```bash
cd backend

# Instalar dependências
npm install

# Configurar ambiente
cp .env.example .env
# Configure MongoDB URI e Cloudinary

# Popular templates
npm run seed

# Rodar em desenvolvimento
npm run dev

# Rodar testes
npm test
npm run test:unit
npm run test:integration

# Build para produção
npm run build
npm start
```

#### Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Rodar testes
npm test
npm run test:coverage

# Build para produção
npm run build
npm run preview
```

## 📖 Guia de Uso

### 1️⃣ Criar Conta
- Acesse `/register`
- Cadastre-se com email e senha

### 2️⃣ Escolher Template
- No dashboard, clique em **"Criar Novo"**
- Navegue pelos 4 templates disponíveis
- Selecione e clique em **"Criar Portfólio"**

### 3️⃣ Editar Conteúdo
- Use o **editor visual** na barra lateral
- Clique em **"Editar"** em qualquer seção
- Preencha seus dados (textos, imagens, projetos, etc.)
- **Arraste e solte** seções para reorganizar
- Clique em **"Salvar"**

### 4️⃣ Personalizar Tema
- Abra o **Theme Customizer**
- Escolha um preset ou customize cores manualmente
- Selecione fontes para títulos e corpo
- Preview atualiza em tempo real

### 5️⃣ Publicar
- Clique em **"Publicar"** no editor
- Seu portfólio estará disponível em `/portfolio/seu-slug`
- Compartilhe o link com recrutadores e clientes!

## 🎨 Editores Disponíveis

### Hero Editor
- Título, subtítulo, descrição
- Botão de CTA (texto + link)
- Imagem de fundo (opcional)

### About Editor
- Título e descrição
- Foto de perfil
- Email e localização
- Informações de contato

### Projects Editor
- Múltiplos projetos
- Título, descrição, tags
- Galeria de imagens (até 5 por projeto)
- Links (site ao vivo + GitHub)
- Marcar como "em destaque"

### Skills Editor
- Nome da habilidade
- Nível (0-100%) com slider visual
- Barras de progresso animadas

### Contact Editor
- Email e telefone
- Redes sociais (GitHub, LinkedIn, Twitter, Instagram, Website)
- Ícones automatizados

## 🎨 Theme Customizer

### Cores Customizáveis
- **Primary** - Cor principal
- **Secondary** - Cor secundária
- **Background** - Fundo
- **Text** - Texto
- **Accent** - Destaque

### Fontes Disponíveis
- Inter, Poppins, Helvetica
- Georgia, Playfair Display, Merriweather
- Space Grotesk, Open Sans

### Presets de Temas
- **Default** - Azul e verde
- **Modern** - Roxo e rosa
- **Dark** - Tema escuro
- **Minimal** - Preto e branco

## 📡 API Endpoints

### Autenticação
```
POST   /api/auth/register    - Registrar usuário
POST   /api/auth/login       - Login
GET    /api/auth/profile     - Obter perfil (requer auth)
```

### Portfólios
```
POST   /api/portfolios              - Criar portfólio
GET    /api/portfolios              - Listar portfólios do usuário
GET    /api/portfolios/:id          - Obter por ID
PUT    /api/portfolios/:id          - Atualizar
DELETE /api/portfolios/:id          - Excluir
POST   /api/portfolios/:id/publish  - Publicar
POST   /api/portfolios/:id/unpublish - Despublicar
PUT    /api/portfolios/:id/sections - Atualizar seções
```

### Templates
```
GET    /api/templates       - Listar templates
GET    /api/templates/:id   - Obter por ID
```

### Upload
```
POST   /api/upload/image    - Upload single image
POST   /api/upload/images   - Upload múltiplas imagens
DELETE /api/upload/image    - Deletar imagem
```

### Público
```
GET    /api/public/portfolio/:slug  - Visualizar portfólio publicado
```

Documentação completa em: [`API.md`](./API.md)

## 🧪 Testes

### Backend
```bash
cd backend

# Todos os testes
npm test

# Testes unitários
npm run test:unit

# Testes de integração
npm run test:integration

# Coverage
npm test -- --coverage
```

**Cobertura:**
- Modelos: User, Portfolio, Template
- Rotas: Auth, Portfolio, Upload
- Middlewares: Auth, Error handling
- Target: 70% mínimo

### Frontend
```bash
cd frontend

# Todos os testes
npm test

# Com coverage
npm run test:coverage
```

**Cobertura:**
- Componentes: DraggableSection, Editors
- Stores: AuthStore, PortfolioStore
- Páginas: Login, Dashboard, Editor

## 🔐 Segurança

- ✅ **JWT Authentication** com tokens seguros
- ✅ **Bcrypt** para hash de senhas
- ✅ **Helmet** para headers de segurança
- ✅ **Rate Limiting** (100 req/15min)
- ✅ **CORS** configurado
- ✅ **Validação de dados** (express-validator)
- ✅ **XSS Protection**
- ✅ **Upload seguro** (tipo e tamanho validados)

## 🌍 Variáveis de Ambiente

### Backend (`.env`)
```bash
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://mongodb:27017/portfolio_builder
JWT_SECRET=seu_secret_super_seguro
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000

# Cloudinary (obrigatório para upload de imagens)
CLOUDINARY_CLOUD_NAME=seu_cloud_name
CLOUDINARY_API_KEY=sua_api_key
CLOUDINARY_API_SECRET=seu_api_secret

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend (`.env`)
```bash
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Deploy

### Docker Compose (Produção)
```bash
# Configurar variáveis
cp .env.example .env
# Editar com valores de produção

# Build e deploy
docker-compose -f docker-compose.prod.yml up -d

# Popular templates
docker exec -it portfolio-backend-prod npm run seed
```

### Backend (Heroku/Railway)
```bash
# Configure variáveis de ambiente
# Deploy pasta backend/
```

### Frontend (Netlify/Vercel)
```bash
cd frontend
npm run build
# Deploy pasta dist/
```

## 📊 Estatísticas do Projeto

- **Commits**: 4
- **Arquivos**: 90+
- **Linhas de código**: ~12,000+
- **Componentes React**: 20+
- **Endpoints API**: 15+
- **Templates**: 4
- **Temas**: 4 presets
- **Tipos de seção**: 5

## 🗺 Roadmap

### ✅ Fase 1 - MVP Funcional (COMPLETA)
- [x] Upload de imagens
- [x] Editores de conteúdo
- [x] Renderização real
- [x] Templates prontos
- [x] Seed de dados
- [x] Preview em tempo real

### ✅ Fase 2 - Experiência (PARCIAL)
- [x] Theme customizer visual
- [ ] Validação frontend (react-hook-form)
- [ ] Loading states e skeleton loaders
- [ ] SEO e meta tags dinâmicas

### 🚧 Fase 3 - Avançado (PRÓXIMAS)
- [ ] Deploy automático (Netlify/Vercel)
- [ ] Analytics detalhado com gráficos
- [ ] Custom domains
- [ ] Autenticação social (Google/GitHub)
- [ ] Editor de texto rico (WYSIWYG)
- [ ] Mais templates
- [ ] Export HTML/CSS
- [ ] Modo dark no editor

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/NovaFeature`)
3. Commit suas mudanças (`git commit -m 'feat: Adicionar NovaFeature'`)
4. Push para a branch (`git push origin feature/NovaFeature`)
5. Abra um Pull Request

## 📝 Licença

MIT License - veja [LICENSE](LICENSE)

## 💬 Suporte

- 📧 Email: suporte@portfoliobuilder.com
- 🐛 Issues: [GitHub Issues](https://github.com/seu-usuario/portfolio-website-builder/issues)
- 📖 Docs: [API Documentation](./API.md)

---

**Desenvolvido com** ❤️ **usando React, TypeScript, Node.js e MongoDB**

**Portfolio Website Builder** - Crie seu portfólio profissional em minutos, sem código! 🚀
