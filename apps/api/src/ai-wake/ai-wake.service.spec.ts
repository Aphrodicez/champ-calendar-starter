import { Logger } from '@nestjs/common';
import { SchedulerRegistry } from '@nestjs/schedule';
import { Test } from '@nestjs/testing';
import { ScheduleModule } from '@nestjs/schedule';
import { AiWakeService } from './ai-wake.service.js';
import { ENV, type Env } from '../config/env.js';

const env = { AI_URL: 'http://ai.test' } as Env;

describe('AiWakeService', () => {
  afterEach(() => vi.restoreAllMocks());

  it('ping calls the AI /health endpoint', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}'));
    await new AiWakeService(env).ping();
    expect(fetchMock.mock.calls[0][0]).toBe('http://ai.test/health');
  });

  it('ping never throws when the AI service is down, it logs a warning', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('ECONNREFUSED'));
    const warn = vi.spyOn(Logger.prototype, 'warn').mockImplementation(() => undefined);
    await expect(new AiWakeService(env).ping()).resolves.toBeUndefined();
    expect(warn).toHaveBeenCalled();
  });

  it('onApplicationBootstrap does not wait for the AI service', () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(new Promise(() => {}));
    const result = new AiWakeService(env).onApplicationBootstrap();
    expect(result).toBeUndefined();
  });

  it('registers a 10-minute interval', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}'));
    const moduleRef = await Test.createTestingModule({
      imports: [ScheduleModule.forRoot()],
      providers: [AiWakeService, { provide: ENV, useValue: env }],
    }).compile();
    await moduleRef.init();
    const registry = moduleRef.get(SchedulerRegistry);
    const intervals = registry.getIntervals();
    expect(intervals).toContain('wake-ai');
    await moduleRef.close();
  });
});
