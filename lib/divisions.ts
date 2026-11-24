export const divisions = {
  spices: {
    title: 'Spices', family: 'Spices', theme: 'spice', sector: 'Agri-Food',
    heading: 'Graded Whole Spices', emphasis: 'for Food Manufacturing and Trade',
    intro: 'Source whole spices and cashew nuts with the form, grade and packing your market needs. Explore cinnamon, black pepper, star anise and cashew nuts.',
    slugs: ['star-anise', 'black-pepper', 'cinnamon', 'cashew-nuts'],
    range: 'Explore the spice range.',
    brief: 'Build your spice enquiry.',
    ask: ['Product and form', 'Grade and testing requirements', 'Quantity and pack size'],
    filter: 'spices',
  },
  fruits: {
    title: 'Fruits & Produce', family: 'Fruits & produce', theme: 'fruit', sector: 'Agri-Food',
    heading: 'Export-Grade Produce', emphasis: 'for Retail and Wholesale Programmes',
    intro: 'From spiky durian to sun-ripened dragon fruit, fresh coconut, banana and cassava — hand-selected and export-ready, with seasonal availability and packing confirmed for your destination.',
    slugs: ['cassava', 'dragon-fruit', 'fresh-coconut', 'banana', 'durian'],
    range: 'Explore the produce range.',
    brief: 'Plan your produce order.',
    ask: ['Variety, size and grade', 'Destination and delivery window', 'Pack format and handling needs'],
    filter: 'fruits',
  },
  biomass: {
    title: 'Biomass Fuels', family: 'Biomass fuels', theme: 'fuel', sector: 'Energy',
    heading: 'Power Your Plant', emphasis: 'with Biomass Fuels',
    intro: 'Compare wood, black and agricultural residue pellets and palm kernel shell. Copra is also available for separate commodity enquiries.',
    slugs: ['bio-pellets', 'black-pellets', 'agri-waste-pellets', 'pks', 'copra'],
    range: 'Explore fuels and feedstocks.',
    brief: 'Tell us what your system needs.',
    ask: ['Application and fuel specification', 'Expected volume and pack format', 'Destination and delivery terms'],
    filter: 'biomass',
  },
} as const;

export type DivisionKey = keyof typeof divisions;
export const isDivision = (key: string): key is DivisionKey => Object.hasOwn(divisions, key);
