import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { type FormEvent, useCallback, useEffect, useState } from 'react';

interface CaptchaState {
  question: string;
  token: string;
  localExpected?: string;
}

function createLocalCaptcha(): CaptchaState {
  const a = Math.floor(Math.random() * 15) + 5;
  const b = Math.floor(Math.random() * 9) + 2;
  return {
    question: `${a} + ${b} = ?`,
    token: 'static-fallback',
    localExpected: String(a + b),
  };
}

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot spam trap

  const [captcha, setCaptcha] = useState<CaptchaState | null>(null);
  const [captchaLoading, setCaptchaLoading] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadCaptcha = useCallback(async () => {
    setCaptchaLoading(true);
    try {
      const response = await fetch('/api/captcha');
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('application/json')) {
        throw new Error('Backend CAPTCHA unavailable');
      }
      const data = (await response.json()) as CaptchaState;
      setCaptcha(data);
      setCaptchaAnswer('');
    } catch {
      setCaptcha(createLocalCaptcha());
      setCaptchaAnswer('');
    } finally {
      setCaptchaLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCaptcha();
  }, [loadCaptcha]);

  const validateClientInputs = (): string | null => {
    if (name.trim().length < 2) {
      return 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      return 'Please enter a message of at least 10 characters.';
    }
    if (!captcha?.token || !captchaAnswer.trim()) {
      return 'Please answer the CAPTCHA verification question.';
    }
    return null;
  };

  const triggerMailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio Contact from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    const mailtoLink = document.createElement('a');
    mailtoLink.href = `mailto:malinib2165@gmail.com?subject=${subject}&body=${body}`;
    mailtoLink.click();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);

    if (website.trim().length > 0) {
      return;
    }

    const validationError = validateClientInputs();
    if (validationError) {
      setStatus({ type: 'error', text: validationError });
      return;
    }

    if (captcha?.localExpected !== undefined) {
      if (captchaAnswer.trim() !== captcha.localExpected) {
        setStatus({ type: 'error', text: 'Incorrect CAPTCHA answer. Please try again.' });
        void loadCaptcha();
        return;
      }
      triggerMailtoFallback();
      setStatus({
        type: 'success',
        text: 'Opened your email app with a pre-filled message addressed to malinib2165@gmail.com.',
      });
      setName('');
      setEmail('');
      setMessage('');
      setCaptchaAnswer('');
      void loadCaptcha();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          captchaToken: captcha?.token ?? '',
          captchaAnswer: captchaAnswer.trim(),
          website,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        triggerMailtoFallback();
        setStatus({
          type: 'success',
          text: 'Opened your email app with a pre-filled message addressed to malinib2165@gmail.com.',
        });
        return;
      }

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setStatus({
          type: 'error',
          text: payload.error || 'Could not send your message. Please verify your inputs.',
        });
        void loadCaptcha();
        return;
      }

      setStatus({
        type: 'success',
        text: payload.message || 'Thank you! Your message has been sent.',
      });
      setName('');
      setEmail('');
      setMessage('');
      setCaptchaAnswer('');
      void loadCaptcha();
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error while submitting your message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-zinc-200/80 bg-white py-20 sm:py-24 dark:border-white/10 dark:bg-[#181818]"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-wider text-[#E50914]">
            Get in Touch
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl text-balance dark:text-white"
          >
            Contact
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Open to Full Stack Developer and AI &amp; ML engineering opportunities. Send a message
            using the verified form below.
          </p>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 sm:p-8 dark:border-white/10 dark:bg-[#1F1F1F]"
          >
            {/* Hidden honeypot field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-2 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914]/25 dark:border-white/15 dark:bg-[#141414] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-[#E50914]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914]/25 dark:border-white/15 dark:bg-[#141414] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-[#E50914]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about a role, project collaboration, or inquiry..."
                className="mt-2 block w-full resize-y rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914]/25 dark:border-white/15 dark:bg-[#141414] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-[#E50914]"
              />
            </div>

            {/* Server-verified CAPTCHA challenge */}
            <div className="mt-5 rounded-xl border border-zinc-200 bg-white p-4 dark:border-white/10 dark:bg-[#141414]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="contact-captcha"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  <ShieldCheck className="h-4 w-4 text-[#E50914]" aria-hidden="true" />
                  <span>CAPTCHA Verification</span>
                </label>
                <button
                  type="button"
                  onClick={() => void loadCaptcha()}
                  disabled={captchaLoading}
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 hover:text-zinc-900 disabled:opacity-50 dark:text-zinc-400 dark:hover:text-white"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${captchaLoading ? 'animate-spin' : ''}`} />
                  <span>New Challenge</span>
                </button>
              </div>

              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex min-h-[42px] min-w-[140px] items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 px-4 font-mono text-sm font-semibold tabular-nums text-zinc-900 dark:border-white/10 dark:bg-[#1F1F1F] dark:text-white">
                  {captcha ? captcha.question : 'Loading...'}
                </div>
                <input
                  id="contact-captcha"
                  name="captchaAnswer"
                  type="text"
                  inputMode="numeric"
                  required
                  value={captchaAnswer}
                  onChange={(e) => setCaptchaAnswer(e.target.value)}
                  placeholder="Enter answer"
                  className="block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums text-zinc-900 placeholder:font-sans placeholder:text-zinc-400 focus:border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914]/25 dark:border-white/15 dark:bg-[#1F1F1F] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-[#E50914]"
                />
              </div>
            </div>

            {status && (
              <div
                role={status.type === 'error' ? 'alert' : 'status'}
                className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                  status.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200'
                    : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-200'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <p>{status.text}</p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Delivered securely to malinib2165@gmail.com
              </p>

              <button
                type="submit"
                disabled={submitting || !captcha}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#E50914] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#F40612] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
