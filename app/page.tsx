import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";

export default function HomePage() {
  return (
    <div className="space-y-20">

      {/* HERO */}
      <section id="home" className="relative rounded-3xl overflow-hidden shadow-lg fade-up-soft">
        <img src="https://images.pexels.com/photos/34879068/pexels-photo-34879068.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm"></div>

        <div className="relative z-10 px-10 py-28 max-w-3xl">
          <h1 className="text-5xl md:text-6xl text-[#5c4d47] leading-tight font-semibold">
            Fresh Flowers,<br />Soft Moments.
          </h1>

          <p className="mt-6 text-lg text-[#6d5e57] max-w-xl">
            Cinematic bouquets created with care. 日々に寄り添う花束を。
          </p>
        </div>
      </section>


      {/* BOUQUETS */}
      <section id="bouquets" className="space-y-6 fade-up-soft">
        <h2 className="text-3xl md:text-4xl text-[#5c4d47]">Bouquets ・ ブーケ</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Morning Light", desc: "Cream + peach tones", price: "¥6,800" },
            { name: "Blush Whisper", desc: "Soft pink florals", price: "¥8,200" },
            { name: "Midnight Garden", desc: "Deep romantic palette", price: "¥9,500" },
          ].map(b => (
            <div key={b.name} className="bg-white/70 border p-5 rounded-2xl">
              <h3 className="text-xl text-[#5c4d47]">{b.name}</h3>
              <p className="text-[#7a6961] text-sm">{b.desc}</p>
              <p className="text-[#b88c74] mt-2">{b.price}</p>
            </div>
          ))}
        </div>
      </section>


      {/* TESTIMONIALS */}
      <section>
        <Testimonials />
      </section>

      {/* FAQ */}
      <section>
        <FAQ />
      </section>

      {/* CONTACT */}
      <section id="contact" className="rounded-3xl bg-white/85 border p-10 fade-up-soft">
        <h2 className="text-3xl md:text-4xl text-[#5c4d47] mb-4">
          Contact ・ ご予約・お問い合わせ
        </h2>

        <p className="text-[#7a6961] mb-6">
          Feel free to ask about mood, color palette, or budget. お気軽にどうぞ。
        </p>

        <a
          href="mailto:airi.creative8@gmail.com"
          className="bg-[#b88c74] text-white px-8 py-3 rounded-full text-lg"
        >
          Email Us →
        </a>
      </section>

    </div>
  );
}