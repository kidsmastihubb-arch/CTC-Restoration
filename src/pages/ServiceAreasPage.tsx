import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { CITIES, SERVICES, serviceCityPath } from '@/data/servicesAndCities';
import { applySeo, localBusinessSchema } from '@/lib/seo';
import { CallNowCta, PageHero } from '@/components/Cta';

export default function ServiceAreasPage() {
  applySeo({
    title: 'Service Areas | CTC Restoration — Phoenix, AZ',
    description:
      'CTC Restoration serves Phoenix, Scottsdale, Tempe, Mesa, Chandler, Gilbert, Glendale, Peoria, Surprise, and Goodyear, AZ. Call (602) 579-6119.',
    path: '/service-areas',
    jsonLd: localBusinessSchema(),
  });

  return (
    <>
      <PageHero
        eyebrow="Service Areas"
        title="Areas CTC Restoration Serves"
        description="CTC Restoration is based in Phoenix and provides water damage restoration services across the Valley of the Sun."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Service Areas' }]}
      />

      <section className="bg-mist py-14 lg:py-20">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-pro">Where We Work</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
              Serving the Phoenix metro area
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              From our location at {BUSINESS.address.full}, CTC Restoration serves communities
              across Maricopa County. Select your city to see the services available there.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CITIES.map((city) => (
              <article
                key={city.slug}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-shadow hover:shadow-card-hover"
              >
                <div className="overflow-hidden">
                  <img
                    src={city.image}
                    alt={city.imageAlt}
                    className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-navy">
                    {city.name}, AZ
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                    {city.county}
                  </p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {city.context.split('.')[0]}.
                  </p>
                  <Link
                    to={serviceCityPath('water-damage-restoration', city.slug)}
                    className="mt-4 text-sm font-semibold text-pro transition-colors hover:text-pro-dark"
                  >
                    Water Damage Restoration in {city.name}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-navy p-8 text-white sm:p-10">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-aqua" aria-hidden="true" />
              <div>
                <h2 className="font-display text-xl font-bold">Our business location</h2>
                <p className="mt-2 text-slate-300">{BUSINESS.address.full}</p>
                <a
                  href={BUSINESS.mapsListingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm font-medium text-aqua transition-colors hover:text-aqua-light"
                >
                  View our Google Maps listing
                </a>
              </div>
            </div>
          </div>
          <div className="mt-10 rounded-2xl border border-slate-200 p-8">
            <h2 className="font-display text-xl font-bold text-navy">
              Services available in every area
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              All {SERVICES.length} of our services are available across all{' '}
              {CITIES.length} communities we serve.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  to={serviceCityPath(s.slug, 'phoenix-az')}
                  className="rounded-full border border-slate-200 bg-mist px-4 py-2 text-sm font-medium text-charcoal transition-colors hover:border-pro/40 hover:text-pro"
                >
                  {s.name} in Phoenix
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-content">
          <CallNowCta
            heading="Need Water Damage Restoration Near You?"
            body={`Call CTC Restoration at ${BUSINESS.phoneDisplay} to confirm service for your location.`}
          />
        </div>
      </section>
    </>
  );
}
