import request from 'supertest';
import app from '../../src/app';
import '../setup';

describe('Portfolio Routes', () => {
  let token: string;
  let userId: string;

  beforeEach(async () => {
    const response = await request(app).post('/api/auth/register').send({
      email: 'test@example.com',
      password: 'password123',
      name: 'Test User',
    });
    token = response.body.data.token;
    userId = response.body.data.user.id;
  });

  const validPortfolio = {
    title: 'My Portfolio',
    slug: 'my-portfolio',
    template: 'modern',
    theme: {
      name: 'Default',
      colors: {
        primary: '#3B82F6',
        secondary: '#10B981',
        background: '#FFFFFF',
        text: '#1F2937',
        accent: '#F59E0B',
      },
      fonts: {
        heading: 'Inter',
        body: 'Inter',
      },
      spacing: {
        base: 8,
      },
    },
    sections: [],
  };

  describe('POST /api/portfolios', () => {
    it('should create a new portfolio', async () => {
      const response = await request(app)
        .post('/api/portfolios')
        .set('Authorization', `Bearer ${token}`)
        .send(validPortfolio)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(validPortfolio.title);
      expect(response.body.data.slug).toBe(validPortfolio.slug);
    });

    it('should not create portfolio without authentication', async () => {
      const response = await request(app)
        .post('/api/portfolios')
        .send(validPortfolio)
        .expect(401);

      expect(response.body.success).toBe(false);
    });

    it('should not create portfolio with duplicate slug', async () => {
      await request(app)
        .post('/api/portfolios')
        .set('Authorization', `Bearer ${token}`)
        .send(validPortfolio);

      const response = await request(app)
        .post('/api/portfolios')
        .set('Authorization', `Bearer ${token}`)
        .send(validPortfolio)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/portfolios', () => {
    it('should get all user portfolios', async () => {
      await request(app)
        .post('/api/portfolios')
        .set('Authorization', `Bearer ${token}`)
        .send(validPortfolio);

      const response = await request(app)
        .get('/api/portfolios')
        .set('Authorization', `Bearer ${token}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(1);
      expect(response.body.count).toBe(1);
    });

    it('should not get portfolios without authentication', async () => {
      await request(app).get('/api/portfolios').expect(401);
    });
  });

  describe('GET /api/portfolios/:id', () => {
    it('should get portfolio by id', async () => {
      const createResponse = await request(app)
        .post('/api/portfolios')
        .set('Authorization', `Bearer ${token}`)
        .send(validPortfolio);

      const portfolioId = createResponse.body.data._id;

      const response = await request(app)
        .get(`/api/portfolios/${portfolioId}`)
        .set('Authorization', `Bearer ${token}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data._id).toBe(portfolioId);
    });

    it('should not get portfolio with invalid id', async () => {
      const response = await request(app)
        .get('/api/portfolios/invalid-id')
        .set('Authorization', `Bearer ${token}`)
        .expect(500);
    });
  });

  describe('PUT /api/portfolios/:id', () => {
    it('should update portfolio', async () => {
      const createResponse = await request(app)
        .post('/api/portfolios')
        .set('Authorization', `Bearer ${token}`)
        .send(validPortfolio);

      const portfolioId = createResponse.body.data._id;

      const response = await request(app)
        .put(`/api/portfolios/${portfolioId}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'Updated Title' })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe('Updated Title');
    });
  });

  describe('DELETE /api/portfolios/:id', () => {
    it('should delete portfolio', async () => {
      const createResponse = await request(app)
        .post('/api/portfolios')
        .set('Authorization', `Bearer ${token}`)
        .send(validPortfolio);

      const portfolioId = createResponse.body.data._id;

      const response = await request(app)
        .delete(`/api/portfolios/${portfolioId}`)
        .set('Authorization', `Bearer ${token}`)
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });

  describe('POST /api/portfolios/:id/publish', () => {
    it('should publish portfolio', async () => {
      const createResponse = await request(app)
        .post('/api/portfolios')
        .set('Authorization', `Bearer ${token}`)
        .send(validPortfolio);

      const portfolioId = createResponse.body.data._id;

      const response = await request(app)
        .post(`/api/portfolios/${portfolioId}/publish`)
        .set('Authorization', `Bearer ${token}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.published).toBe(true);
    });
  });

  describe('PUT /api/portfolios/:id/sections', () => {
    it('should update portfolio sections', async () => {
      const createResponse = await request(app)
        .post('/api/portfolios')
        .set('Authorization', `Bearer ${token}`)
        .send(validPortfolio);

      const portfolioId = createResponse.body.data._id;

      const sections = [
        {
          id: 'section-1',
          type: 'hero',
          order: 0,
          visible: true,
          content: { title: 'Hero Section' },
        },
      ];

      const response = await request(app)
        .put(`/api/portfolios/${portfolioId}/sections`)
        .set('Authorization', `Bearer ${token}`)
        .send({ sections })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.sections).toHaveLength(1);
    });
  });
});
