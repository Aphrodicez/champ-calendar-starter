import { Global, Module } from '@nestjs/common';
import { ENV, loadEnv } from './env.js';
import { readProcessEnv } from './dotenv.js';

@Global()
@Module({
  providers: [
    {
      provide: ENV,
      useFactory: () => loadEnv(readProcessEnv()),
    },
  ],
  exports: [ENV],
})
export class ConfigModule {}
