import { site } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
        <div>
          <p className="font-serif text-2xl mb-4">{site.name}</p>
          <p className="text-cream/60 text-sm max-w-xs">{site.tagline}</p>
        </div>
        <div>
          <p className="text-sm tracking-wide uppercase text-cream/50 mb-4">Visit</p>
          <p className="text-sm leading-relaxed">
            {site.address}<br />
            {site.hours}
          </p>
        </div>
        <div>
          <p className="text-sm tracking-wide uppercase text-cream/50 mb-4">Connect</p>
          <a href={site.instagram} className="text-sm hover:text-gold transition-colors">
            Instagram
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-cream/10 text-xs text-cream/40">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
