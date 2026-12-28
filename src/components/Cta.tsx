import { Link } from 'react-router-dom';
import { ChevronRight, Phone } from 'lucide-react';
import { BUSINESS } from '@/data/business';

interface CallNowCtaProps {
  heading: string;
  body?: string;
  className?: string;
}

export function CallNowCta({ heading, body, className = '' }: CallNowCtaProps) {
  return (
    <section
      className={`rounded-2xl bg-navy px-6 py-12 text-center sm:px-12 ${className}`}
      aria-label="Call to action"
    >
      <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{heading}</h2>
      {body && <p className="mx-auto mt-3 max-w-2xl text-slate-300">{body}</p>}
      <a
        href={BUSINESS.phoneHref}
        className="mt-7 inline-flex items-center gap-2.5 rounded-xl bg-pro px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:bg-pro-light hover:shadow-xl"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        Call {BUSINESS.phoneDisplay}
      </a>
    </section>
  );
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumb: { label: string; to?: string }[];
}

export function PageHero({ eyebrow, title, description, breadcrumb }: PageHeroProps) {
  return (
    <section className="border-b border-slate-200 bg-mist">
      <div className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            {breadcrumb.map((item, i) => (
              <li key={item.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
                {item.to ? (
                  <Link to={item.to} className="transition-colors hover:text-pro">
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-medium text-charcoal">
                    {item.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && (
          <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-pro">{eyebrow}</p>
        )}
        <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && <p className="mt-4 max-w-2xl text-lg text-slate-600">{description}</p>}
      </div>
    </section>
  );
}
