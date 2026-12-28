import { Mail, Clock, MessageSquareText, ShieldCheck, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { useSeo } from '@/hooks/useSeo';
import { useReveal } from '@/hooks/useReveal';
import { SUPPORT_EMAIL } from '@/lib/site';

export default function Contact() {
  const rootRef = useReveal();
  const [copied, setCopied] = useState(false);
  useSeo({
    title: 'Contact Us — TEAMLO AI',
    description:
      'Get in touch with the TEAMLO AI team. For support or general questions, email khnsameer8107@gmail.com and we will get back to you.',
    path: '/contact',
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable; the mailto link still works.
    }
  };

  return (
    <div ref={rootRef}>
      <section className="container-site py-16 text-center sm:py-24">
        <span className="reveal inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
          <MessageSquareText className="h-3.5 w-3.5" />
          Contact Us
        </span>
        <h1 className="reveal mt-6 text-4xl font-bold leading-tight sm:text-5xl">
          Let's <span className="accent-gradient-text">talk</span>
        </h1>
        <p className="reveal mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Have a question about our work, a project in mind, or need support? Email us —
          we read every message and respond as quickly as we can.
        </p>
      </section>

      <section className="container-site pb-20">
        <div className="reveal mx-auto max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
          <div className="accent-gradient px-8 py-8 text-center sm:px-12">
            <h2 className="text-xl font-bold text-white sm:text-2xl">Email our team</h2>
            <p className="mt-2 text-sm leading-relaxed text-blue-50">
              The fastest way to reach TEAMLO AI. Suitable for general inquiries, product
              questions and support requests.
            </p>
          </div>
          <div className="px-8 py-10 sm:px-12">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
                  'TEAMLO AI — Inquiry'
                )}`}
                className="btn-primary w-full sm:w-auto"
              >
                <Mail className="h-4 w-4" />
                Email {SUPPORT_EMAIL}
              </a>
              <button type="button" onClick={copyEmail} className="btn-secondary w-full sm:w-auto">
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-green-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy address
                  </>
                )}
              </button>
            </div>
            <p className="mt-6 text-center text-sm text-slate-500">
              Or write to us directly at{' '}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-medium text-blue-700 hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>
            </p>
          </div>
        </div>

        <div className="reveal mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-card">
            <Clock className="mx-auto h-6 w-6 text-blue-600" />
            <h3 className="mt-3 text-sm font-semibold">Response time</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              We aim to reply within a few business days.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-card">
            <ShieldCheck className="mx-auto h-6 w-6 text-violet-600" />
            <h3 className="mt-3 text-sm font-semibold">Privacy respected</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Your message is used only to respond to you. See our{' '}
              <a href="/privacy" className="font-medium text-blue-700 hover:underline">
                Privacy Policy
              </a>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-card">
            <MessageSquareText className="mx-auto h-6 w-6 text-blue-600" />
            <h3 className="mt-3 text-sm font-semibold">What to include</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              A short description of your question or goal helps us help you faster.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
