import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useSeo } from '@/hooks/useSeo';
import { useReveal } from '@/hooks/useReveal';
import { SUPPORT_EMAIL } from '@/lib/site';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="reveal">
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">{children}</div>
    </section>
  );
}

export default function Terms() {
  const rootRef = useReveal();
  useSeo({
    title: 'Terms of Service — TEAMLO AI',
    description:
      'TEAMLO AI Terms of Service: the terms governing use of the TEAMLO AI website and services, including acceptable use, disclaimers and limitations of liability.',
    path: '/terms',
  });

  return (
    <div ref={rootRef} className="bg-slate-50 py-14 sm:py-20">
      <div className="container-site">
        <article className="reveal mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-card sm:p-12">
          <h1 className="text-3xl font-bold sm:text-4xl">Terms of Service</h1>
          <p className="mt-3 text-sm text-slate-500">Last updated: December 28, 2026</p>
          <p className="mt-5 text-sm leading-relaxed text-slate-600">
            These Terms of Service ("Terms") govern your access to and use of the TEAMLO
            AI website and any related services provided by TEAMLO AI ("TEAMLO AI",
            "we", "us"). By using this website or our services, you agree to these Terms.
            If you do not agree, please do not use the website or services. Questions?
            Contact us at{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="font-medium text-blue-700 hover:underline"
            >
              {SUPPORT_EMAIL}
            </a>
            .
          </p>

          <div className="mt-10 space-y-9">
            <Section title="1. Use of the website">
              <p>
                You may use this website for lawful purposes only. You agree not to:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>interfere with or disrupt the website or its hosting infrastructure;</li>
                <li>attempt to gain unauthorized access to any system or data;</li>
                <li>
                  use the website to send unlawful, harmful, misleading or unsolicited
                  commercial communications;
                </li>
                <li>
                  scrape, copy or reuse website content in a way that violates these Terms
                  or applicable law.
                </li>
              </ul>
            </Section>

            <Section title="2. Services">
              <p>
                TEAMLO AI provides artificial intelligence agents, automation solutions and
                related services. The specific scope, deliverables and pricing for any
                engagement will be described in a separate written agreement between you
                and TEAMLO AI. These Terms apply to the website and any services not
                governed by a separate agreement; if a separate agreement conflicts with
                these Terms, that agreement controls for the services it covers.
              </p>
            </Section>

            <Section title="3. AI-generated output">
              <p>
                Where our services produce AI-generated output, that output is generated
                automatically and may contain errors or inaccuracies. You are responsible
                for reviewing output before relying on it, particularly for decisions with
                legal, financial, medical or safety implications. Our services are not a
                substitute for professional advice.
              </p>
            </Section>

            <Section title="4. Intellectual property">
              <p>
                The website, its content, and our products and services — including
                text, graphics, logos, software and design — are owned by TEAMLO AI or
                its licensors and are protected by intellectual property laws. You may not
                use our name, logo or content without our prior written permission, except
                as permitted by law. Content you provide to us remains yours; you grant us
                a limited license to use it as needed to provide the services you request.
              </p>
            </Section>

            <Section title="5. Third-party services">
              <p>
                Our website and services may link to or interoperate with third-party
                services (such as hosting providers, communication tools or AI model
                providers). Those services are governed by their own terms and privacy
                policies, and we are not responsible for their content or practices.
              </p>
            </Section>

            <Section title="6. Disclaimers">
              <p>
                The website and services are provided "as is" and "as available" without
                warranties of any kind, whether express or implied, including warranties
                of merchantability, fitness for a particular purpose and
                non-infringement. We do not warrant that the website will be uninterrupted,
                error-free or secure. To the fullest extent permitted by law, we disclaim
                all such warranties.
              </p>
            </Section>

            <Section title="7. Limitation of liability">
              <p>
                To the fullest extent permitted by law, TEAMLO AI and its team will not be
                liable for any indirect, incidental, special, consequential or punitive
                damages, or for any loss of profits, data or goodwill, arising from or
                related to your use of the website or services, even if advised of the
                possibility of such damages. Our total liability for all claims relating
                to the website or services will not exceed the amount you paid us, if
                anything, for the services giving rise to the claim in the twelve months
                before it arose.
              </p>
            </Section>

            <Section title="8. Indemnification">
              <p>
                You agree to indemnify and hold TEAMLO AI harmless from claims, damages
                and expenses (including reasonable legal fees) arising from your violation
                of these Terms or your use of the website or services in a manner that
                violates law or the rights of others.
              </p>
            </Section>

            <Section title="9. Termination">
              <p>
                We may suspend or terminate your access to the website or services at any
                time if you breach these Terms or if we are required to do so by law. Any
                provisions of these Terms that by their nature should survive termination
                (including intellectual property, disclaimers and limitations of
                liability) will survive.
              </p>
            </Section>

            <Section title="10. Changes to these Terms">
              <p>
                We may update these Terms from time to time. When we do, we will revise
                the "Last updated" date above. Your continued use of the website or
                services after changes take effect constitutes acceptance of the updated
                Terms.
              </p>
            </Section>

            <Section title="11. Governing law">
              <p>
                These Terms are governed by the laws applicable at TEAMLO AI's principal
                place of business, without regard to conflict-of-law rules. Any disputes
                will be resolved in the courts of that jurisdiction, except where
                applicable law gives you the right to bring proceedings elsewhere.
              </p>
            </Section>

            <Section title="12. Contact">
              <p>
                Questions about these Terms? Contact us at{' '}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-medium text-blue-700 hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                , or see our{' '}
                <Link to="/privacy" className="font-medium text-blue-700 hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </Section>
          </div>
        </article>
      </div>
    </div>
  );
}
