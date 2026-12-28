import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { BUSINESS, VERIFIED_SERVICE } from '@/data/business';
import { applySeo, localBusinessSchema } from '@/lib/seo';
import { CallNowCta, PageHero } from '@/components/Cta';

export default function AboutPage() {
  applySeo({
    title: 'About Us | CTC Restoration — Phoenix, AZ',
    description:
      'Learn about CTC Restoration, a water damage restoration service located in Phoenix, Arizona. Call (602) 579-6119 to speak with our team.',
    path: '/about',
    jsonLd: localBusinessSchema(),
  });

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About CTC Restoration"
        description="A water damage restoration service based in Phoenix, Arizona."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-content items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
              Restoration support for Arizona property owners
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              CTC Restoration is a water damage restoration service located at{' '}
              {BUSINESS.address.full}. We help homeowners and businesses in the Phoenix area deal
              with the aftermath of leaks, flooding, and plumbing failures — from the first phone
              call through cleanup and repair.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              We keep the process simple and personal. When you contact us, you speak directly
              with our team about your property. We discuss what happened, explain the
              restoration services available, and coordinate next steps with you by phone. No
              forms, no call centers, no waiting for a callback.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-card">
            <img
              src="https://images.pexels.com/photos/28447774/pexels-photo-28447774.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Restoration team assessing a water-damaged property in Arizona"
              className="h-80 w-full object-cover lg:h-[26rem]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="bg-mist py-14 lg:py-20">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-pro">Our Approach</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                How we approach every property
              </h2>
              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: 'Listen first',
                    body: 'Every restoration job starts with a conversation. Tell us what happened and we will help you understand what it means for your property.',
                  },
                  {
                    title: 'Assess thoroughly',
                    body: 'Water travels. We look beyond the obvious wet areas to understand the full extent of the damage before recommending work.',
                  },
                  {
                    title: 'Restore carefully',
                    body: 'From water removal to drying to repair, the work is done with the goal of returning your property to its pre-damage condition.',
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pro/10 text-sm font-bold text-pro">
                      &rarr;
                    </span>
                    <div>
                      <h3 className="font-semibold text-navy">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-navy p-8 text-white">
              <h2 className="font-display text-2xl font-bold">Our location</h2>
              <p className="mt-4 flex items-start gap-3 text-slate-300">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-aqua" aria-hidden="true" />
                {BUSINESS.address.full}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                CTC Restoration is a water damage restoration service based in Phoenix, Arizona.
                See our business on{' '}
                <a
                  href={BUSINESS.mapsListingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-aqua hover:text-aqua-light"
                >
                  Google Maps
                </a>
                .
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="mt-6 inline-flex items-center gap-2.5 rounded-xl bg-pro px-6 py-3 font-semibold text-white transition-colors hover:bg-pro-light"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-content">
          <div className="rounded-2xl border border-slate-200 p-8 text-center">
            <h2 className="font-display text-2xl font-bold text-navy">Our services</h2>
            <p className="mt-3 text-slate-600">
              Learn more about{' '}
              <Link
                to={VERIFIED_SERVICE.path}
                className="font-medium text-pro hover:underline"
              >
                water damage restoration in Phoenix
              </Link>{' '}
              or view the{' '}
              <Link to="/services" className="font-medium text-pro hover:underline">
                full services overview
              </Link>
              .
            </p>
          </div>
          <CallNowCta
            className="mt-10"
            heading="Ready to Discuss Your Property?"
            body={`Call CTC Restoration at ${BUSINESS.phoneDisplay} and speak with our team.`}
          />
        </div>
      </section>
    </>
  );
}
