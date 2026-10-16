"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return <div className="border border-[#d7cdbd] bg-[#eee7dc] p-8 text-[#29251f]"><p className="font-serif text-xl">Thanks for getting in touch.</p><p className="mt-2 text-sm leading-6 text-[#766f65]">Your message is ready for the Heaven team.</p></div>;
  }

  return (
    <form onSubmit={submitForm} className="border border-[#e3dacb] bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-[#514b40]">Name<input required name="name" className="mt-2 h-12 w-full rounded-lg border border-[#e3dacb] bg-[#faf7f1] px-4 text-base outline-none transition focus:border-[#a94e32] focus:ring-4 focus:ring-[#a94e32]/10" /></label>
        <label className="text-sm font-semibold text-[#514b40]">Email<input required type="email" name="email" className="mt-2 h-12 w-full rounded-lg border border-[#e3dacb] bg-[#faf7f1] px-4 text-base outline-none transition focus:border-[#a94e32] focus:ring-4 focus:ring-[#a94e32]/10" /></label>
      </div>
      <label className="mt-5 block text-sm font-semibold text-[#514b40]">Message<textarea required name="message" rows={5} className="mt-2 w-full resize-y rounded-lg border border-[#e3dacb] bg-[#faf7f1] p-4 text-base outline-none transition focus:border-[#a94e32] focus:ring-4 focus:ring-[#a94e32]/10" /></label>
      <button type="submit" className="mt-6 bg-[#a94e32] px-7 py-4 text-xs font-bold text-white transition hover:bg-[#8e3f29]">Send message</button>
    </form>
  );
}
