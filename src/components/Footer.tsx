import { Link } from 'react-router-dom';
import { Droplet, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { SERVICES, CITIES, serviceCityPath } from '@/data/servicesAndCities';

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-aqua">
                <Droplet className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <span className="font-display text-lg font-bold text-white">CTC Restoration</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Water Damage Restoration Service located in Phoenix, Arizona.
            </p>
            <a
              href={BUSINESS.phoneHref}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-pro px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pro-light"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/services" className="transition-colors hover:text-aqua">
                  All Services
                </Link>
              </li>
              {SERVICES.slice(0, 5).map((s) => (
                <li key={s.slug}>
                  <Link
                    to={serviceCityPath(s.slug, 'phoenix-az')}
                    className="transition-colors hover:text-aqua"
                  >
                    {s.name} in Phoenix
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Service Areas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/service-areas" className="transition-colors hover:text-aqua">
                  All Service Areas
                </Link>
              </li>
              {CITIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={serviceCityPath('water-damage-restoration', c.slug)}
                    className="transition-colors hover:text-aqua"
                  >
                    Water Damage Restoration in {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="transition-colors hover:text-aqua">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/service-areas" className="transition-colors hover:text-aqua">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-aqua">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="transition-colors hover:text-aqua">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="transition-colors hover:text-aqua">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
                <span>{BUSINESS.address.full}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
                <a href={BUSINESS.phoneHref} className="font-semibold text-white transition-colors hover:text-aqua">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
            </ul>
            <a
              href={BUSINESS.mapsListingUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-sm text-aqua transition-colors hover:text-aqua-light"
            >
              View our Google Maps listing
            </a>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.legalName}. All rights reserved. Water
            Damage Restoration Service in Phoenix, Arizona.
          </p>
        </div>
      </div>
    </footer>
  );
}
