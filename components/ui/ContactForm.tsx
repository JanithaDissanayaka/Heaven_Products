"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return <div className="rounded-2xl border border-[#dfd1bd] bg-[#f2e9d9] p-8 text-[#38251b]"><p className="font-serif text-lg font-semibold">Thanks for getting in touch.</p><p className="mt-2 leading-6 text-[#705d4f]">Your message is ready for the Heaven team.</p></div>;
  }

  return (
    <form onSubmit={submitForm} className="rounded-2xl border border-[#dfd1bd] bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-[#38251b]">Name<input required name="name" className="mt-2 h-11 w-full rounded-lg border border-[#dfd1bd] bg-[#fffdf8] px-3 text-sm outline-none transition focus:border-[#a5472c] focus:ring-4 focus:ring-[#a5472c]/10" /></label>
        <label className="text-sm font-semibold text-[#38251b]">Email<input required type="email" name="email" className="mt-2 h-11 w-full rounded-lg border border-[#dfd1bd] bg-[#fffdf8] px-3 text-sm outline-none transition focus:border-[#a5472c] focus:ring-4 focus:ring-[#a5472c]/10" /></label>
      </div>
      <label className="mt-5 block text-sm font-semibold text-[#38251b]">Message<textarea required name="message" rows={5} className="mt-2 w-full resize-y rounded-lg border border-[#dfd1bd] bg-[#fffdf8] p-3 text-sm outline-none transition focus:border-[#a5472c] focus:ring-4 focus:ring-[#a5472c]/10" /></label>
      <button type="submit" className="mt-6 rounded-full bg-[#73351f] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#542615]">Send message</button>
    </form>
  );
}
