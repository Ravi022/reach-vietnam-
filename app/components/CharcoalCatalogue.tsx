'use client';
import {useState} from 'react';
import {pathFor, group} from '@/lib/portfolio';
import {type Product} from '@/lib/products';

const groupInfo: Record<string, string> = {
  'Wood charcoal': 'Natural lump and stick charcoal for restaurant grilling and industrial heat.',
  'Briquettes': 'Compressed, consistent-burn shapes for long commercial and shisha service.',
  'Specialty charcoal': 'Shell and bamboo charcoal for BBQ, hospitality and selected filtration use.',
  'White charcoal': 'Binchotan-style dense charcoal for yakitori, yakiniku and fine-dining kitchens.',
  'Filtration charcoal': 'Activated and reference-grade carbon for water and air filtration.',
  'Wood & feedstock': 'Stakes and firewood for heat and raw fuel applications.',
  'Advanced carbon': 'Industrial-grade biochar and activated carbon for purification and soil use.',
};

function SimpleCard({p}: {p: Product}) {
  return <article className="charcoal-simple-card">
    <a href={pathFor(p)} className="charcoal-simple-card-media">
      {p.image ? <img src={p.image} alt={p.name} loading="lazy" decoding="async"/> : <div className="charcoal-simple-card-pending"><span>{p.name}</span></div>}
    </a>
    <h4><a href={pathFor(p)}>{p.name}</a></h4>
    <a className="charcoal-simple-card-button" href={pathFor(p)}>View specifications</a>
  </article>;
}

export default function CharcoalCatalogue({range, groups}: {range: Product[]; groups: string[]}) {
  const [active, setActive] = useState('All');
  const counts = Object.fromEntries(groups.map(g => [g, range.filter(p => group(p) === g).length]));
  const visibleGroups = active === 'All' ? groups : [active];

  return <div className="charcoal-table-wrap">
    <div className="rv-pills charcoal-filter-pills" role="tablist" aria-label="Filter charcoal by type">
      <button type="button" role="tab" aria-selected={active === 'All'} className={active === 'All' ? 'is-active' : ''} onClick={() => setActive('All')}>All <span className="rv-pill-count">{range.length}</span></button>
      {groups.map(g => <button type="button" role="tab" aria-selected={active === g} key={g} className={active === g ? 'is-active' : ''} onClick={() => setActive(g)}>{g} <span className="rv-pill-count">{counts[g]}</span></button>)}
    </div>

    {visibleGroups.map(g => <section key={g} className="charcoal-group-section">
      <div className="rv-group-heading"><h3 className="rv-group">{g}</h3>{groupInfo[g] && <p>{groupInfo[g]}</p>}</div>
      <div className="charcoal-simple-grid">{range.filter(p => group(p) === g).map(p => <SimpleCard p={p} key={p.slug}/>)}</div>
    </section>)}
  </div>;
}
