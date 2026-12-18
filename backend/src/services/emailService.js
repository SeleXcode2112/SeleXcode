const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
const env = require('../config/env');
const ContactInfo = require('../models/ContactInfo');

let transporter = null;

const LOGO_CID = 'selexcode-logo';
const DEFAULT_SUPPORT_EMAIL = 'selexcodeinfo@gmail.com';
const DEFAULT_SUPPORT_PHONE = '0995903572';

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function resolveLogoPath() {
  const candidates = [
    path.resolve(__dirname, '../assets/Logo.png'),
    path.resolve(__dirname, '../../../react/src/assets/Logo.png'),
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

function resolveLogoSetup(publicBaseUrl = '') {
  const configured = String(process.env.EMAIL_LOGO_URL || '').trim();
  if (/^https:\/\//i.test(configured)) {
    return { logoSrc: configured, attachments: [] };
  }

  const cleanBase = String(publicBaseUrl || '').trim().replace(/\/+$/, '');
  const isPublicHttps =
    /^https:\/\//i.test(cleanBase) &&
    !cleanBase.includes('localhost') &&
    !cleanBase.includes('127.0.0.1');

  if (isPublicHttps) {
    return { logoSrc: `${cleanBase}/selexcode-logo.png`, attachments: [] };
  }

  const logoPath = resolveLogoPath();
  if (!logoPath) {
    return { logoSrc: '', attachments: [] };
  }

  return {
    logoSrc: `cid:${LOGO_CID}`,
    attachments: [
      {
        path: logoPath,
        cid: LOGO_CID,
        contentType: 'image/png',
        contentDisposition: 'inline',
        filename: false,
      },
    ],
  };
}

function buildBrandHeaderHtml(logoSrc) {
  if (!logoSrc) {
    return `
      <h1 style="margin: 0; font-size: 26px; font-weight: 800; letter-spacing: 2px; color: #1e293b;">
        SELE<span style="color: #ea580c;">X</span>CODE
      </h1>
    `;
  }

  return `
    <span style="display: inline-block; background-color: #0e1117; padding: 8px 16px; border-radius: 10px;">
      <img src="${escapeHtml(logoSrc)}" alt="SeleXcode" style="display: block; max-height: 44px; width: auto; margin: 0 auto; border: 0;" />
    </span>
  `;
}

function buildEmailLayout({ title, publicBaseUrl = '', bodyHtml, footerHtml }) {
  const { logoSrc, attachments } = resolveLogoSetup(publicBaseUrl);
  const year = new Date().getFullYear();

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8fafc; padding: 40px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.06);">
          <tr>
            <td align="center" style="padding: 30px 20px; background-color: #ffffff; border-bottom: 1px solid #f1f5f9;">
              ${buildBrandHeaderHtml(logoSrc)}
            </td>
          </tr>
          <tr>
            <td align="center" style="padding: 40px 30px; background-color: #fff9f5;">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td align="center" style="padding: 30px 20px; background-color: #ffffff; border-top: 1px solid #f1f5f9;">
              ${footerHtml || ''}
              <p style="margin: 0; font-size: 12px; color: #94a3b8;">
                &copy; ${year} SeleXcode. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();

  return { html, attachments };
}

async function getSupportContact() {
  const fallbackEmail = env.smtp.receiverEmail || DEFAULT_SUPPORT_EMAIL;
  try {
    const items = await ContactInfo.find({ type: { $in: ['email', 'phone'] } }).sort({ order: 1 });
    const emailItem = items.find((i) => i.type === 'email');
    const phoneItem = items.find((i) => i.type === 'phone');
    return {
      email: emailItem?.value || fallbackEmail,
      phone: phoneItem?.value || DEFAULT_SUPPORT_PHONE,
    };
  } catch {
    return {
      email: fallbackEmail,
      phone: DEFAULT_SUPPORT_PHONE,
    };
  }
}

function getTransporter() {
  if (transporter) return transporter;
  if (!env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    return null;
  }

  transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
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

  const configuredClient = String(env.clientUrl || '').split(',')[0].trim();
  const metadata = [
    `From: ${name} <${email}>`,
    `Service: ${service || 'General Inquiry'}`,
    budget ? `Budget: ${budget}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const bodyHtml = `
    <p style="margin: 0 0 8px 0; font-size: 12px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #ea580c;">
      New Contact Inquiry
    </p>
    <h2 style="margin: 0 0 20px 0; font-size: 22px; font-weight: 700; color: #1e293b;">
      ${escapeHtml(subject)}
    </h2>
    <table width="100%" cellpadding="0" cellspacing="0" style="text-align: left; background-color: #ffffff; border: 1px solid #fed7aa; border-radius: 8px; padding: 20px;">
      <tr>
        <td style="font-size: 14px; line-height: 1.6; color: #334155;">
          <p style="margin: 0 0 6px 0;"><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
          <p style="margin: 0 0 6px 0;"><strong>Service:</strong> ${escapeHtml(service || 'General Inquiry')}</p>
          ${budget ? `<p style="margin: 0 0 12px 0;"><strong>Budget:</strong> ${escapeHtml(budget)}</p>` : ''}
          <p style="margin: 12px 0 0 0; padding-top: 12px; border-top: 1px solid #f1f5f9; white-space: pre-line; color: #1e293b;">
            ${escapeHtml(message)}
          </p>
        </td>
      </tr>
    </table>
  `;

  const { html, attachments } = buildEmailLayout({
    title: subject,
    publicBaseUrl: configuredClient,
    bodyHtml,
  });

  await mailer.sendMail({
    from: `"SeleXcode Portfolio" <${env.smtp.user}>`,
    to: env.smtp.receiverEmail,
    replyTo: email,
    subject: `[SeleXcode Contact] ${subject}`,
    text: `${metadata}\n\n${message}`,
    html,
    attachments,
  });

  return { sent: true };
}

/**
 * Send a single-use password reset email matching the SeleXcode card layout.
 */
async function sendPasswordResetEmail({
  to,
  name,
  resetUrl,
  publicBaseUrl = '',
  expiresMinutes = 15,
}) {
  const mailer = getTransporter();
  if (!mailer) {
    return { sent: false, reason: 'SMTP not configured' };
  }

  const support = await getSupportContact();
  const safeName = escapeHtml(String(name || 'there'));

  const text = [
    `Hi ${String(name || 'there').replace(/[<>]/g, '')},`,
    '',
    `You've requested to reset your password for SeleXcode.`,
    `Use the link below within ${expiresMinutes} minutes to reset it:`,
    '',
    resetUrl,
    '',
    "If you didn't request this, please ignore this email.",
    `Support: ${support.phone} | ${support.email}`,
  ].join('\n');

  const bodyHtml = `
    <h2 style="margin: 0 0 20px 0; font-size: 24px; font-weight: 700; color: #1e293b;">
      Reset your password
    </h2>
    <p style="margin: 0 0 12px 0; font-size: 15px; line-height: 1.6; color: #475569;">
      Hi ${safeName}, you&apos;ve requested to reset your password for SeleXcode.
    </p>
    <p style="margin: 0 0 12px 0; font-size: 15px; line-height: 1.6; color: #475569;">
      Please click on the reset button below within ${expiresMinutes} minutes to do so.
    </p>
    <p style="margin: 0 0 30px 0; font-size: 14px; line-height: 1.6; color: #64748b;">
      If you didn&apos;t request this, please ignore this email.
    </p>
    <table cellpadding="0" cellspacing="0" style="margin: 0 auto;">
      <tr>
        <td align="center" style="background-color: #ea580c; border-radius: 6px;">
          <a href="${escapeHtml(resetUrl)}" target="_blank" rel="noreferrer" style="display: inline-block; padding: 14px 32px; font-size: 16px; font-weight: 600; color: #ffffff; text-decoration: none; border-radius: 6px;">
            Reset Password
          </a>
        </td>
      </tr>
    </table>
  `;

  const footerHtml = `
    <p style="margin: 0 0 12px 0; font-size: 13px; color: #64748b; line-height: 1.6;">
      If you have any questions, feel free to reach out to us at
      <a href="tel:${escapeHtml(support.phone.replace(/[^\d+]/g, ''))}" style="color: #f97316; text-decoration: none; font-weight: 600;"><span style="color: #f97316;">${escapeHtml(support.phone)}</span></a>
      or email us at
      <a href="mailto:${escapeHtml(support.email)}" style="color: #f97316; text-decoration: none; font-weight: 600;"><span style="color: #f97316;">${escapeHtml(support.email)}</span></a>.
    </p>
  `;

  const { html, attachments } = buildEmailLayout({
    title: 'Reset Your Password',
    publicBaseUrl,
    bodyHtml,
    footerHtml,
  });

  await mailer.sendMail({
    from: `"SeleXcode Security" <${env.smtp.user}>`,
    to,
    subject: 'Reset your SeleXcode password',
    text,
    html,
    attachments,
  });

  return { sent: true };
}

module.exports = { sendContactNotification, sendPasswordResetEmail };
