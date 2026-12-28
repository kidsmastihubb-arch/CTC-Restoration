import { Clock, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { applySeo, localBusinessSchema } from '@/lib/seo';
import { PageHero } from '@/components/Cta';

export default function ContactPage() {
  applySeo({
    title: 'Contact Us | CTC Restoration — Phoenix, AZ',
    description: `Contact CTC Restoration at (602) 579-6119 for water damage restoration in Phoenix, Arizona. Located at ${BUSINESS.address.full}.`,
    path: '/contact',
    jsonLd: localBusinessSchema(),
  });

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact CTC Restoration"
        description="Speak directly with our restoration team about your property."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="rounded-2xl border border-slate-200 p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-pro/10 text-pro">
                  <Phone className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-xl font-bold text-navy">Call us</h2>
                <p className="mt-2 text-sm text-slate-600">
                  The fastest way to reach CTC Restoration is by phone. Describe the water
                  damage at your property and our team will discuss available services and next
                  steps with you.
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="mt-5 inline-flex items-center gap-2.5 rounded-xl bg-pro px-7 py-3.5 text-lg font-semibold text-white shadow-md transition-all hover:bg-pro-light hover:shadow-lg"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {BUSINESS.phoneDisplay}
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-pro/10 text-pro">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-xl font-bold text-navy">Visit us</h2>
                <p className="mt-2 text-sm text-slate-600">{BUSINESS.address.full}</p>
                <a
                  href={BUSINESS.mapsListingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm font-medium text-pro transition-colors hover:text-pro-dark"
                >
                  View our Google Maps listing
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-pro/10 text-pro">
                  <Clock className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-xl font-bold text-navy">Operating hours</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Operating hours are not published for this business. Please call{' '}
                  <a href={BUSINESS.phoneHref} className="font-medium text-pro hover:underline">
                    {BUSINESS.phoneDisplay}
                  </a>{' '}
                  to confirm availability.
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy">Find us on the map</h2>
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 shadow-card">
                <div className="relative w-full pb-[75%]">
                  <iframe
                    src={BUSINESS.mapsEmbed}
                    title="CTC Restoration on Google Maps"
                    className="absolute inset-0 h-full w-full"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                CTC Restoration is a water damage restoration service in Phoenix, Arizona. We
                handle every request directly by phone — no contact forms, no online booking.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
