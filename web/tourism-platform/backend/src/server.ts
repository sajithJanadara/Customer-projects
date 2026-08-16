import 'dotenv/config';
import { createApp } from './app/app.js';
import { env } from './app/config/env.js';
import { connectDatabase } from './shared/database/mongoose.js';
import { logger } from './shared/logging/logger.js';

async function bootstrap() {
  await connectDatabase();

  const app = createApp();

  const server = app.listen(env.PORT, env.HOST, () => {
    logger.info({ port: env.PORT, env: env.NODE_ENV }, 'Tourism platform started');
  });

  const shutdown = async (signal: string) => {
    logger.info({ signal }, 'Shutdown requested');
    server.close(async () => {
      await import('./shared/database/mongoose.js').then(m => m.disconnectDatabase());
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => void shutdown('SIGTERM'));
  process.on('SIGINT', () => void shutdown('SIGINT'));
}

bootstrap().catch(error => {
  logger.fatal({ err: error }, 'Failed to start application');
  process.exit(1);
});
