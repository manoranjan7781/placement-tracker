// These cases are rejected before any database call, so MongoDB is not needed
import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../app.js';

test('rejects an empty application', async () => {
  const res = await request(app).post('/api/applications').send({});
  assert.equal(res.status, 400);
  assert.match(res.body.message, /Company is required/);
});

test('rejects non-object application request bodies', async () => {
  const invalidBodies = [null, [], 'not an object', 42];

  for (const body of invalidBodies) {
    const json = JSON.stringify(body);
    const res = await request(app)
      .post('/api/applications')
      .set('Content-Type', 'application/json')
      .send(json);

    assert.equal(res.status, 400);
    assert.equal(res.body.message, 'Request body must be a JSON object');
  }
});

test('rejects an unknown status and a bad link', async () => {
  const res = await request(app).post('/api/applications').send({ company: 'A', role: 'B', status: 'Nope', link: 'abc' });
  assert.equal(res.status, 400);
  assert.match(res.body.message, /Link must start/);
});

test('rejects an invalid id', async () => {
  const res = await request(app).delete('/api/applications/123');
  assert.equal(res.status, 400);
});

test('returns 404 for an unknown route', async () => {
  const res = await request(app).get('/nope');
  assert.equal(res.status, 404);
});
