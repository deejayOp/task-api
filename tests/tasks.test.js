import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { createDb } from '../src/db.js';

// Every test gets its own empty in-memory database
const api = () => createApp(createDb(':memory:'));
const url = '/api/v1/tasks';

test('POST creates a task', async () => {
  const res = await request(api()).post(url).send({ title: 'Study' });
  assert.equal(res.status, 201);
  assert.equal(res.body.status, 'pending');
});

test('POST without a title returns 400', async () => {
  const res = await request(api()).post(url).send({});
  assert.equal(res.status, 400);
});

test('create, read, update, delete', async () => {
  const app = api();
  const { body } = await request(app).post(url).send({ title: 'A' });
  assert.equal((await request(app).get(url)).body.length, 1);
  const put = await request(app).put(`${url}/${body.id}`).send({ title: 'B', status: 'done' });
  assert.equal(put.body.title, 'B');
  assert.equal((await request(app).delete(`${url}/${body.id}`)).status, 204);
  assert.equal((await request(app).get(`${url}/${body.id}`)).status, 404);
});

test('impossible date returns 400', async () => {
  const res = await request(api()).post(url).send({ title: 'A', due_date: '2027-02-30' });
  assert.equal(res.status, 400);
});

test('malformed JSON returns 400', async () => {
  const res = await request(api()).post(url).set('Content-Type', 'application/json').send('{bad');
  assert.equal(res.status, 400);
});
