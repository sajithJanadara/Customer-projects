import 'dotenv/config';
import { env } from '../app/config/env.js';
import { connectDatabase, disconnectDatabase } from '../shared/database/mongoose.js';
import { logger } from '../shared/logging/logger.js';
import { hashPassword } from '../modules/auth/password.js';
import { UserModel } from '../modules/auth/user.model.js';

async function seed() {
  await connectDatabase();

  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set for seeding.');
  }

  const passwordHash = await hashPassword(env.ADMIN_PASSWORD);

  await UserModel.updateOne(
    { customerId: env.CUSTOMER_ID, email: env.ADMIN_EMAIL.toLowerCase() },
    {
      $set: {
        name: env.ADMIN_NAME ?? 'Platform Admin',
        passwordHash,
        role: 'ADMIN',
        active: true,
        customerId: env.CUSTOMER_ID
      }
    },
    { upsert: true }
  );

  logger.info({ email: env.ADMIN_EMAIL, customerId: env.CUSTOMER_ID }, 'Admin seed completed');
  await disconnectDatabase();
}

seed().catch(async error => {
  logger.error({ err: error }, 'Seed failed');
  await disconnectDatabase();
  process.exit(1);
});
