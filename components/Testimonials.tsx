import { testimonials } from "@/data/content";

export default function Testimonials() {
  return (
    <section className="py-28 md:py-36 bg-cream border-y border-charcoal/5">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-16">Guest Words</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((t) => (
            <div key={t.name} className="text-center">
              <p className="text-lg leading-relaxed mb-6">“{t.quote}”</p>
              <p className="font-medium">{t.name}</p>
              <p className="text-sm text-charcoal/60 mt-1">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
