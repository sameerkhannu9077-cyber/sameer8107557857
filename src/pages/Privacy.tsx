import type { ReactNode } from 'react';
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

export default function Privacy() {
  const rootRef = useReveal();
  useSeo({
    title: 'Privacy Policy — TEAMLO AI',
    description:
      'TEAMLO AI Privacy Policy: what information we collect, how we use it, how we protect it, and how you can contact us about your data.',
    path: '/privacy',
  });

  return (
    <div ref={rootRef} className="bg-slate-50 py-14 sm:py-20">
      <div className="container-site">
        <article className="reveal mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-card sm:p-12">
          <h1 className="text-3xl font-bold sm:text-4xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-slate-500">
            Last updated: December 28, 2026
          </p>
          <p className="mt-5 text-sm leading-relaxed text-slate-600">
            TEAMLO AI ("TEAMLO AI", "we", "us") respects your privacy. This Privacy
            Policy explains what information we collect through this website and our
            services, how we use it, and the choices you have. If you have any questions,
            contact us at{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="font-medium text-blue-700 hover:underline"
            >
              {SUPPORT_EMAIL}
            </a>
            .
          </p>

          <div className="mt-10 space-y-9">
            <Section title="1. Information we collect">
              <p>
                <strong>Information you provide.</strong> When you contact us by email, we
                receive the information you choose to send, such as your name, email
                address and the contents of your message. We use it only to respond to
                your inquiry and to provide support.
              </p>
              <p>
                <strong>Usage information.</strong> Like most websites, our hosting may
                process standard technical information (such as IP address, browser type
                and pages visited) for security and to keep the site working properly.
              </p>
              <p>
                <strong>Google user data.</strong> If you connect any TEAMLO AI service to
                your Google account, see section 6 below for how that data is handled.
              </p>
            </Section>

            <Section title="2. How we use information">
              <p>We use the information we collect to:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Respond to your messages and provide support;</li>
                <li>Operate, maintain and improve our website and services;</li>
                <li>Communicate with you about inquiries you have made;</li>
                <li>Protect the security and integrity of our services.</li>
              </ul>
              <p>We do not sell your personal information to anyone, for any reason.</p>
            </Section>

            <Section title="3. Legal bases (where applicable)">
              <p>
                Where data protection law requires a legal basis for processing, we rely
                on: your consent (when you contact us or connect a service), our legitimate
                interest in operating and securing our website, and compliance with legal
                obligations.
              </p>
            </Section>

            <Section title="4. Cookies and analytics">
              <p>
                This website does not use advertising cookies. If we add analytics or
                similar tools in the future, this policy will be updated to describe them
                before they go live.
              </p>
            </Section>

            <Section title="5. Data sharing">
              <p>
                We do not sell or rent personal information. We share information only
                with service providers that help us operate our website and services
                (such as hosting and email providers), under obligations to process it
                only on our instructions, and when required by law.
              </p>
            </Section>

            <Section title="6. Google user data">
              <p>
                Some TEAMLO AI services may offer integration with Google services (for
                example, signing in with Google or accessing Google Workspace data) as
                part of a solution we build for you. If and when such an integration is
                active, the following applies:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Access.</strong> We access only the Google user data strictly
                  necessary to provide the feature you asked for, with your consent.
                </li>
                <li>
                  <strong>Use.</strong> Google user data is used solely to provide and
                  maintain the requested feature. We do not use it for advertising, for
                  training generalized AI or machine learning models, or for any purpose
                  unrelated to the feature.
                </li>
                <li>
                  <strong>Storage and transfer.</strong> Google user data is stored
                  securely, is not sold or shared with third parties except as needed to
                  provide the feature or as required by law, and is never transferred to
                  advertisers or data brokers.
                </li>
                <li>
                  <strong>Retention and deletion.</strong> We keep Google user data only
                  as long as needed to provide the feature. You may request deletion at
                  any time by emailing{' '}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="font-medium text-blue-700 hover:underline"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                  , or you can revoke TEAMLO AI's access at any time through your Google
                  account security settings.
                </li>
                <li>
                  <strong>Limited Use disclosure.</strong> TEAMLO AI's use and transfer to
                  any other app of information received from Google APIs will adhere to
                  the{' '}
                  <a
                    href="https://developers.google.com/terms/api-services-user-data-policy"
                    className="font-medium text-blue-700 hover:underline"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Google API Services User Data Policy
                  </a>
                  , including the Limited Use requirements.
                </li>
              </ul>
            </Section>

            <Section title="7. Data retention">
              <p>
                We keep personal information only as long as necessary for the purposes
                described in this policy — for example, we retain email correspondence as
                long as needed to handle your inquiry and for reasonable record-keeping —
                after which it is deleted or anonymized.
              </p>
            </Section>

            <Section title="8. Your rights and choices">
              <p>
                You may ask us to access, correct or delete the personal information we
                hold about you, or to stop processing it, by emailing{' '}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-medium text-blue-700 hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                . We will respond as required by applicable law. Where the law gives you
                additional rights (such as lodging a complaint with a supervisory
                authority), you may exercise them as well.
              </p>
            </Section>

            <Section title="9. Security">
              <p>
                We use reasonable technical and organizational measures designed to
                protect personal information, including encrypted connections (HTTPS) and
                access controls. No method of transmission or storage is completely
                secure, but we work hard to protect your data.
              </p>
            </Section>

            <Section title="10. Children's privacy">
              <p>
                Our website and services are not directed to children under 13 (or the
                equivalent minimum age in your jurisdiction), and we do not knowingly
                collect personal information from them. If you believe a child has sent us
                personal information, contact us and we will delete it.
              </p>
            </Section>

            <Section title="11. Changes to this policy">
              <p>
                We may update this Privacy Policy from time to time. When we do, we will
                revise the "Last updated" date above. Continued use of the website after
                changes take effect constitutes acceptance of the updated policy.
              </p>
            </Section>

            <Section title="12. Contact us">
              <p>
                Questions about this Privacy Policy or our data practices? Contact us at{' '}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-medium text-blue-700 hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </Section>
          </div>
        </article>
      </div>
    </div>
  );
}
