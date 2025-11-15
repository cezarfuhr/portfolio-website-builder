# Portfolio Website Builder

Construtor de sites de portfólio profissional com drag-and-drop e templates prontos.

## Features

- **Drag-and-Drop Editor**: Interface intuitiva para organizar seções do portfólio
- **Templates Responsivos**: Templates prontos para diferentes estilos (Modern, Creative, Professional, Minimal)
- **Temas Customizáveis**: Sistema completo de temas com cores, fontes e espaçamentos
- **Analytics Integrado**: Rastreamento de visualizações e visitantes únicos
- **Deploy Automático**: Publicação instantânea de portfólios
- **API Gerenciável**: API REST completa e documentada

## Stack Tecnológica

### Backend
- **Node.js** + **Express** - Framework web
- **TypeScript** - Tipagem estática
- **MongoDB** + **Mongoose** - Banco de dados
- **JWT** - Autenticação
- **Jest** + **Supertest** - Testes

### Frontend
- **React 18** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **React DnD** - Drag and Drop
- **Styled Components** - Estilização
- **Zustand** - Gerenciamento de estado
- **React Router** - Roteamento
- **Vite** - Build tool
- **Vitest** - Testes

### Infraestrutura
- **Docker** + **Docker Compose** - Containerização
- **Nginx** - Servidor web (produção)
- **MongoDB** - Banco de dados

## Arquitetura

```
portfolio-website-builder/
├── backend/                 # Microsserviço Backend
│   ├── src/
│   │   ├── controllers/    # Controladores da API
│   │   ├── models/         # Modelos do MongoDB
│   │   ├── routes/         # Rotas da API
│   │   ├── middlewares/    # Middlewares (auth, errors)
│   │   ├── config/         # Configurações
│   │   ├── services/       # Serviços de negócio
│   │   └── types/          # Tipos TypeScript
│   ├── tests/              # Testes (unit + integration)
│   ├── Dockerfile          # Imagem de produção
│   └── Dockerfile.dev      # Imagem de desenvolvimento
│
├── frontend/               # Microsserviço Frontend
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   │   └── DragDrop/  # Sistema drag-and-drop
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── stores/         # Stores Zustand
│   │   ├── services/       # Serviços (API)
│   │   ├── templates/      # Templates prontos
│   │   ├── themes/         # Temas customizáveis
│   │   ├── styles/         # Estilos globais
│   │   └── types/          # Tipos TypeScript
│   ├── Dockerfile          # Imagem de produção
│   └── Dockerfile.dev      # Imagem de desenvolvimento
│
├── docker-compose.yml      # Orquestração (desenvolvimento)
├── docker-compose.prod.yml # Orquestração (produção)
└── README.md               # Documentação
```

## Instalação e Uso

### Pré-requisitos

- **Docker** >= 20.10
- **Docker Compose** >= 2.0
- **Node.js** >= 20 (para desenvolvimento local)

### Desenvolvimento com Docker

1. **Clone o repositório:**
```bash
git clone <repository-url>
cd portfolio-website-builder
```

2. **Configure as variáveis de ambiente:**
```bash
cp .env.example .env
```

3. **Inicie os serviços:**
```bash
docker-compose up
```

4. **Acesse a aplicação:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- MongoDB: mongodb://localhost:27017

### Desenvolvimento Local (sem Docker)

#### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Produção

1. **Configure as variáveis de ambiente de produção:**
```bash
cp .env.example .env
# Edite .env com valores seguros
```

2. **Execute com Docker Compose:**
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## API Documentation

### Autenticação

#### POST /api/auth/register
Registra um novo usuário.

**Request:**
```json
{
  "email": "usuario@exemplo.com",
  "password": "senha123",
  "name": "Nome do Usuário"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "...",
      "email": "usuario@exemplo.com",
      "name": "Nome do Usuário"
    },
    "token": "jwt_token..."
  },
  "message": "Usuário cadastrado com sucesso"
}
```

#### POST /api/auth/login
Realiza login.

**Request:**
```json
{
  "email": "usuario@exemplo.com",
  "password": "senha123"
}
```

#### GET /api/auth/profile
Retorna perfil do usuário autenticado (requer token).

### Portfólios

#### POST /api/portfolios
Cria um novo portfólio (requer autenticação).

**Request:**
```json
{
  "title": "Meu Portfólio",
  "slug": "meu-portfolio",
  "template": "modern",
  "theme": {
    "name": "Default",
    "colors": {
      "primary": "#3B82F6",
      "secondary": "#10B981",
      "background": "#FFFFFF",
      "text": "#1F2937",
      "accent": "#F59E0B"
    },
    "fonts": {
      "heading": "Inter",
      "body": "Inter"
    },
    "spacing": {
      "base": 8
    }
  },
  "sections": []
}
```

#### GET /api/portfolios
Lista todos os portfólios do usuário (requer autenticação).

#### GET /api/portfolios/:id
Retorna um portfólio específico (requer autenticação).

#### PUT /api/portfolios/:id
Atualiza um portfólio (requer autenticação).

#### DELETE /api/portfolios/:id
Exclui um portfólio (requer autenticação).

#### POST /api/portfolios/:id/publish
Publica um portfólio (requer autenticação).

#### POST /api/portfolios/:id/unpublish
Despublica um portfólio (requer autenticação).

#### PUT /api/portfolios/:id/sections
Atualiza seções do portfólio (requer autenticação).

**Request:**
```json
{
  "sections": [
    {
      "id": "section-1",
      "type": "hero",
      "order": 0,
      "visible": true,
      "content": {
        "title": "Olá, eu sou João",
        "subtitle": "Desenvolvedor Full Stack"
      }
    }
  ]
}
```

### Templates

#### GET /api/templates
Lista todos os templates disponíveis.

**Query Parameters:**
- `category`: string (creative, professional, minimal, modern, developer)
- `isPremium`: boolean

#### GET /api/templates/:id
Retorna um template específico.

### Rotas Públicas

#### GET /api/public/portfolio/:slug
Visualiza um portfólio publicado (incrementa analytics).

## Testes

### Backend

```bash
cd backend
npm test                    # Todos os testes
npm run test:unit          # Testes unitários
npm run test:integration   # Testes de integração
```

**Cobertura de testes:**
- Modelos (User, Portfolio, Template)
- Rotas de autenticação
- Rotas de portfólio
- Middlewares

### Frontend

```bash
cd frontend
npm test                   # Todos os testes
npm run test:coverage     # Com cobertura
```

## Funcionalidades Principais

### Sistema Drag-and-Drop

O editor utiliza **React DnD** para permitir reorganização intuitiva das seções:

```typescript
// Componente DraggableSection
<DraggableSection
  section={section}
  index={index}
  moveSection={moveSection}
  onEdit={handleEdit}
  onDelete={handleDelete}
  onToggleVisibility={handleToggleVisibility}
/>
```

### Templates Prontos

4 templates pré-configurados:
- **Modern Developer**: Para desenvolvedores com foco em projetos
- **Creative Portfolio**: Para designers e artistas
- **Professional**: Para empresas e freelancers
- **Minimal**: Foco no conteúdo

### Sistema de Temas

Temas customizáveis com:
- Cores (primary, secondary, background, text, accent)
- Fontes (heading, body)
- Espaçamentos (base)

### Analytics

Rastreamento automático de:
- Visualizações de página
- Visitantes únicos
- Última visita
- Fontes de tráfego

## Variáveis de Ambiente

### Backend (.env)

```bash
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://mongodb:27017/portfolio_builder
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)

```bash
VITE_API_URL=http://localhost:5000/api
```

## Segurança

- Autenticação JWT
- Bcrypt para hash de senhas
- Helmet para headers de segurança
- Rate limiting
- Validação de dados (express-validator)
- CORS configurado
- XSS protection

## Deploy

### Netlify (Frontend)

```bash
cd frontend
npm run build
# Deploy pasta dist/
```

### Heroku/Railway (Backend)

```bash
# Configure variáveis de ambiente
# Deploy diretório backend/
```

### Docker (Full Stack)

```bash
docker-compose -f docker-compose.prod.yml up -d
```

## Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

MIT License

## Suporte

Para suporte, envie um email para suporte@portfoliobuilder.com ou abra uma issue no GitHub.

---

**Desenvolvido com** ❤️ **usando React, TypeScript, Node.js e MongoDB**
