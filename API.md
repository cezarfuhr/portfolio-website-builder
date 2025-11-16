# Portfolio Builder - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

Todas as rotas protegidas requerem um token JWT no header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Usuário cadastrado com sucesso"
}
```

#### Login
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Login realizado com sucesso"
}
```

#### Get Profile
```http
GET /api/auth/profile
```
*Requires authentication*

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Portfolios

#### Create Portfolio
```http
POST /api/portfolios
```
*Requires authentication*

**Request Body:**
```json
{
  "title": "My Portfolio",
  "slug": "my-portfolio",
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

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f191e810c19729de860ea",
    "title": "My Portfolio",
    "slug": "my-portfolio",
    "template": "modern",
    "theme": { ... },
    "sections": [],
    "published": false,
    "analytics": {
      "pageViews": 0,
      "uniqueVisitors": 0,
      "sources": []
    },
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  "message": "Portfólio criado com sucesso"
}
```

#### List User Portfolios
```http
GET /api/portfolios
```
*Requires authentication*

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "My Portfolio",
      "slug": "my-portfolio",
      "published": false,
      ...
    }
  ],
  "count": 1
}
```

#### Get Portfolio by ID
```http
GET /api/portfolios/:id
```
*Requires authentication*

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f191e810c19729de860ea",
    "title": "My Portfolio",
    ...
  }
}
```

#### Update Portfolio
```http
PUT /api/portfolios/:id
```
*Requires authentication*

**Request Body:**
```json
{
  "title": "Updated Title",
  "theme": { ... }
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": { ... },
  "message": "Portfólio atualizado com sucesso"
}
```

#### Delete Portfolio
```http
DELETE /api/portfolios/:id
```
*Requires authentication*

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Portfólio excluído com sucesso"
}
```

#### Publish Portfolio
```http
POST /api/portfolios/:id/publish
```
*Requires authentication*

**Response:** `200 OK`
```json
{
  "success": true,
  "data": { "published": true, ... },
  "message": "Portfólio publicado com sucesso"
}
```

#### Unpublish Portfolio
```http
POST /api/portfolios/:id/unpublish
```
*Requires authentication*

**Response:** `200 OK`
```json
{
  "success": true,
  "data": { "published": false, ... },
  "message": "Portfólio despublicado com sucesso"
}
```

#### Update Sections
```http
PUT /api/portfolios/:id/sections
```
*Requires authentication*

**Request Body:**
```json
{
  "sections": [
    {
      "id": "section-1",
      "type": "hero",
      "order": 0,
      "visible": true,
      "content": {
        "title": "Hello, I'm John",
        "subtitle": "Full Stack Developer"
      }
    },
    {
      "id": "section-2",
      "type": "about",
      "order": 1,
      "visible": true,
      "content": {
        "title": "About Me",
        "description": "I'm a passionate developer..."
      }
    }
  ]
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": { ... },
  "message": "Seções atualizadas com sucesso"
}
```

---

### Templates

#### List Templates
```http
GET /api/templates?category=modern&isPremium=false
```

**Query Parameters:**
- `category` (optional): creative, professional, minimal, modern, developer
- `isPremium` (optional): true, false

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Modern Developer",
      "description": "Template moderno para desenvolvedores",
      "thumbnail": "/templates/modern-developer.jpg",
      "category": "developer",
      "sections": [ ... ],
      "defaultTheme": { ... },
      "isPremium": false
    }
  ],
  "count": 1
}
```

#### Get Template by ID
```http
GET /api/templates/:id
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Modern Developer",
    ...
  }
}
```

---

### Public Routes

#### View Published Portfolio
```http
GET /api/public/portfolio/:slug
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "My Portfolio",
    "slug": "my-portfolio",
    "template": "modern",
    "theme": { ... },
    "sections": [ ... ],
    "published": true,
    "analytics": {
      "pageViews": 42,
      "uniqueVisitors": 15,
      "lastVisit": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Token de autenticação não fornecido"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Portfólio não encontrado"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Erro interno do servidor"
}
```

---

## Section Types

Tipos de seção disponíveis:
- `hero`: Seção principal/banner
- `about`: Sobre mim
- `projects`: Projetos
- `skills`: Habilidades
- `contact`: Contato
- `custom`: Seção customizada

## Theme Structure

```json
{
  "name": "Theme Name",
  "colors": {
    "primary": "#HEX",
    "secondary": "#HEX",
    "background": "#HEX",
    "text": "#HEX",
    "accent": "#HEX"
  },
  "fonts": {
    "heading": "Font Name",
    "body": "Font Name"
  },
  "spacing": {
    "base": 8
  }
}
```

## Rate Limiting

- Window: 15 minutos
- Limite: 100 requisições por IP
- Headers de resposta:
  - `X-RateLimit-Limit`: Limite máximo
  - `X-RateLimit-Remaining`: Requisições restantes
  - `X-RateLimit-Reset`: Timestamp do reset
