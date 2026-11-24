const segments = [
  ['Importers & distributors', 'Container-load or part-load volumes, with specification sheets ready for your own resale catalogue — so you can resell with confidence from day one.', '01_importers_distributors.webp'],
  ['Supermarkets & retail chains', 'Retail-ready pack sizes and private-label formats for fresh produce and spice lines — so your shelves stay consistent, season to season.', '02_supermarkets_retail.webp'],
  ['Hotels, restaurants & catering', 'Consistent-burn charcoal grades sized for commercial kitchens and BBQ service — so service never stalls on fuel quality.', '03_hotels_restaurants_catering.webp'],
  ['BBQ and shisha brands', 'Coconut shell and hardwood charcoal graded by ash content and burn time for branded product lines — so your branded product performs the same, pallet to pallet.', '04_bbq_shisha_brands.webp'],
  ['Biomass & power plant buyers', 'Wood, black and agri-residue pellets with calorific value and moisture specified per lot — so your plant’s output stays predictable.', '05_biomass_power_plants.webp'],
  ['Food & ingredient manufacturers', 'Graded cashew, pepper and cassia for recipe formulation, with test-basis documentation on request — so your formulation never has to be re-tested from scratch.', '06_food_ingredient_manufacturers.webp'],
] as const;

export function HomeServes() {
  return <section className="home-serves" aria-labelledby="serves-heading">
    <div className="home-frame">
      <p className="home-pretitle" id="serves-heading">Who we serve</p>
      <div className="serve-grid">
        {segments.map(([title, detail, image], i) => (
          <div className="serve-card" key={title} tabIndex={0}>
            <div className="serve-card-inner">
              <div className="serve-card-face serve-card-front">
                <img src={'/who_we_serve_6_images/' + image} alt="" loading="lazy" decoding="async"/>
                <span className="serve-card-badge">0{i + 1}</span>
                <div className="serve-card-caption">
                  <p className="serve-card-eyebrow">Business segment</p>
                  <h3>{title}</h3>
                </div>
              </div>
              <div className="serve-card-face serve-card-back">
                <span className="serve-card-badge serve-card-badge--back">0{i + 1}</span>
                <h3>{title}</h3>
                <span className="serve-card-rule" aria-hidden="true"/>
                <p>{detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>;
}
