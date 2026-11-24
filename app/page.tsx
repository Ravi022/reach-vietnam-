import {HomeHeader, HomeFooter} from './components/HomeBrand';
import Directory from './components/Directory';
import HomeHeroCarousel from './components/HomeHeroCarousel';
import {HomeServes} from './components/HomeCredibility';
import './homepage.css';

const stages = [
  ['Send your spec', 'Product, grade, volume and destination. One message starts the quotation.'],
  ['We confirm the grade', 'Published specification, certificate of analysis, and pack format matched to your order.'],
  ['You get a shippable quote', 'Lead time, Incoterms and export documents fixed before you commit.'],
] as const;

export default function Home() {
  return <main id="top" className="reach-home">
    <HomeHeader/>
    <HomeHeroCarousel/>

    <p className="home-trust-strip">Specifications you can put in a contract — certificate of analysis on request, third-party pre-shipment inspection available.</p>

    <section className="home-products-band">
      <Directory/>
    </section>

    <HomeServes/>

    <section className="home-about-band">
      <div className="home-about-split">
        <div className="home-about-copy">
          <p className="home-pretitle">About Reach Vietnam</p>
          <h2>A trusted trading partner, <em>from Vietnam to the world.</em></h2>
          <p>Built on an established network across Vietnam&rsquo;s producers, international distribution and logistics partners — export-ready to any destination, quality confirmed on every order.</p>
          <a className="home-text-link" href="/about">About our company</a>
        </div>
        <figure className="home-about-photo">
          <img src="/images/vietnam-facility.webp" alt="Reach Vietnam warehouse facility with loaded pallets and a container truck being loaded" loading="lazy" decoding="async" width={1672} height={941}/>
        </figure>
      </div>
    </section>

    <section className="home-sourcing-band home-sourcing" id="sourcing" aria-labelledby="sourcing-heading">
      <div className="home-frame">
        <div className="home-section-intro">
          <div>
            <p className="home-pretitle">From enquiry to shipment</p>
            <h2 id="sourcing-heading">How we work<br/><em>with buyers.</em></h2>
          </div>
          <p>Two sectors, four product lines — Energy and Agri-Food, sourced to spec from Vietnam for importers, distributors and wholesalers.</p>
        </div>
        <ol className="home-steps">
          {stages.map(([title, detail], i) => <li key={title}><span aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{detail}</p></li>)}
        </ol>
      </div>
    </section>

    <section className="home-global" id="global-supply" aria-labelledby="supply-heading">
      <div className="home-frame home-global-inner">
        <div>
          <p className="home-pretitle">Global supply</p>
          <h2 id="supply-heading">From Vietnam<br/><em>to every corner of the world.</em></h2>
          <p>Tell us your destination. We handle the packing, documentation and delivery terms to get it there — EUDR and Lacey Act compliant.</p>
          <a className="home-btn home-btn--light" href="/global-supply">Explore export planning</a>
        </div>
        <figure className="home-global-photo">
          <img src="/images/vietnam-port.webp" alt="Aerial view of a Vietnamese container port with ships, cranes and stacked export containers" loading="lazy" decoding="async" width={1448} height={1086}/>
        </figure>
      </div>
    </section>

    <section className="home-enquiry-band" id="trade-enquiry" aria-labelledby="enquiry-heading">
      <div className="home-frame home-enquiry-inner">
        <p className="home-pretitle">Trade enquiries</p>
        <div><h2 id="enquiry-heading">What are you <em>sourcing?</em></h2><p>Share your product, estimated volume and destination to start a quotation.</p></div>
        <a className="home-btn home-btn--brass" href="/contact">Send a trade enquiry</a>
      </div>
    </section>

    <HomeFooter/>
  </main>;
}
