// tests/api/api.spec.ts
// API automation with Playwright's request fixture (no browser).
// Target: JSONPlaceholder, a free public REST API. SauceDemo has no public API.

import { test, expect } from '@playwright/test';

const API = 'https://jsonplaceholder.typicode.com';

test.describe('API — Posts Resource', () => {

  test('GET /posts/1 returns the post with the expected fields', async ({ request }) => {
    const res = await request.get(`${API}/posts/1`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toMatchObject({ id: 1, userId: 1 });
    expect(typeof body.title).toBe('string');
    expect(typeof body.body).toBe('string');
  });

  test('GET /posts returns a list of 100 posts', async ({ request }) => {
    const res = await request.get(`${API}/posts`);
    expect(res.ok()).toBeTruthy();
    expect(await res.json()).toHaveLength(100);
  });

  test('GET /posts?userId=1 returns only posts of that user', async ({ request }) => {
    const res = await request.get(`${API}/posts`, { params: { userId: 1 } });
    const posts = await res.json();
    expect(posts.length).toBeGreaterThan(0);
    for (const post of posts) {
      expect(post.userId).toBe(1);
    }
  });

  test('POST /posts creates a post and returns 201 with an id', async ({ request }) => {
    const payload = { title: 'QA post', body: 'created by Playwright', userId: 1 };
    const res = await request.post(`${API}/posts`, { data: payload });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body).toMatchObject(payload);
    expect(body.id).toBeDefined();
  });

  test('PUT /posts/1 updates the post', async ({ request }) => {
    const payload = { id: 1, title: 'updated', body: 'updated body', userId: 1 };
    const res = await request.put(`${API}/posts/1`, { data: payload });
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject(payload);
  });

  test('DELETE /posts/1 returns 200', async ({ request }) => {
    const res = await request.delete(`${API}/posts/1`);
    expect(res.status()).toBe(200);
  });

  test('GET /posts/9999 returns 404 for a post that does not exist', async ({ request }) => {
    const res = await request.get(`${API}/posts/9999`);
    expect(res.status()).toBe(404);
  });

});
