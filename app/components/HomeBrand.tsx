import Link from 'next/link';
export const homeLogo = '/images/brand/reach-vietnam-logo.webp';

import {lines} from '@/lib/portfolio';
import {company} from '@/lib/company';
import '../homepage.css';
const menu=[['About Us','/about'],['Global Supply','/global-supply'],['Contact','/contact']] as const;
const sectors=['Energy','Agri-Food'] as const;
function Choices(){return <>{sectors.map(s=><div className="rv-nav-sector" key={s}><span>{s}</span>{lines.filter(l=>l.sector===s).map(l=><a key={l.key} href={'/products/'+l.key}>{l.title}</a>)}</div>)}</>}
function HomeLogo() {
  return <Link className="home-brand-logo" href="/" aria-label="Reach Vietnam Company Limited home">
    <img src={homeLogo} width="1559" height="283" alt="Reach Vietnam World Company Limited"/>
  </Link>;
}

export function HomeHeader() {
  return <header className="home-masthead">
    <div className="home-frame home-masthead-inner">
      <HomeLogo/>
      <nav className="home-masthead-links" aria-label="Main navigation">
        <Link href="/">Home</Link><span className="rv-product-nav"><details><summary>Our Products</summary><div><Choices/></div></details></span>{menu.map(([label,href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <div className="home-masthead-actions">
        <a className="home-masthead-phone" href={'tel:'+company.phoneDial}>{company.phoneDisplay}</a>
        <a className="home-btn home-btn--outline home-masthead-enquiry" href="/contact">Send an enquiry</a>
      </div>
      <details className="home-mobile-menu">
        <summary>Menu</summary>
        <nav aria-label="Mobile navigation"><Link href="/">Home</Link><Link href="/"><b>Our Products</b></Link><Choices/>{menu.map(([label,href]) => <a key={href} href={href}>{label}</a>)}<a href="/contact">Send an enquiry</a>{company.phones.map(n=><a key={n.dial} href={'tel:'+n.dial}>{n.display}</a>)}</nav>
      </details>
    </div>
  </header>;
}

export function HomeFooter() {
  return <footer className="home-footer">
    <div className="home-frame">
      <div className="home-footer-main">
        <div><HomeLogo/><p>Vietnamese products for<br/>international buyers.</p><div className="home-footer-contact"><a href={'mailto:'+company.email}>{company.email}</a>{company.phones.map(n=><a key={n.dial} href={'tel:'+n.dial}>{n.display}</a>)}<a href={company.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a><span>{company.officeLabel}</span></div></div>
        <nav aria-label="Product divisions">
          <h2>Our Products</h2>
          <Choices/>
        </nav>
        <nav aria-label="Company links">
          <h2>Reach Vietnam</h2>
          <a href="/about">Our company</a>
          <a href="/global-supply">Global supply</a>
          <a href="/contact">Send an enquiry</a>
        </nav>
        <nav aria-label="Buyer resources">
          <h2>Buyer Resources</h2>
          <a href="/faq">Buyer FAQ</a>
          <a href="/faq#eudr">EU deforestation rules (EUDR)</a>
          <a href="/faq#lacey-act">US Lacey Act compliance</a>
        </nav>
      </div>
      <div className="home-footer-bottom"><span>© {new Date().getFullYear()} Reach Vietnam Company Limited · Office: {company.officeLabel}</span><a href="#top">Back to top</a></div>
    </div>
  </footer>;
}
