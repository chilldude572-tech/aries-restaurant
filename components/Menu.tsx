import { menu } from "@/data/content";

export default function Menu() {
  return (
    <section id="menu" className="py-28 md:py-36 bg-charcoal text-cream">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4 text-center">The Menu</p>
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-16">Seasonal Plates</h2>

        <div className="space-y-16">
          <div>
            <h3 className="font-serif text-2xl mb-8 border-b border-cream/10 pb-4">Starters</h3>
            <div className="space-y-8">
              {menu.starters.map((item) => (
                <div key={item.name} className="flex justify-between gap-8">
                  <div>
                    <p className="text-lg">{item.name}</p>
                    <p className="text-cream/60 text-sm mt-1">{item.desc}</p>
                  </div>
                  <p className="text-gold whitespace-nowrap">{item.price}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-2xl mb-8 border-b border-cream/10 pb-4">Mains</h3>
            <div className="space-y-8">
              {menu.mains.map((item) => (
                <div key={item.name} className="flex justify-between gap-8">
                  <div>
                    <p className="text-lg">{item.name}</p>
                    <p className="text-cream/60 text-sm mt-1">{item.desc}</p>
                  </div>
                  <p className="text-gold whitespace-nowrap">{item.price}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-2xl mb-8 border-b border-cream/10 pb-4">Desserts</h3>
            <div className="space-y-8">
              {menu.desserts.map((item) => (
                <div key={item.name} className="flex justify-between gap-8">
                  <div>
                    <p className="text-lg">{item.name}</p>
                    <p className="text-cream/60 text-sm mt-1">{item.desc}</p>
                  </div>
                  <p className="text-gold whitespace-nowrap">{item.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
