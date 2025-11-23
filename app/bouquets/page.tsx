export default function BouquetsPage() {
  const bouquets = [
    {
      name: "Morning Light",
      mood: "soft, airy, gentle",
      colors: "ivory, peach, sage",
      price: "from ¥6,800",
    },
    {
      name: "Blush Whisper",
      mood: "romantic, feminine",
      colors: "blush pink, nude, cream",
      price: "from ¥8,200",
    },
    {
      name: "Midnight Garden",
      mood: "moody, cinematic",
      colors: "deep plum, forest green, gold",
      price: "from ¥9,500",
    },
    {
      name: "Seasonal Atelier",
      mood: "おまかせ / designer’s choice",
      colors: "seasonal palette",
      price: "from ¥12,000",
    },
  ];

  return (
    <section className="space-y-8 fade-up-soft">
      <div>
        <h1 className="text-4xl md:text-5xl text-[#5c4d47] mb-3">
          Bouquets ・ ブーケ一覧
        </h1>
        <p className="text-[#7a6961] max-w-2xl">
          Choose a mood, not just a color.  
          Each bouquet is arranged softly and intuitively, using the best
          flowers of the day.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-4">
        {bouquets.map((b) => (
          <div
            key={b.name}
            className="rounded-3xl bg-white/80 border border-[#e6ddd8] p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >
            <h2 className="text-2xl text-[#5c4d47] mb-2">{b.name}</h2>
            <p className="text-sm text-[#7a6961] mb-1">
              Mood / 雰囲気: {b.mood}
            </p>
            <p className="text-sm text-[#7a6961] mb-1">
              Palette / カラー: {b.colors}
            </p>
            <p className="text-sm text-[#b88c74] font-semibold mt-2">
              {b.price}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}