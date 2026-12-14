import { Resend } from 'resend';
import { studio } from '../../components/catalog';

export const clean = (value, max = 120) => typeof value === 'string' ? value.trim().slice(0, max) : '';
export const validEmail = value => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value);
export const escape = value => String(value).replace(/[&<>"']/g, c =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);

export async function send({ to, subject, body, replyTo = studio.email }) {
  if (!process.env.RESEND_API_KEY) return false;
  try {
    const mailer = new Resend(process.env.RESEND_API_KEY);
    const { error, data } = await mailer.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to, replyTo, subject,
      html: '<div style="max-width:560px;margin:auto;padding:24px;font:16px/1.6 Arial,sans-serif;color:#201e1b">' +
        '<h2 style="font:30px Georgia,serif">9th of August</h2>' + body +
        '<p style="border-top:1px solid #ddd;padding-top:16px;font-size:13px">Frisco, TX · ' + studio.email + '</p></div>',
    });
    return Boolean(data?.id && !error);
  } catch {
    return false;
  }
}
