import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Workflow,
  MessageSquareText,
  Database,
  ShieldCheck,
  Gauge,
  Sparkles,
  Cpu,
  LineChart,
} from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';
import { useReveal } from '@/hooks/useReveal';

const CAPABILITIES = [
  {
    icon: Bot,
    title: 'Intelligent AI Agents',
    description:
      'Purpose-built agents that understand context, make decisions and complete tasks on behalf of your team.',
  },
  {
    icon: Workflow,
    title: 'Process Automation',
    description:
      'End-to-end automation of repetitive workflows so your people can focus on high-value work.',
  },
  {
    icon: MessageSquareText,
    title: 'Conversational AI',
    description:
      'Natural, reliable conversations for support, sales and internal knowledge across your channels.',
  },
  {
    icon: Database,
    title: 'Data-Driven Insights',
    description:
      'Turn scattered information into clear, actionable intelligence your organization can act on.',
  },
];

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Trustworthy by design',
    description:
      'We build with privacy, transparency and responsible AI practices at the core of every solution.',
  },
  {
    icon: Gauge,
    title: 'Built for real work',
    description:
      'Our solutions are measured by the time they save and the quality of the outcomes they deliver.',
  },
  {
    icon: Sparkles,
    title: 'Practical innovation',
    description:
      'We focus on applied AI that solves real problems — not hype, not experiments that go nowhere.',
  },
];

export default function Home() {
  const rootRef = useReveal();
  useSeo({
    title: 'TEAMLO AI — Intelligent AI Agents & Automation Solutions',
    description:
      'TEAMLO AI builds intelligent AI agents and automation solutions that help businesses work smarter. Learn about our mission, offerings and how to reach our team.',
    path: '/',
  });

  return (
    <div ref={rootRef}>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,235,0.08),rgba(124,58,237,0.06)_60%,transparent_100%)]"
        />
        <div className="container-site relative flex flex-col items-center py-20 text-center sm:py-28">
          <span className="reveal inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
            <Cpu className="h-3.5 w-3.5" />
            Artificial Intelligence &amp; Technology
          </span>
          <h1 className="reveal mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl sm:leading-tight">
            Intelligent AI agents and automation,{' '}
            <span className="accent-gradient-text">built for real work</span>
          </h1>
          <p className="reveal mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            TEAMLO AI designs and builds AI agents and automation solutions that help
            organizations streamline operations, respond faster and make better decisions.
          </p>
          <div className="reveal mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/products" className="btn-primary">
              Explore Our Solutions
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/about" className="btn-secondary">
              Learn About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="container-site py-16 sm:py-20">
        <div className="reveal mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Our mission</h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            At TEAMLO AI, our mission is to build intelligent AI agents and automation
            solutions that are practical, dependable and accessible. We believe AI should
            do more than demonstrate what is possible — it should quietly and reliably
            take work off people's plates, every day.
          </p>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-site">
          <div className="reveal mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">What we build</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Our focus areas span the full journey from first conversation to fully
              automated operations.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {CAPABILITIES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="reveal group rounded-2xl border border-slate-200 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
            ))}
          </div>
          <div className="reveal mt-10 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800"
            >
              See all products and services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container-site py-16 sm:py-20">
        <div className="grid gap-10 md:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="reveal">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-site pb-20">
        <div className="reveal accent-gradient relative overflow-hidden rounded-3xl px-8 py-14 text-center shadow-card sm:px-14">
          <LineChart
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 text-white/10"
          />
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to put AI to work?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-blue-50 sm:text-base">
            Tell us about your goals and we will help you find the right starting point
            for AI agents and automation in your organization.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow-md"
          >
            Contact Us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
