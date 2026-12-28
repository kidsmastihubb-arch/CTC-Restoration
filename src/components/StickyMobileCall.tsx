import { Phone } from 'lucide-react';
import { BUSINESS } from '@/data/business';

export default function StickyMobileCall() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-4px_16px_rgba(20,36,58,0.08)] backdrop-blur sm:hidden">
      <a
        href={BUSINESS.phoneHref}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-pro px-5 py-3.5 text-base font-semibold text-white shadow-sm"
        aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        Call Now {BUSINESS.phoneDisplay}
      </a>
    </div>
  );
}
