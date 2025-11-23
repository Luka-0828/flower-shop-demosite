export default function Testimonials() {
  const reviews = [
    {
      name: "Mika",
      text: "優しい色味が本当に素敵でした。",
      en: "The bouquet felt soft and emotional.",
    },
    {
      name: "Airi",
      text: "仕上がりが写真以上で感動しました。",
      en: "More beautiful than the photos.",
    },
    {
      name: "Yuna",
      text: "香りも色味も完璧でした。",
      en: "Perfect colors and fragrance.",
    },
  ];

  return (
    <section id="testimonials" className="space-y-6 fade-up-soft">
      <h2 className="text-3xl md:text-4xl text-[#5c4d47]">Testimonials ・ お客様の声</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map(r => (
          <div key={r.name} className="bg-white/80 border border-[#e6ddd8] p-6 rounded-3xl">
            <p className="text-[#7a6961]">{r.text}</p>
            <p className="text-xs italic text-[#7a6961] mt-2">“{r.en}”</p>
            <p className="text-[#b88c74] font-semibold mt-3">{r.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}