import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { applySeo } from '@/lib/seo';

export default function NotFoundPage() {
  applySeo({
    title: 'Page Not Found | CTC Restoration',
    description:
      'The page you were looking for could not be found. Call CTC Restoration at (602) 579-6119 for water damage restoration in Phoenix, Arizona.',
    path: '/404',
  });

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:py-32">
      <p className="font-display text-6xl font-bold text-pro sm:text-7xl">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-navy sm:text-3xl">
        This page doesn't exist
      </h1>
      <p className="mt-3 leading-relaxed text-slate-600">
        The page you're looking for may have moved or no longer exists. You can head back to our
        homepage, browse our services, or call our team directly.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-xl bg-pro px-7 py-3 font-semibold text-white transition-colors hover:bg-pro-dark"
        >
          Back to Homepage
        </Link>
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-7 py-3 font-semibold text-navy transition-colors hover:bg-mist"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          Call {BUSINESS.phoneDisplay}
        </a>
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        <Link to="/services" className="font-medium text-pro hover:underline">
          Services
        </Link>
        <Link to="/service-areas" className="font-medium text-pro hover:underline">
          Service Areas
        </Link>
        <Link to="/about" className="font-medium text-pro hover:underline">
          About Us
        </Link>
        <Link to="/contact" className="font-medium text-pro hover:underline">
          Contact
        </Link>
      </div>
    </div>
  );
}
