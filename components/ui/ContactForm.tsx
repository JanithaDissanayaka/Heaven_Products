"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return <div className="rounded-2xl border border-[#176db0]/20 bg-[#eaf4fb] p-8 text-[#12314a]"><p className="text-lg font-bold">Thanks for reaching out.</p><p className="mt-2 leading-6 text-slate-600">Your message is ready for the Heaven team. We’ll get back to you soon.</p></div>;
  }

  return (
    <form onSubmit={submitForm} className="rounded-2xl border border-[#176db0]/15 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-[#12314a]">Name<input required name="name" className="mt-2 h-11 w-full rounded-lg border border-[#176db0]/20 bg-[#f8fbfd] px-3 text-sm outline-none transition focus:border-[#176db0] focus:ring-4 focus:ring-[#176db0]/10" /></label>
        <label className="text-sm font-semibold text-[#12314a]">Email<input required type="email" name="email" className="mt-2 h-11 w-full rounded-lg border border-[#176db0]/20 bg-[#f8fbfd] px-3 text-sm outline-none transition focus:border-[#176db0] focus:ring-4 focus:ring-[#176db0]/10" /></label>
      </div>
      <label className="mt-5 block text-sm font-semibold text-[#12314a]">Message<textarea required name="message" rows={5} className="mt-2 w-full resize-y rounded-lg border border-[#176db0]/20 bg-[#f8fbfd] p-3 text-sm outline-none transition focus:border-[#176db0] focus:ring-4 focus:ring-[#176db0]/10" /></label>
      <button type="submit" className="mt-6 rounded-full bg-[#176db0] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_18px_rgba(23,109,176,0.2)] transition hover:bg-[#0d568f]">Send message</button>
    </form>
  );
}
