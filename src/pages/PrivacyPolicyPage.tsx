import { Link } from 'react-router-dom';
import { applySeo } from '@/lib/seo';

export default function PrivacyPolicyPage() {
  applySeo({
    title: 'Privacy Policy | CTC Restoration',
    description:
      'Privacy policy for the CTC Restoration website, a water damage restoration service in Phoenix, Arizona.',
    path: '/privacy-policy',
  });

  return (
    <>
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h1 className="font-display text-3xl font-bold text-navy sm:text-4xl">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-500">
          Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="text-base font-semibold text-navy">Overview</h2>
            <p className="mt-2">
              This Privacy Policy describes how the CTC Restoration website
              (ctcrestorationservice.com) handles information. CTC Restoration is a water damage
              restoration service located in Phoenix, Arizona. Because this website does not use
              contact forms, account sign-ups, or online booking, we collect very little
              information from visitors.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-navy">Information we collect</h2>
            <p className="mt-2">
              We do not collect personal information through this website. There are no forms to
              fill out and no accounts to create. If you call us at (602) 579-6119, any
              information you share during that call is handled directly by our team when
              discussing your restoration needs.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-navy">Automatic data</h2>
            <p className="mt-2">
              Like most websites, our hosting provider may automatically log standard technical
              information, such as your browser type, device type, pages visited, and general
              geographic region. This data is used only for website performance and security,
              and it is not used to personally identify you.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-navy">Cookies and analytics</h2>
            <p className="mt-2">
              This website does not set advertising or tracking cookies. Embedded content, such
              as the Google Maps display on our contact page, is provided by Google and may be
              governed by Google's own privacy policy.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-navy">Third-party links</h2>
            <p className="mt-2">
              Our website links to third-party services, such as Google Maps. We are not
              responsible for the privacy practices of those services. We encourage you to
              review their policies before providing any personal information to them.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-navy">Your choices</h2>
            <p className="mt-2">
              If you have questions about this policy or about information you shared with us by
              phone, contact CTC Restoration at (602) 579-6119.
            </p>
          </section>
        </div>

        <p className="mt-12 text-sm text-slate-500">
          See also our <Link to="/terms-and-conditions" className="font-medium text-pro hover:underline">Terms and Conditions</Link>.
        </p>
      </div>
    </>
  );
}
