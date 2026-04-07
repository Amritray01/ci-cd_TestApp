const request = require('supertest');
const app = require('../server'); // adjust if needed

describe('API Tests', () => {
  test('GET /health should return 200', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
  });
});