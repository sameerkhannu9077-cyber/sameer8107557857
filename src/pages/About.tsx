import { Link } from 'react-router-dom';
import { Target, Eye, HeartHandshake, Compass, Bot, Workflow, ArrowRight } from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';
import { useReveal } from '@/hooks/useReveal';

const PILLARS = [
  {
    icon: Compass,
    title: 'Purposeful',
    description:
      'Every solution starts with a real problem worth solving, not technology looking for a use case.',
  },
  {
    icon: Bot,
    title: 'Agent-first',
    description:
      'We specialize in AI agents — systems that can reason, act and collaborate with the people who use them.',
  },
  {
    icon: Workflow,
    title: 'Automation-minded',
    description:
      'We look for the repetitive, rule-bound work in any process and design automation around it.',
  },
  {
    icon: HeartHandshake,
    title: 'Human-centered',
    description:
      'AI works best alongside people. We design for oversight, clarity and trust from day one.',
  },
];

export default function About() {
  const rootRef = useReveal();
  useSeo({
    title: 'About Us — TEAMLO AI',
    description:
      'Learn about TEAMLO AI, our mission and our approach to building intelligent AI agents and automation solutions for modern organizations.',
    path: '/about',
  });

  return (
    <div ref={rootRef}>
      <section className="container-site py-16 text-center sm:py-24">
        <span className="reveal inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
          <Target className="h-3.5 w-3.5" />
          About Us
        </span>
        <h1 className="reveal mt-6 text-4xl font-bold leading-tight sm:text-5xl">
          Building intelligent systems that work{' '}
          <span className="accent-gradient-text">with people</span>
        </h1>
        <p className="reveal mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          TEAMLO AI is an AI technology company focused on one thing: building intelligent
          AI agents and automation solutions that organizations can depend on.
        </p>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="reveal">
            <h2 className="text-3xl font-bold sm:text-4xl">Why we exist</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Teams everywhere spend countless hours on work that follows the same shape
                every time: answering the same questions, moving data between systems,
                following up on the same processes. That work matters — but it does not
                need to be done manually.
              </p>
              <p>
                TEAMLO AI was founded on a simple idea: modern AI is finally capable of
                taking that work on. Our role is to turn that capability into agents and
                automations that are reliable, understandable and genuinely useful.
              </p>
              <p>
                We keep our focus narrow and our standards high. Rather than chasing every
                trend, we build solutions we would want to use ourselves — and we hold
                them to the standard of real, everyday work.
              </p>
            </div>
          </div>
          <div className="reveal grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <Eye className="h-6 w-6 text-blue-600" />
              <h3 className="mt-3 font-semibold">Our vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                A world where intelligent agents handle the repetitive, so people can focus
                on the meaningful.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <Target className="h-6 w-6 text-violet-600" />
              <h3 className="mt-3 font-semibold">Our mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                To build intelligent AI agents and automation solutions that are practical,
                dependable and accessible to every organization.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:col-span-2">
              <HeartHandshake className="h-6 w-6 text-blue-600" />
              <h3 className="mt-3 font-semibold">Our promise</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We say what our solutions do and what they do not. No inflated claims —
                just careful engineering, honest communication and measurable results.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-site py-16 sm:py-20">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">How we approach our work</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Four principles guide every project we take on.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="reveal rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-12 text-center">
          <Link to="/products" className="btn-primary">
            See What We Build
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
