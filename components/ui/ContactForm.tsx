"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const query = new URLSearchParams({
      subject: `Spice enquiry from ${String(fields.get("name") ?? "")}`,
      body: [
        `Name: ${String(fields.get("name") ?? "")}`,
        `Email: ${String(fields.get("email") ?? "")}`,
        "",
        String(fields.get("message") ?? ""),
      ].join("\n"),
    });
    window.location.href = `mailto:hello@heavenproducts.lk?${query.toString()}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="contact-success heritage-card" role="status">
        <p>Your email draft is ready.</p>
        <p>
          Review it and press Send in your email app. If it did not open, email{" "}
          <a href="mailto:hello@heavenproducts.lk">hello@heavenproducts.lk</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submitForm} className="contact-form heritage-card">
      <div className="contact-form-fields">
        <label>Name<input required name="name" autoComplete="name" /></label>
        <label>Email<input required type="email" name="email" autoComplete="email" /></label>
      </div>
      <label className="contact-message-label">Message<textarea required name="message" rows={5} /></label>
      <button type="submit" className="heritage-card-button">Prepare email</button>
    </form>
  );
}
