'use client';

import {pathFor} from '@/lib/portfolio';
import type {CSSProperties} from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {metric, type Product} from '@/lib/products';

type ProductCardProps = {
  product: Product;
  index?: number;
  onPreview?: () => void;
};

export function ProductCard({product: p, index = 0, onPreview}: ProductCardProps) {
  const responsive = Boolean(p.image) && !p.image.includes('/reference/');
  const image = responsive ? p.image.replace(/\.(jpg|webp)$/, '-640.webp') : p.image;
  const previewAction = onPreview
    ? <button className="product-arrow" type="button" aria-label={`Preview ${p.name}`} onClick={onPreview}><ArrowUpRight size={22}/></button>
    : <a className="product-arrow" href={pathFor(p)} aria-label={`View ${p.name}`}><ArrowUpRight size={22}/></a>;

  return <article className="product-card" style={{'--card-index': index % 9} as CSSProperties}>
    <div className="product-card-shell">
      <div className="product-photo">
        {p.image ? <a href={pathFor(p)}><img src={image} srcSet={responsive ? `${p.image.replace(/\.(jpg|webp)$/, '-400.webp')} 400w, ${image} 640w, ${p.image.replace(/\.(jpg|webp)$/, '-960.webp')} 960w` : undefined} sizes="(max-width:760px) 45vw, 30vw" width={640} height={480} alt={p.name} loading={index < 6 ? 'eager' : 'lazy'} decoding="async"/></a> : <div className="product-photo-pending"><span>{p.family}</span><strong>{p.name}</strong><small>Photo to follow</small></div>}
        <span className="product-index">{String(index + 1).padStart(2, '0')}</span>
        {previewAction}
      </div>
      <p className="eyebrow">{p.family}</p>
      <h3><a href={pathFor(p)}>{p.name}</a></h3>
      <div className="product-spec"><span>{['Fruits & produce','Spices','Wood & feedstock'].includes(p.family) ? p.material : metric(p, p.slug === 'activated-carbon' ? 'Iodine' : p.family === 'Advanced carbon' ? 'carbon' : 'calorific')}</span><span>{['Fruits & produce','Spices'].includes(p.family) ? 'Vietnam origin' : p.family === 'Advanced carbon' ? metric(p, 'Surface area') : p.family === 'Biomass fuels' ? metric(p, p.slug === 'pks' ? 'Shell size' : 'diameter') : metric(p, 'Burning')}</span></div>
      <a className="product-card-link" href={pathFor(p)}>View specifications <ArrowRight size={15}/></a>
    </div>
  </article>;
}
