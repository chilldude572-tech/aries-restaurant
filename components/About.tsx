export default function About() {
  return (
    <section id="about" className="py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-terracotta text-sm tracking-[0.2em] uppercase mb-4">Our Story</p>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6">
            Fire, wood, and the rhythm of the seasons.
          </h2>
          <p className="text-charcoal/80 leading-relaxed text-lg">
            Ember & Oak was born from a simple belief: that the best meals come from careful sourcing and unhurried cooking. Our kitchen works closely with local farmers and fishermen, letting the ingredients lead.
          </p>
          <p className="text-charcoal/80 leading-relaxed text-lg mt-4">
            The dining room is designed for conversation — warm woods, soft light, and space to linger.
          </p>
        </div>
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80"
            alt="Interior of Ember & Oak"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
