"use client";

import { FormEvent } from "react";

export default function ContactPage() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert("Thank you / ありがとうございます 🌸 (demo form)");
  };

  return (
    <section className="max-w-2xl fade-up-soft">
      <h1 className="text-4xl md:text-5xl text-[#5c4d47] mb-3">
        Contact ・ ご予約・お問い合わせ
      </h1>
      <p className="text-[#7a6961] mb-8">
        Tell us about your occasion, mood, and preferred budget.
        We’ll reply with a gentle, customized suggestion.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 bg-white/80 border border-[#e6ddd8] rounded-3xl p-6 md:p-8 shadow-sm"
      >
        <div className="space-y-1">
          <label className="text-sm text-[#5c4d47]">
            Name ・ お名前
          </label>
          <input
            type="text"
            required
            className="w-full rounded-xl border border-[#e6ddd8] px-3 py-2 bg-white focus:outline-none focus:border-[#b88c74]"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm text-[#5c4d47]">
            Email
          </label>
          <input
            type="email"
            required
            className="w-full rounded-xl border border-[#e6ddd8] px-3 py-2 bg-white focus:outline-none focus:border-[#b88c74]"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm text-[#5c4d47]">
            Occasion ・ ご用途
          </label>
          <input
            type="text"
            placeholder="birthday, thank you, wedding, just because..."
            className="w-full rounded-xl border border-[#e6ddd8] px-3 py-2 bg-white focus:outline-none focus:border-[#b88c74]"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm text-[#5c4d47]">
            Message ・ ご希望など
          </label>
          <textarea
            rows={4}
            className="w-full rounded-xl border border-[#e6ddd8] px-3 py-2 bg-white focus:outline-none focus:border-[#b88c74]"
            placeholder="色味、雰囲気、予算の目安などあればご記入ください。"
          />
        </div>

        <button
          type="submit"
          className="mt-4 inline-block bg-[#b88c74] text-white px-8 py-3 rounded-full text-lg tracking-wide shadow-md hover:bg-[#a47a61] transition-all"
        >
          Send Message →
        </button>
      </form>
    </section>
  );
}