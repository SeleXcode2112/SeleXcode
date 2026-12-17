const nodemailer = require('nodemailer');
const env = require('../config/env');

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  if (!env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    return null;
  }

  transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465,
    auth: {
      user: env.smtp.user,
      pass: env.smtp.pass,
    },
  });

  return transporter;
}

/**
 * Send a contact notification email if SMTP is configured; skips gracefully otherwise.
 */
async function sendContactNotification({ name, email, subject, service, budget, message }) {
  const mailer = getTransporter();
  if (!mailer || !env.smtp.receiverEmail) {
    return { sent: false, reason: 'SMTP not configured' };
  }

  const metadata = [
    `From: ${name} <${email}>`,
    `Service: ${service || 'General Inquiry'}`,
    budget ? `Budget: ${budget}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  await mailer.sendMail({
    from: `"SeleXcode Portfolio" <${env.smtp.user}>`,
    to: env.smtp.receiverEmail,
    replyTo: email,
    subject: `[SeleXcode Contact] ${subject}`,
    text: `${metadata}\n\n${message}`,
  });

  return { sent: true };
}

module.exports = { sendContactNotification };
