import { site } from "@/data/content";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 pt-40 w-full">
        <p className="text-gold text-sm tracking-[0.25em] uppercase mb-6">Est. 2024</p>
        <h1 className="font-serif text-6xl md:text-8xl leading-[0.9] text-cream max-w-4xl">
          Ember<br />& Oak
        </h1>
        <p className="mt-8 text-cream/90 text-lg md:text-xl max-w-md">
          {site.tagline}
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <a
            href="#menu"
            className="bg-terracotta text-cream px-8 py-4 rounded-full text-sm tracking-wide hover:bg-terracotta/90 transition-colors"
          >
            View Menu
          </a>
          <a
            href="#contact"
            className="border border-cream/30 text-cream px-8 py-4 rounded-full text-sm tracking-wide hover:bg-cream/10 transition-colors"
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </section>
  );
}
