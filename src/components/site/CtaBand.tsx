import { businessFacts as facts } from '@/config/businessFacts';
import Button from './Button';

interface CtaBandProps {
  /** One sentence under the heading. Defaults to the sentence from the contact page. */
  sentence?: string;
}

/** Final call to action before the footer. Same on every page. */
export default function CtaBand({ sentence }: CtaBandProps) {
  const text =
    sentence ??
    `Tell us what you need and we will reply with a clear quote${
      facts.responseTimeHours ? ` within ${facts.responseTimeHours} hours on working days` : ''
    }.`;

  return (
    <section className="mop-cta">
      <div className="mop-container">
        <div className="mop-cta__banner">
          <h2 className="mop-h2 mop-cta__title">
            Tell us what you need
            <svg className="mop-cta__swoosh" viewBox="0 0 220 12" fill="none" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 9.5C68 1.5 148 0.5 218 7C148 4 68 5 2 9.5Z" fill="#D9BD77" />
            </svg>
          </h2>
          <p className="mop-cta__text">{text}</p>
          <div className="mop-cta__action">
            <Button href="/contact-us" variant="cream">
              Request a Quote
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
