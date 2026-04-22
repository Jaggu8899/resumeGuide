const request = require('supertest');
const app = require('../app');

describe('Resume Guide API Endpoints', () => {
  
  test('GET /api/status - Should return 200 and running status', async () => {
    const response = await request(app).get('/api/status');
    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('Backend is running smoothly');
    expect(response.body).toHaveProperty('timestamp');
  });

  test('GET /api/resumes - Should return a list of resumes', async () => {
    const response = await request(app).get('/api/resumes');
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  test('POST /api/resumes - Should create a new resume with valid data', async () => {
    const newResume = { title: 'Designer', candidate: 'Bob Wilson' };
    const response = await request(app)
      .post('/api/resumes')
      .send(newResume);
    
    expect(response.statusCode).toBe(201);
    expect(response.body.title).toBe('Designer');
    expect(response.body.candidate).toBe('Bob Wilson');
    expect(response.body).toHaveProperty('id');
  });

  test('POST /api/resumes - Should fail (400) if data is missing', async () => {
    const response = await request(app)
      .post('/api/resumes')
      .send({ title: 'Lead Engineer' }); // Missing candidate
    
    expect(response.statusCode).toBe(400);
    expect(response.body.error).toBe('Title and candidate name are required');
  });

});
