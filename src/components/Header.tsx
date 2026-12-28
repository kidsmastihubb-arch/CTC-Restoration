import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Droplet, Phone } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { SERVICES, CITIES, serviceCityPath } from '@/data/servicesAndCities';

const PRIMARY_CITY_SLUG = 'phoenix-az';

const servicesMenu = [
  { label: 'All Services', to: '/services' },
  ...SERVICES.map((s) => ({
    label: `${s.name} in Phoenix`,
    to: serviceCityPath(s.slug, PRIMARY_CITY_SLUG),
  })),
];

const areasMenu = [
  { label: 'All Service Areas', to: '/service-areas' },
  ...CITIES.map((c) => ({
    label: `Water Damage Restoration in ${c.name}`,
    to: serviceCityPath('water-damage-restoration', c.slug),
  })),
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors ${
    isActive ? 'text-aqua-dark' : 'text-charcoal hover:text-pro'
  }`;

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label={`${BUSINESS.name} home`}>
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-aqua">
        <Droplet className="h-5 w-5" strokeWidth={2.2} />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-lg font-bold tracking-tight text-navy">
          CTC Restoration
        </span>
        <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-500">
          Water Damage Restoration
        </span>
      </span>
    </Link>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setAreasOpen(false);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-content items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 text-sm font-medium text-charcoal transition-colors hover:text-pro"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((v) => !v)}
            >
              Services
              <ChevronDown className="h-4 w-4 transition-transform" aria-hidden="true" />
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full max-h-[70vh] w-80 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-card-hover">
                {servicesMenu.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block rounded-lg px-4 py-2.5 text-sm text-charcoal transition-colors hover:bg-mist hover:text-pro"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div
            className="relative"
            onMouseEnter={() => setAreasOpen(true)}
            onMouseLeave={() => setAreasOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 text-sm font-medium text-charcoal transition-colors hover:text-pro"
              aria-expanded={areasOpen}
              onClick={() => setAreasOpen((v) => !v)}
            >
              Service Areas
              <ChevronDown className="h-4 w-4 transition-transform" aria-hidden="true" />
            </button>
            {areasOpen && (
              <div className="absolute left-0 top-full max-h-[70vh] w-80 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-card-hover">
                {areasMenu.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block rounded-lg px-4 py-2.5 text-sm text-charcoal transition-colors hover:bg-mist hover:text-pro"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={BUSINESS.phoneHref}
            className="hidden items-center gap-2 rounded-lg bg-pro px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-pro-dark hover:shadow-md sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Now
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy transition-colors hover:bg-mist lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <XMarkIcon />
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav className="border-t border-slate-200 bg-white px-4 pb-6 pt-2 lg:hidden" aria-label="Mobile navigation">
          <MobileLink to="/" label="Home" />
          <MobileLink to="/about" label="About Us" />
          <MobileGroup label="Services">
            {servicesMenu.map((item) => (
              <MobileLink key={item.to} to={item.to} label={item.label} sub />
            ))}
          </MobileGroup>
          <MobileGroup label="Service Areas">
            {areasMenu.map((item) => (
              <MobileLink key={item.to} to={item.to} label={item.label} sub />
            ))}
          </MobileGroup>
          <MobileLink to="/contact" label="Contact" />
          <a
            href={BUSINESS.phoneHref}
            className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-pro px-5 py-3 text-base font-semibold text-white"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {BUSINESS.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}

function MobileLink({ to, label, sub = false }: { to: string; label: string; sub?: boolean }) {
  return (
    <Link
      to={to}
      className={`block rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-mist ${
        sub ? 'pl-6 text-slate-600' : ''
      }`}
    >
      {label}
    </Link>
  );
}

function MobileGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-1">
      <span className="block px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </span>
      {children}
    </div>
  );
}

function XMarkIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
