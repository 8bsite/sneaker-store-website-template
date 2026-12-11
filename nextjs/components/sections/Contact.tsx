import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: large "Say hello" wordmark, a paragraph with email and phone, and a message form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <h2 className="contact__mark m-text-5" style={{ '--len': "9" } as CSSProperties}><span className="cm__word">Say</span> <span className="cm__word">hello</span></h2>
      <div className="contact__body">
        <div className="contact__details">
          <p className="m-text">A question about a size, a repair or the next drop? Write or call; someone from the store answers within a day.</p>
          <dl className="contact__lines">
            <div>
              <dt className="m-text-4">Email</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link-3" href="mailto:hello@strade.example">hello@strade.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Phone</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link-3" href="tel:+31100000000">+31 10 000 0000</a>
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
