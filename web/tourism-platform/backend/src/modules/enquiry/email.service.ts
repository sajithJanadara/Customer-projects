import nodemailer from 'nodemailer';
import { env } from '../../app/config/env.js';
import { logger } from '../../shared/logging/logger.js';

export async function sendEnquiryNotification(input:{name:string;email:string;phone?:string;message:string}) {
  if (!env.SMTP_HOST || !env.SMTP_PORT || !env.SMTP_FROM) return;

  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: false,
    ...(env.SMTP_USERNAME ? { auth: { user: env.SMTP_USERNAME, pass: env.SMTP_PASSWORD ?? '' } } : {})
  });

  try {
    await transport.sendMail({
      from: env.SMTP_FROM,
      to: env.SMTP_FROM,
      replyTo: input.email,
      subject: `New tourism enquiry from ${input.name}`,
      text: [
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Phone: ${input.phone ?? '-'}`,
        '',
        input.message
      ].join('\n')
    });
  } catch (error) {
    logger.error({ err:error }, 'Enquiry email delivery failed');
  }
}
