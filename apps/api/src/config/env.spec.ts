import { loadEnv } from './env.js';

const valid = {
  DATABASE_URL: 'postgresql://champ:champ@localhost:5432/champ',
  PORT: '3001',
  WEB_URL: 'http://localhost:3000',
  JWT_SECRET: 'x'.repeat(32),
};

describe('loadEnv', () => {
  it('lists every missing variable in one error', () => {
    expect(() => loadEnv({})).toThrow(/DATABASE_URL[\s\S]*JWT_SECRET/);
  });

  it('rejects a PORT that is not a number', () => {
    expect(() => loadEnv({ ...valid, PORT: 'abc' })).toThrow(/PORT/);
  });

  it('returns PORT as a number', () => {
    expect(loadEnv(valid).PORT).toBe(3001);
  });

  it('strips trailing slashes from AI_URL and WEB_URL', () => {
    const env = loadEnv({
      ...valid,
      AI_URL: 'https://ai.example.com/',
      WEB_URL: 'https://web.example.com//',
    });
    expect(env.AI_URL).toBe('https://ai.example.com');
    expect(env.WEB_URL).toBe('https://web.example.com');
  });

  it('defaults PORT to 3001 when unset', () => {
    const { PORT: _unused, ...rest } = valid;
    expect(loadEnv(rest).PORT).toBe(3001);
  });
});
