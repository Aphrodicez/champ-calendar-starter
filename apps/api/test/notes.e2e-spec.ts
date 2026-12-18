import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';

describe('API (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /health answers without touching the DB', async () => {
    await request(app.getHttpServer()).get('/health').expect(200).expect({ status: 'ok' });
  });

  it('POST /notes rejects fields that are not in the DTO', async () => {
    await request(app.getHttpServer()).post('/notes').send({ title: 'x', extra: 1 }).expect(400);
  });

  it('POST /notes rejects a title that is not a string', async () => {
    await request(app.getHttpServer()).post('/notes').send({ title: 5 }).expect(400);
  });

  it('POST /notes saves a note that GET /notes then returns', async () => {
    const title = `e2e-${Date.now()}`;
    const created = await request(app.getHttpServer()).post('/notes').send({ title }).expect(201);
    expect(created.body.title).toBe(title);

    const list = await request(app.getHttpServer()).get('/notes').expect(200);
    expect(list.body.map((n: { title: string }) => n.title)).toContain(title);
  });
});
