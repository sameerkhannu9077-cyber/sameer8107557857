import { Link } from 'react-router-dom';
import {
  Bot,
  Workflow,
  MessageSquareText,
  Database,
  FileText,
  Layers,
  GraduationCap,
  ArrowRight,
  Mail,
  Check,
} from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';
import { useReveal } from '@/hooks/useReveal';
import { SUPPORT_EMAIL } from '@/lib/site';

const OFFERINGS = [
  {
    icon: Bot,
    name: 'Intelligent AI Agents',
    description:
      'Custom AI agents that understand context, follow instructions and complete multi-step tasks — from research and triage to data entry and reporting.',
    points: [
      'Task-oriented agents built around your workflows',
      'Human oversight and approval steps where they matter',
      'Continuous improvement based on real usage',
    ],
  },
  {
    icon: Workflow,
    name: 'Automation Solutions',
    description:
      'End-to-end automation of repetitive processes, connecting the tools you already use so information moves without manual effort.',
    points: [
      'Workflow analysis and automation design',
      'Integrations across your existing systems',
      'Monitoring, logging and failure handling',
    ],
  },
  {
    icon: MessageSquareText,
    name: 'Conversational AI',
    description:
      'Conversational experiences for customer support, internal help desks and knowledge access — grounded in your own content.',
    points: [
      'Answers grounded in your documentation',
      'Clear handover to people when needed',
      'Consistent tone across channels',
    ],
  },
  {
    icon: Database,
    name: 'AI-Powered Insights',
    description:
      'Turn unstructured text, documents and records into structured, searchable, actionable information.',
    points: [
      'Document understanding and classification',
      'Summarization and reporting pipelines',
      'Dashboards that surface what matters',
    ],
  },
  {
    icon: Layers,
    name: 'Custom AI Development',
    description:
      'Bespoke AI products and features built to your requirements, from first prototype to production deployment.',
    points: [
      'Solution design and technical architecture',
      'Iterative development with working software early',
      'Deployment, documentation and handover',
    ],
  },
  {
    icon: GraduationCap,
    name: 'AI Advisory & Enablement',
    description:
      'Practical guidance on where AI fits in your organization — and the skills to use it well.',
    points: [
      'Opportunity assessment and prioritization',
      'Tooling and process recommendations',
      'Team training and best practices',
    ],
  },
];

const ENGAGEMENT = [
  {
    icon: FileText,
    title: 'Discover',
    description:
      'We start by understanding your goals, your current workflows and where AI can make a real difference.',
  },
  {
    icon: Layers,
    title: 'Design & build',
    description:
      'We design the solution, then build it iteratively so you see working results early and often.',
  },
  {
    icon: Workflow,
    title: 'Deploy & automate',
    description:
      'We deploy into your environment, connect your systems and hand over clear documentation.',
  },
  {
    icon: Bot,
    title: 'Support & improve',
    description:
      'We stay involved — monitoring performance and refining the solution as your needs evolve.',
  },
];

export default function Products() {
  const rootRef = useReveal();
  useSeo({
    title: 'Products & Services — TEAMLO AI',
    description:
      'Explore TEAMLO AI products and services: intelligent AI agents, process automation, conversational AI, AI-powered insights, custom AI development and advisory.',
    path: '/products',
  });

  return (
    <div ref={rootRef}>
      <section className="container-site py-16 text-center sm:py-24">
        <span className="reveal inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
          <Layers className="h-3.5 w-3.5" />
          Products &amp; Services
        </span>
        <h1 className="reveal mt-6 text-4xl font-bold leading-tight sm:text-5xl">
          AI solutions that <span className="accent-gradient-text">do the work</span>
        </h1>
        <p className="reveal mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          From intelligent agents to end-to-end automation, every TEAMLO AI offering is
          designed around the same goal: reliable systems that take real work off your
          team's plate.
        </p>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-site grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {OFFERINGS.map(({ icon: Icon, name, description, points }) => (
            <div
              key={name}
              className="reveal flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-sm">
                <Icon className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-lg font-semibold">{name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-600" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="container-site py-16 sm:py-20">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">How we work with you</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            A simple, transparent process from first conversation to a running solution.
          </p>
        </div>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ENGAGEMENT.map(({ icon: Icon, title, description }, index) => (
            <li
              key={title}
              className="reveal relative rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
            >
              <span className="absolute right-5 top-5 text-4xl font-bold text-slate-100">
                {index + 1}
              </span>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-site pb-20">
        <div className="reveal rounded-3xl border border-slate-200 bg-slate-50 px-8 py-12 text-center sm:px-14">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Not sure which solution fits?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Write to us and describe your situation. We will point you toward the right
            approach — even if that means starting smaller than you expected.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary">
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="btn-secondary">
              <Mail className="h-4 w-4" />
              {SUPPORT_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
