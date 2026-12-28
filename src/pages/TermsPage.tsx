import { Link } from 'react-router-dom';
import { applySeo } from '@/lib/seo';
import { BUSINESS } from '@/data/business';

export default function TermsPage() {
  applySeo({
    title: 'Terms and Conditions | CTC Restoration',
    description:
      'Terms and conditions for the CTC Restoration website, a water damage restoration service in Phoenix, Arizona.',
    path: '/terms-and-conditions',
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <h1 className="font-display text-3xl font-bold text-navy sm:text-4xl">Terms and Conditions</h1>
      <p className="mt-2 text-sm text-slate-500">
        Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
      </p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-600">
        <section>
          <h2 className="text-base font-semibold text-navy">Use of this website</h2>
          <p className="mt-2">
            This website is operated by {BUSINESS.legalName}, a water damage restoration service
            in Phoenix, Arizona. By using this website, you agree to these Terms and Conditions.
            If you do not agree, please do not use the site.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-navy">Informational purpose</h2>
          <p className="mt-2">
            Content on this website is provided for general information about CTC Restoration and
            the water damage restoration services we discuss with customers. It does not
            constitute professional advice for any specific property or situation. Restoration
            work and its scope are always agreed upon directly with our team by phone.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-navy">No online agreements</h2>
          <p className="mt-2">
            This website does not offer forms, online scheduling, or booking. Any arrangement
            for restoration services is made directly between you and CTC Restoration by phone
            at (602) 579-6119, and is governed by the terms agreed during that conversation.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-navy">Intellectual property</h2>
          <p className="mt-2">
            The text, layout, and branding presented on this website belong to CTC Restoration
            or its content suppliers. You may not reproduce or reuse this content for commercial
            purposes without written permission.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-navy">Limitation of liability</h2>
          <p className="mt-2">
            This website is provided on an "as is" basis without warranties of any kind. To the
            fullest extent permitted by law, CTC Restoration is not liable for damages arising
            from the use of, or inability to use, this website.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-navy">Governing law</h2>
          <p className="mt-2">
            These Terms and Conditions are governed by the laws of the State of Arizona, without
            regard to its conflict of law provisions.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-navy">Contact</h2>
          <p className="mt-2">
            Questions about these terms can be directed to CTC Restoration at (602) 579-6119 or{' '}
            {BUSINESS.address.full}.
          </p>
        </section>
      </div>

      <p className="mt-12 text-sm text-slate-500">
        See also our <Link to="/privacy-policy" className="font-medium text-pro hover:underline">Privacy Policy</Link>.
      </p>
    </div>
  );
}
