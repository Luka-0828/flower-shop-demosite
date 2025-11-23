"use client";
import { useState } from "react";

export default function FAQ() {
  const faqs = [
    { q: "Same-day order?", a: "Depends on stock." },
    { q: "Do you deliver?", a: "Local delivery available." },
    { q: "Budget order possible?", a: "Yes, “おまかせ” available." },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="space-y-6 fade-up-soft">
      <h2 className="text-3xl md:text-4xl text-[#5c4d47]">Q&A ・ よくある質問</h2>

      <div className="space-y-4">
        {faqs.map((f, i) => (
          <div key={i} className="bg-white/70 border border-[#e6ddd8] p-5 rounded-xl">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex justify-between text-left text-lg text-[#5c4d47]"
            >
              {f.q}
              <span className="text-[#b88c74]">{openIndex === i ? "−" : "+"}</span>
            </button>

            {openIndex === i && (
              <p className="text-[#7a6961] text-sm mt-2">{f.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}