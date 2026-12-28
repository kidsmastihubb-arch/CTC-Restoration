import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { SERVICES, CITIES, serviceCityPath } from '@/data/servicesAndCities';
import { applySeo, localBusinessSchema } from '@/lib/seo';
import { CallNowCta, PageHero } from '@/components/Cta';

const PRIMARY_CITY = 'phoenix-az';

export default function ServicesPage() {
  applySeo({
    title: 'Restoration Services | CTC Restoration — Phoenix, AZ',
    description:
      'Explore the water damage restoration services offered by CTC Restoration in Phoenix, Arizona. Call (602) 579-6119 to discuss your property.',
    path: '/services',
    jsonLd: localBusinessSchema(),
  });

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Water Damage Restoration Services"
        description="CTC Restoration provides water damage restoration services for homes and businesses across the Phoenix metro area."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      <section className="bg-mist py-14 lg:py-20">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-pro">What We Do</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
              Restoration services for every stage of water damage
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              From the first standing water to the final coat of paint, CTC Restoration handles
              the full recovery. Choose a service to learn more, or call to discuss your
              property directly.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, i) => (
              <article
                key={service.slug}
                className={`group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-shadow hover:shadow-card-hover ${
                  i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="overflow-hidden">
                  <img
                    src={service.cardImage}
                    alt={service.cardAlt}
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-navy">{service.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.tagline}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      to={serviceCityPath(service.slug, PRIMARY_CITY)}
                      className="text-sm font-semibold text-pro transition-colors hover:text-pro-dark"
                    >
                      {service.name} in Phoenix
                    </Link>
                    <a
                      href={BUSINESS.phoneHref}
                      aria-label={`Call now about ${service.name}`}
                      className="ml-auto inline-flex items-center gap-2 rounded-lg bg-pro px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-pro-dark"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call Now
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 p-8">
            <h2 className="font-display text-xl font-bold text-navy">Services by city</h2>
            <p className="mt-2 text-sm text-slate-600">
              Every service is available across our service area. Jump straight to a service in
              your city:
            </p>
            <div className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
              {CITIES.map((city) => (
                <Link
                  key={city.slug}
                  to={serviceCityPath('water-damage-restoration', city.slug)}
                  className="text-sm font-medium text-pro transition-colors hover:text-pro-dark hover:underline"
                >
                  Water Damage Restoration in {city.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-content">
          <CallNowCta
            heading="Not Sure Which Service You Need?"
            body={`Call CTC Restoration at ${BUSINESS.phoneDisplay} and describe the damage — our team will explain what we can do.`}
          />
        </div>
      </section>
    </>
  );
}
