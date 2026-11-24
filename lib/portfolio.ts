import {products,type Product} from './products';
import {divisions} from './divisions';
export const lines=[
 {key:'charcoal',title:'Charcoal',sector:'Energy',image:'reference/mhb-34.webp',summary:'22 graded types, from shisha-grade coconut shell to restaurant hardwood. Ash, burn time and calorific value confirmed per lot.'},
 {key:'biomass',title:'Biomass Fuels',sector:'Energy',image:'reference/rashmi-bio-pellets.webp',summary:'Wood, black and agri-residue pellets and PKS for industrial co-firing, with calorific value and moisture specified per lot.'},
 {key:'fruits',title:'Fruits & Produce',sector:'Agri-Food',image:'reference/dragon-fruit.webp',summary:'Durian, dragon fruit, coconut, banana and cassava, graded and packed for your destination’s cold chain.'},
 {key:'spices',title:'Spices',sector:'Agri-Food',image:'reference/star-anise-provided.webp',summary:'Cinnamon, black pepper, star anise and cashew, available by form, grade and pack size.'}
] as const;
export function lineFor(p:Product){return lines.find(l=>l.key!=='charcoal' && (divisions[l.key].slugs as readonly string[]).includes(p.slug))||lines[0]}
export const pathFor=(p:Product)=>'/products/'+lineFor(p).key+'/'+p.slug;
export const members=(key:string)=>products.filter(p=>lineFor(p).key===key);
export function group(p:Product){return lineFor(p).key==='fruits'?(['cassava','cashew-nuts'].includes(p.slug)?'Roots & Nuts':'Fresh Fruit'):p.family}
