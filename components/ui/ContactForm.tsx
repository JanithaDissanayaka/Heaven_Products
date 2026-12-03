"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return <div className="border border-[#dce5ed] bg-[#edf5fb] p-8 text-[#17191c]"><p className="font-serif text-xl">Thanks for getting in touch.</p><p className="mt-2 text-sm leading-6 text-[#626b74]">Your message is ready for the Heaven team.</p></div>;
  }

  return (
    <form onSubmit={submitForm} className="border border-[#dce5ed] bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-[#354656]">Name<input required name="name" className="mt-2 h-12 w-full rounded-lg border border-[#dce5ed] bg-white px-4 text-base outline-none transition focus:border-[#2878b9] focus:ring-4 focus:ring-[#2878b9]/10" /></label>
        <label className="text-sm font-semibold text-[#354656]">Email<input required type="email" name="email" className="mt-2 h-12 w-full rounded-lg border border-[#dce5ed] bg-white px-4 text-base outline-none transition focus:border-[#2878b9] focus:ring-4 focus:ring-[#2878b9]/10" /></label>
      </div>
      <label className="mt-5 block text-sm font-semibold text-[#354656]">Message<textarea required name="message" rows={5} className="mt-2 w-full resize-y rounded-lg border border-[#dce5ed] bg-white p-4 text-base outline-none transition focus:border-[#2878b9] focus:ring-4 focus:ring-[#2878b9]/10" /></label>
      <button type="submit" className="mt-6 bg-[#2878b9] px-7 py-4 text-xs font-bold text-white transition hover:bg-[#123b60]">Send message</button>
    </form>
  );
}
