import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { Logo } from './Navbar';

const SUPPORT_EMAIL = 'khnsameer8107@gmail.com';

export const SUPPORT_EMAIL_LINK = (
  <a
    href={`mailto:${SUPPORT_EMAIL}`}
    className="font-medium text-blue-700 hover:text-blue-800 hover:underline"
  >
    {SUPPORT_EMAIL}
  </a>
);

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container-site py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="[&_span.text-lg]:text-slate-900">
              <Logo />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              TEAMLO AI builds intelligent AI agents and automation solutions that help
              businesses work smarter, faster and more reliably.
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-slate-700 transition-colors hover:text-blue-700"
            >
              <Mail className="h-4 w-4 text-blue-600" />
              {SUPPORT_EMAIL}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Company</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link className="text-slate-600 transition-colors hover:text-blue-700" to="/">Home</Link></li>
                <li><Link className="text-slate-600 transition-colors hover:text-blue-700" to="/about">About Us</Link></li>
                <li><Link className="text-slate-600 transition-colors hover:text-blue-700" to="/contact">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Offerings</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link className="text-slate-600 transition-colors hover:text-blue-700" to="/products">AI Agents</Link></li>
                <li><Link className="text-slate-600 transition-colors hover:text-blue-700" to="/products">Automation Solutions</Link></li>
                <li><Link className="text-slate-600 transition-colors hover:text-blue-700" to="/products">Consulting</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Legal</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link className="text-slate-600 transition-colors hover:text-blue-700" to="/privacy">Privacy Policy</Link></li>
                <li><Link className="text-slate-600 transition-colors hover:text-blue-700" to="/terms">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} TEAMLO AI. All rights reserved.</p>
          <p>
            <Link to="/privacy" className="hover:text-blue-700">Privacy Policy</Link>
            <span className="mx-2">&middot;</span>
            <Link to="/terms" className="hover:text-blue-700">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
