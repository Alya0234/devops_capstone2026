
const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('../server');

test('Home endpoint returns application information', async () => {
    const response = await request(app).get('/');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.status, 'Running');
});

test('Health endpoint returns Healthy', async () => {
    const response = await request(app).get('/health');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.status, 'Healthy');
});

test('Readiness endpoint returns Ready', async () => {
    const response = await request(app).get('/ready');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.status, 'Ready');
});

test('Version endpoint returns v1', async () => {
    const response = await request(app).get('/version');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.version, 'v1');
});
