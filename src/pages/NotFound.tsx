import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';

export default function NotFound() {
  useSeo({
    title: 'Page Not Found — TEAMLO AI',
    description:
      'The page you are looking for could not be found. Return to the TEAMLO AI homepage.',
  });

  return (
    <div className="container-site flex flex-col items-center py-24 text-center sm:py-32">
      <p className="accent-gradient-text text-7xl font-bold sm:text-8xl">404</p>
      <h1 className="mt-4 text-2xl font-bold sm:text-3xl">Page not found</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
        The page you are looking for doesn't exist or may have moved.
      </p>
      <Link to="/" className="btn-primary mt-8">
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}
