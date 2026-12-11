'use client';

import { useState, type FormEvent } from 'react';

/** The contact form: on a valid submit it clears the fields and shows the thank-you line. Nothing is sent anywhere yet. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    form.reset();
    setSent(true);
  };
  return (
    <form data-8b-placeholder="form" className="contact__form" action="#contact" method="post" onSubmit={submit}>
      <label>
        <span className="m-text-4">Name</span>
        <input className="m-field" name="name" autoComplete="name" required />
      </label>
      {" "}
      <label>
        <span className="m-text-4">Email</span>
        <input className="m-field" type="email" name="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="is-wide">
        <span className="m-text-4">Message</span>
        <textarea className="m-field" name="message" rows={5} required />
      </label>
      {" "}
      <div className="is-wide">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send message</span>
        </button>
      </div>
      <p className="contact__status m-text-2" role="status" hidden={!sent}>Thanks, your message is on its way. We reply within a day.</p>
    </form>
  );
}
