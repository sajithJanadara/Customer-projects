import 'dotenv/config';

import {
  input,
  password,
  confirm
} from '@inquirer/prompts';

import { env } from '../app/config/env.js';
import {
  connectDatabase,
  disconnectDatabase
} from '../shared/database/mongoose.js';
import { hashPassword } from '../modules/auth/password.js';
import { UserModel } from '../modules/auth/user.model.js';

async function main(): Promise<void> {
  console.log('');
  console.log('======================================');
  console.log(' Tourism Platform - Create Admin');
  console.log('======================================');
  console.log('');

  console.log(`Customer: ${env.CUSTOMER_NAME}`);
  console.log(`Customer ID: ${env.CUSTOMER_ID}`);
  console.log('');

  const name = (
    await input({
      message: 'Admin name:',
      validate: value =>
        value.trim().length > 0 ||
        'Admin name is required.'
    })
  ).trim();

  const email = (
    await input({
      message: 'Admin email:',
      validate: value => {
        const email = value.trim().toLowerCase();

        if (!email) {
          return 'Admin email is required.';
        }

        const validEmail =
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        return validEmail ||
          'Please enter a valid email address.';
      }
    })
  ).trim().toLowerCase();

  const adminPassword = await password({
    message: 'Admin password:',
    mask: '*',
    validate: value => {

      if (!value) {
        return 'Password is required.';
      }

      if (value.length < 12) {
        return 'Password must contain at least 12 characters.';
      }

      return true;
    }
  });

  const confirmPassword = await password({
    message: 'Confirm password:',
    mask: '*'
  });

  if (adminPassword !== confirmPassword) {
    throw new Error('Passwords do not match.');
  }

  const confirmed = await confirm({
    message: `Create ADMIN user "${email}"?`,
    default: true
  });

  if (!confirmed) {
    console.log('Admin creation cancelled.');
    return;
  }

  try {
    await connectDatabase();

    const existingUser = await UserModel
      .findOne({
        customerId: env.CUSTOMER_ID,
        email
      })
      .lean();

    if (existingUser) {
      throw new Error(
        `A user with email "${email}" already exists for this customer.`
      );
    }

    const passwordHash =
      await hashPassword(adminPassword);

    await UserModel.create({
      customerId: env.CUSTOMER_ID,
      name,
      email,
      passwordHash,
      role: 'ADMIN',
      active: true
    });

    console.log('');
    console.log('✓ Admin created successfully.');
    console.log(`  Email: ${email}`);
    console.log(`  Role: ADMIN`);
    console.log(`  Customer: ${env.CUSTOMER_ID}`);
    console.log('');
    console.log(
      'You can now login through /admin/login.'
    );

  } finally {
    await disconnectDatabase();
  }
}

main().catch(error => {
  console.error('');
  console.error(
    '✗ Failed to create admin:'
  );

  console.error(
    error instanceof Error
      ? error.message
      : error
  );

  process.exit(1);
});