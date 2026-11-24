import {ArrowUpRight} from 'lucide-react';
import {lines} from '@/lib/portfolio';
import './home-hero-carousel.css';

const badges = [
  {label: 'EUDR-ready documentation', href: '/faq#eudr'},
  {label: 'US Lacey Act compliant', href: '/faq#lacey-act'},
];

export default function HomeHeroCarousel() {
  return (
    <section className="hero-master" aria-label="Reach Vietnam Company Limited">
      <div className="hero-master-copy">
        <p className="hero-master-kicker">Vietnam-Origin Commodities, Export-Ready</p>
        <h1>One partner for Vietnam&rsquo;s <em>Energy and Agri-Food</em> exports.</h1>
        <p className="hero-master-description">Charcoal, biomass fuel, produce and spices &mdash; backed by an established network across producers, buyers and logistics, specified to your grade and inspected before dispatch.</p>
        <div className="hero-master-actions">
          <a className="hero-master-cta" href="/contact">Start a sourcing enquiry <ArrowUpRight size={18} strokeWidth={1.7} /></a>
        </div>
        <div className="hero-master-badges">
          {badges.map(b => <a key={b.href} href={b.href}>{b.label}</a>)}
        </div>
      </div>
      <div className="hero-master-grid">
        {lines.map((l, i) => (
          <a key={l.key} className="hero-master-tile" href={'/products/' + l.key}>
            <img src={'/images/' + l.image} alt={l.title} fetchPriority={i === 0 ? 'high' : undefined} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
            <span className="hero-master-tile-sector">{l.sector}</span>
            <span className="hero-master-tile-title">{l.title}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
