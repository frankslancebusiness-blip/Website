import { SITE } from '../lib/site';

export function QuickDock() {
  return (
    <div className="quick-dock" aria-label="Quick contact options">
      <div className="quick-buttons">
        <a
          className="quick-fab"
          href={`${SITE.emailHref}?subject=${encodeURIComponent('Pest Inspection Enquiry')}`}
          aria-label={`Email ${SITE.email}`}
        >
          <img src="/icons/email.svg" alt="Email" width={54} height={54} />
          <span>Email</span>
        </a>
        <a
          className="quick-fab"
          href={SITE.whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label={`WhatsApp ${SITE.phoneDisplay}`}
        >
          <img src="/icons/whatsapp.svg" alt="WhatsApp" width={54} height={54} />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
