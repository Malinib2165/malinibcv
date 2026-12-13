import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const RECIPIENT_EMAIL = process.env.CONTACT_RECIPIENT_EMAIL || 'malinib2165@gmail.com';
const CAPTCHA_SECRET = process.env.CAPTCHA_SECRET || crypto.randomBytes(32).toString('hex');

interface CaptchaPayload {
  answerHash: string;
  nonce: string;
  exp: number;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const usedNonces = new Map<string, number>();
const rateLimiter = new Map<string, RateLimitEntry>();

function pruneMaps(): void {
  const now = Date.now();
  for (const [nonce, exp] of usedNonces.entries()) {
    if (exp < now) usedNonces.delete(nonce);
  }
  for (const [ip, entry] of rateLimiter.entries()) {
    if (entry.resetAt < now) rateLimiter.delete(ip);
  }
}

function hashAnswer(answer: string, nonce: string): string {
  return crypto.createHmac('sha256', CAPTCHA_SECRET).update(`${nonce}:${answer.trim()}`).digest('hex');
}

function signToken(payload: CaptchaPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', CAPTCHA_SECRET).update(encoded).digest('hex');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string, userAnswer: string): { valid: boolean; reason?: string } {
  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false, reason: 'Invalid CAPTCHA token format.' };
  const [encoded, sig] = parts;
  if (!encoded || !sig) return { valid: false, reason: 'Missing CAPTCHA signature.' };

  const expectedSig = crypto.createHmac('sha256', CAPTCHA_SECRET).update(encoded).digest('hex');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return { valid: false, reason: 'CAPTCHA verification signature failed.' };
  }

  let payload: CaptchaPayload;
  try {
    payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as CaptchaPayload;
  } catch {
    return { valid: false, reason: 'Malformed CAPTCHA payload.' };
  }

  if (typeof payload.exp !== 'number' || Date.now() > payload.exp) {
    return { valid: false, reason: 'CAPTCHA challenge expired. Please refresh and try again.' };
  }

  if (!payload.nonce || usedNonces.has(payload.nonce)) {
    return { valid: false, reason: 'CAPTCHA challenge already used. Please request a new one.' };
  }

  const candidateHash = hashAnswer(userAnswer, payload.nonce);
  const candidateBuf = Buffer.from(candidateHash, 'utf8');
  const expectedHashBuf = Buffer.from(payload.answerHash, 'utf8');
  if (
    candidateBuf.length !== expectedHashBuf.length ||
    !crypto.timingSafeEqual(candidateBuf, expectedHashBuf)
  ) {
    return { valid: false, reason: 'Incorrect CAPTCHA answer. Please try again.' };
  }

  usedNonces.set(payload.nonce, payload.exp);
  return { valid: true };
}

function escapePdfText(input: string): string {
  return input.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function buildPlaceholderResumePdf(): Buffer {
  const lines: Array<{ text: string; size: number; y: number; bold?: boolean }> = [
    { text: 'MALINI B.', size: 22, y: 745, bold: true },
    { text: 'BCA Graduate | Full Stack Developer | AI & ML Enthusiast', size: 11, y: 724 },
    { text: 'Email: malinib2165@gmail.com  |  GitHub: github.com/Malinib2165', size: 9.5, y: 705 },
    { text: 'LinkedIn: linkedin.com/in/malini-b-12b0212bb', size: 9.5, y: 691 },
    { text: '--------------------------------------------------------------------------', size: 10, y: 672 },
    { text: 'PLACEHOLDER RESUME PDF', size: 12, y: 650, bold: true },
    {
      text: 'This document is an official placeholder PDF until Malini B. uploads',
      size: 10,
      y: 633,
    },
    {
      text: 'her finalized resume file. No fabricated work history has been added.',
      size: 10,
      y: 619,
    },
    { text: '--------------------------------------------------------------------------', size: 10, y: 600 },
    { text: 'PROFILE SUMMARY', size: 12, y: 576, bold: true },
    { text: 'Recent Bachelor of Computer Applications (BCA) graduate with a strong', size: 10, y: 558 },
    { text: 'foundation in full-stack development (MERN stack), Python, and Machine', size: 10, y: 544 },
    { text: 'Learning concepts. Completed coursework and projects in responsive web', size: 10, y: 530 },
    { text: 'application development, REST API integration, LeetCode problem solving,', size: 10, y: 516 },
    { text: 'and AI/ML features such as emotion recognition and image processing.', size: 10, y: 502 },
    { text: 'EDUCATION', size: 12, y: 472, bold: true },
    { text: 'Bachelor of Computer Applications (BCA) - Srinivas University', size: 10.5, y: 454, bold: true },
    { text: '2023 - 2026  |  CGPA: 7.54', size: 10, y: 440 },
    { text: 'AI and Machine Learning - Vishlesan i-Hub, IIT Patna at Masai School', size: 10.5, y: 418, bold: true },
    { text: 'Present', size: 10, y: 404 },
    { text: 'SELECTED PORTFOLIO PROJECTS', size: 12, y: 374, bold: true },
    { text: '1. Student Attendance Management System   10. Air Doodle', size: 9.5, y: 356 },
    { text: '2. Civic Complaint Sorter                 11. Personal Expense Tracker', size: 9.5, y: 342 },
    { text: '3. GenArt                                 12. Birthday Greeting Application', size: 9.5, y: 328 },
    { text: '4. Felix - Mood-Based Game Recommendation 13. Online Product Store', size: 9.5, y: 314 },
    { text: '5. Firewall - Unauthorized Access         14. Product Analyser', size: 9.5, y: 300 },
    { text: '6. CertiShield - Certificate Verification 15. AI-Powered Intrusion Detection', size: 9.5, y: 286 },
    { text: '7. Tiny Link                              16. AI Image Detector', size: 9.5, y: 272 },
    { text: '8. Sleep Quality Predictor                17. Age and Gender Detector', size: 9.5, y: 258 },
    { text: '9. Color Detection                        18. Flowzy', size: 9.5, y: 244 },
  ];

  const streamCommands = lines
    .map((line) => {
      const fontRef = line.bold ? '/F2' : '/F1';
      return `BT ${fontRef} ${line.size} Tf 54 ${line.y} Td (${escapePdfText(line.text)}) Tj ET`;
    })
    .join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${Buffer.byteLength(streamCommands, 'utf8')} >>\nstream\n${streamCommands}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }

  const xrefStart = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  return Buffer.from(pdf, 'utf8');
}

const cachedResumePdf = buildPlaceholderResumePdf();

function isValidEmail(email: string): boolean {
  if (email.length > 254 || /[\r\n]/.test(email)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function sendPortfolioEmail(params: {
  name: string;
  email: string;
  message: string;
}): Promise<{ delivered: boolean; mode: 'smtp' | 'resend' | 'queued' }> {
  const { name, email, message } = params;
  const subject = `Portfolio Contact from ${name}`;
  const textBody = [
    `New portfolio inquiry for Malini B.`,
    ``,
    `From: ${name} <${email}>`,
    `Sent: ${new Date().toISOString()}`,
    ``,
    `Message:`,
    message,
  ].join('\n');

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.SMTP_FROM || 'Portfolio Contact <onboarding@resend.dev>',
        to: [RECIPIENT_EMAIL],
        reply_to: email,
        subject,
        text: textBody,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Email provider error: ${response.status} ${errorText}`);
    }

    return { delivered: true, mode: 'resend' };
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpHost && smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || smtpUser,
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject,
      text: textBody,
    });

    return { delivered: true, mode: 'smtp' };
  }

  return { delivered: false, mode: 'queued' };
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/captcha', (_req: Request, res: Response) => {
    pruneMaps();
    const a = crypto.randomInt(4, 24);
    const b = crypto.randomInt(2, 15);
    const useSubtraction = crypto.randomInt(0, 2) === 1 && a > b;
    const question = useSubtraction ? `${a} - ${b} = ?` : `${a} + ${b} = ?`;
    const answer = useSubtraction ? String(a - b) : String(a + b);
    const nonce = crypto.randomBytes(12).toString('hex');
    const exp = Date.now() + 10 * 60 * 1000;

    const token = signToken({
      answerHash: hashAnswer(answer, nonce),
      nonce,
      exp,
    });

    res.json({ question, token });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    pruneMaps();

    const clientIp = req.ip || 'unknown';
    const current = rateLimiter.get(clientIp);
    const now = Date.now();
    if (current && current.resetAt > now) {
      if (current.count >= 5) {
        res.status(429).json({
          ok: false,
          error: 'Too many messages submitted recently. Please wait a few minutes before trying again.',
        });
        return;
      }
      current.count += 1;
    } else {
      rateLimiter.set(clientIp, { count: 1, resetAt: now + 15 * 60 * 1000 });
    }

    const body = req.body as Record<string, unknown>;
    const website = typeof body.website === 'string' ? body.website.trim() : '';
    if (website.length > 0) {
      res.status(400).json({ ok: false, error: 'Spam protection triggered.' });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const captchaToken = typeof body.captchaToken === 'string' ? body.captchaToken.trim() : '';
    const captchaAnswer = typeof body.captchaAnswer === 'string' ? body.captchaAnswer.trim() : '';

    if (name.length < 2 || name.length > 100 || /[\r\n]/.test(name)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid name (2–100 characters).' });
      return;
    }

    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    if (message.length < 10 || message.length > 2500) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a message between 10 and 2500 characters.',
      });
      return;
    }

    if (!captchaToken || !captchaAnswer) {
      res.status(400).json({ ok: false, error: 'Please complete the CAPTCHA verification.' });
      return;
    }

    const captchaCheck = verifyToken(captchaToken, captchaAnswer);
    if (!captchaCheck.valid) {
      res.status(400).json({ ok: false, error: captchaCheck.reason || 'Invalid CAPTCHA.' });
      return;
    }

    try {
      const result = await sendPortfolioEmail({ name, email, message });
      if (result.delivered) {
        res.json({
          ok: true,
          delivered: true,
          message: `Your message has been sent to ${RECIPIENT_EMAIL}.`,
        });
      } else {
        console.info(
          `[Contact Inquiry Recorded] From: ${name} <${email}> | Target: ${RECIPIENT_EMAIL} | Length: ${message.length} chars`
        );
        res.json({
          ok: true,
          delivered: false,
          message: `Your inquiry passed server verification and was recorded. To enable live inbox forwarding to ${RECIPIENT_EMAIL}, configure SMTP or Resend credentials in your server environment.`,
        });
      }
    } catch (error) {
      console.error('Contact form delivery failed:', error);
      res.status(502).json({
        ok: false,
        error: 'Unable to dispatch email right now. Please try again or reach out directly via email.',
      });
    }
  });

  app.get('/api/resume.pdf', (req: Request, res: Response) => {
    const isDownload = req.query.download === '1';
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      isDownload
        ? 'attachment; filename="Malini_B_Resume_Placeholder.pdf"'
        : 'inline; filename="Malini_B_Resume_Placeholder.pdf"'
    );
    res.setHeader('Cache-Control', 'no-store');
    res.send(cachedResumePdf);
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
