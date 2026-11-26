import Link from 'next/link';
import {notFound,permanentRedirect} from 'next/navigation';
import {lines,members,pathFor,group} from '@/lib/portfolio';
import {products} from '@/lib/products';
import {isDivision} from '@/lib/divisions';
import Division from '../../divisions/[division]/DivisionContent';
import ScrollStory from '../../components/ScrollStory';
import {Navigation,Footer} from '../../components/Navigation';
import QualityAssurance from '../../components/QualityAssurance';
import CharcoalCatalogue from '../../components/CharcoalCatalogue';
import '../../divisions/[division]/division.css';

type Props={params:Promise<{slug:string}>};

export async function generateMetadata({params}:Props){
  const {slug}=await params;
  return {title:(lines.find(l=>l.key===slug)?.title||'Products')+' | Reach Vietnam Company Limited'};
}

export default async function Category({params}:Props){
  const {slug}=await params;
  if(isDivision(slug)) return <Division params={Promise.resolve({division:slug})}/>;
  if(slug!=='charcoal'){
    const p=products.find(p=>p.slug===slug);
    if(!p) notFound();
    permanentRedirect(pathFor(p));
  }
  const range=members('charcoal');
  const groups=[...new Set(range.map(group))];
  const qaRange=['wood-charcoal','coconut-shell-charcoal','bamboo-charcoal-briquettes','sawdust-briquettes-charcoal','binchotan-maitiew-charcoal']
    .map(s=>range.find(p=>p.slug===s)).filter((p):p is NonNullable<typeof p>=>Boolean(p));

  return <main id="top">
    <Navigation/>
    <nav className="rv-crumb home-frame"><Link href="/">Home</Link> / <Link href="/">Our Products</Link> / Charcoal</nav>
    <ScrollStory/>

    <section id="range" className="rv-directory home-frame">
      <p className="home-pretitle">Charcoal catalogue</p>
      <h2>Browse charcoal by type</h2>
      <CharcoalCatalogue range={range} groups={groups}/>
    </section>

    <div className="division charcoal-quality-band"><QualityAssurance range={qaRange}/></div>
    <Footer/>
  </main>;
}
