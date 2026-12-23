LECTURES.push({
id:'manuf', title:'Fuel Manufacturing Processes', ar:'عمليات تصنيع الوقود النووي',
file:'Fuel_Manufacturing_Processes.pdf',
slides:[
{n:1, title:'History & Uranium Occurrence', parts:[
 {h:'Two historical routes to fissile material', k:[
  '1940s USA: (1) separating **U-235 from U-238 by gaseous diffusion**; (2) producing **Pu-239 by bombarding U-238** in a reactor.',
  'Both began with **mining uranium ore**; today\'s fuel production uses methods developed for weapons.'],
  qs:[
  ['What were the two routes to fissile material developed in the 1940s?','(1) Separating U-235 from U-238 by gaseous diffusion; (2) producing Pu-239 by bombarding U-238 in a reactor.'],
  ['What step did both routes begin with?','Mining of uranium ore.']
 ]},
 {h:'Uranium ore', k:[
  'Heaviest naturally occurring element; **~500× more prevalent than gold**, but in trace concentrations.',
  'Most common mineral: **pitchblende** — UO₂ with smaller amounts of UO₃.',
  'Called **ore** if economically extractable. **Kazakhstan >40%** of world production (2021). Cost depends on ore concentration.'],
  qs:[
  ['What is pitchblende?','The most common uranium mineral, composed of UO₂ with smaller amounts of UO₃.'],
  ['When is a uranium mineral called an "ore"?','When its concentration is great enough for economic extraction.'],
  {m:'Which country produced over 40% of world uranium in 2021?',o:['Canada','Australia','Kazakhstan','Niger'],c:2},
  {m:'Uranium is about how many times more prevalent than gold?',o:['5','50','500','5000'],c:2}
 ]}
]},
{n:2, title:'Overview & Yellowcake Mining', parts:[
 {h:'Overall processing chain', k:[
  'Ore → **H₂SO₄ leaching** → **amine solvent extraction** → **yellowcake U₃O₈** → refining → hydrofluorination & fluorination → **UF₆** → enrichment → **UO₂ pellets** or **U metal**.',
  'Enrichment: natural 0.7% → **reactor grade 0.8–8%** or **weapons grade >90%**.'],
  qs:[
  ['Outline the full uranium fuel processing chain.','Mining → crushing/acid leaching (H₂SO₄) → amine solvent extraction → yellowcake U₃O₈ → refining (nitric acid, TBP) → UO₃ → UO₂ → UF₄ → UF₆ → enrichment → conversion to UO₂ pellets or U metal.'],
  ['Give the enrichment levels for reactor-grade and weapons-grade uranium.','Reactor grade 0.8–8.0% U-235; weapons grade >90%.']
 ]},
 {h:'Mining & in-situ leaching', k:[
  'Objective of extraction chemistry: prepare **U₃O₈ (yellowcake)**.',
  'Open-pit or underground mining.',
  '**In-situ leaching**: circulate **oxygenated groundwater** through porous ore body → dissolves U → brings it to surface.'],
  qs:[
  ['What is yellowcake?','U₃O₈ — the product of uranium extraction chemistry.'],
  ['Describe in-situ leaching.','Oxygenated groundwater is circulated through a porous ore body to dissolve uranium compounds and bring them to the surface.']
 ]}
]},
{n:3, title:'Leaching, Solvent Extraction & Refining', parts:[
 {h:'Acid leaching', k:[
  'Ore crushed & ground → **amphoteric oxide** leached with **sulfuric acid**:',
  '`UO₃ + 2H⁺ → UO₂²⁺ + H₂O`',
  '`UO₂²⁺ + 3SO₄²⁻ → UO₂(SO₄)₃⁴⁻`'],
  qs:[
  ['Write the two leaching reactions of UO₃ in sulfuric acid.','UO₃(s) + 2H⁺ → UO₂²⁺ + H₂O; then UO₂²⁺ + 3SO₄²⁻ → UO₂(SO₄)₃⁴⁻.'],
  {m:'The ore is leached with:',o:['Nitric acid','Sulfuric acid','Hydrofluoric acid','Ammonia'],c:1}
 ]},
 {h:'Amine solvent extraction → yellowcake', k:[
  'Two concentration methods: **ion exchange** and **solvent extraction** (more common).',
  'Tertiary amines R₃N in **kerosene (C₁₂H₂₆)**: `2R₃N + H₂SO₄ → (R₃NH)₂SO₄`.',
  '`(R₃NH)₂SO₄ + UO₂(SO₄)₃⁴⁻ → (R₃NH)₄UO₂(SO₄)₃ + 2SO₄²⁻` — impurities stay in aqueous phase.',
  'Evaporate solvent → add **NH₃** → precipitate **ammonium diuranate (NH₄)₂U₂O₇** → heat → **U₃O₈**.',
  'U is stored/shipped as U₃O₈: **most chemically stable, safe and efficient** form.'],
  qs:[
  ['Name the two methods used to concentrate and purify uranium after leaching.','Ion exchange and solvent extraction (solvent extraction is more common).'],
  ['What solvent system is used in amine extraction?','Tertiary amines (R₃N) in kerosene (C₁₂H₂₆).'],
  ['Write the reaction of amine with sulfuric acid.','2R₃N(org) + H₂SO₄(aq) → (R₃NH)₂SO₄(org).'],
  ['How is U₃O₈ obtained from the organic phase?','Solvents are evaporated in vacuum, ammonia is added to precipitate ammonium diuranate (NH₄)₂U₂O₇, which is heated to U₃O₈.'],
  ['Why is uranium shipped as U₃O₈?','It is the most chemically stable, safe and efficient form to transport.']
 ]},
 {h:'Refining U₃O₈ → UO₃', k:[
  'Yellowcake dissolved in **nitric acid** → uranyl nitrate UO₂(NO₃)₂·6H₂O.',
  'Solvent extraction with **tributyl phosphate (TBP, C₁₂H₂₇O₄P)** in kerosene.',
  'Wash out with dilute nitric acid → evaporate → pure uranyl nitrate → **heat → pure UO₃**.'],
  qs:[
  ['Which extractant is used at the refinery?','Tributyl phosphate (TBP) in kerosene.'],
  ['What is the product of heating pure uranyl nitrate?','Pure UO₃.'],
  {m:'At the refinery, yellowcake is dissolved in:',o:['Sulfuric acid','Nitric acid','HF','Water'],c:1}
 ]}
]},
{n:4, title:'Conversion to UF₆ & Production of U Metal', parts:[
 {h:'Why UF₆?', k:[
  'Isotopes have **identical chemistry** → enrichment must use **physical** methods based on mass difference.',
  'Both methods (**centrifugation, diffusion**) need U as a gas → **UF₆**.'],
  qs:[
  ['Why must enrichment use physical rather than chemical methods?','Uranium isotopes have identical chemical properties; only their slight mass difference can be exploited.'],
  ['Name the two enrichment methods used today.','Gas centrifugation and gaseous diffusion.']
 ]},
 {h:'Conversion reactions', k:[
  'Reduction: `UO₃ + H₂ → UO₂ + H₂O`',
  'Hydrofluorination: `UO₂ + 4HF → UF₄ + 2H₂O` (UF₄ = **green salt**)',
  'Fluorination (fluidized bed): `UF₄ + F₂ → UF₆(g)`'],
  qs:[
  ['Write the three reactions converting UO₃ to UF₆.','UO₃ + H₂ → UO₂ + H₂O; UO₂ + 4HF → UF₄ + 2H₂O; UF₄ + F₂ → UF₆.'],
  {m:'What is "green salt"?',o:['UF₆','UF₄','UO₂F₂','U₃O₈'],c:1},
  ['In what type of reactor is UF₄ fluorinated?','A fluidized bed reactor.']
 ]},
 {h:'Production of uranium metal', k:[
  '`UF₆ + H₂ → UF₄ + 2HF`',
  '`UF₄ + 2Ca → U + 2CaF₂` (or Mg) — group IIA metals are excellent reducing agents.'],
  qs:[
  ['Write the reactions to produce uranium metal from UF₆.','UF₆ + H₂ → UF₄ + 2HF; UF₄ + 2Ca → U + 2CaF₂ (Mg can also be used).'],
  ['Why are Ca or Mg used to reduce UF₄?','They are active group IIA metals and excellent reducing agents.']
 ]}
]},
{n:5, title:'UO₂ from UF₆ & Summary Matrix', parts:[
 {h:'Conversion of enriched UF₆ to UO₂', k:['`UF₆ + 2H₂O + H₂ → UO₂ + 6HF`'],
  qs:[
  ['Write the reaction producing UO₂ from UF₆.','UF₆(g) + 2H₂O(g) + H₂(g) → UO₂(s) + 6HF(g).']
 ]},
 {h:'Summary matrix of stages', k:[
  '1. Acid leaching → uranyl sulfate complex. 1. Amine extraction → purified uranyl solvate. 1. Yellowcake prep (NH₃, heat) → U₃O₈.',
  '2. Hydro-reduction → UO₂; 2. Hydrofluorination → UF₄ (green salt); 2. Fluorination → UF₆.',
  '3. Enrichment (centrifuge/diffusion) → enriched UF₆.',
  '4. Fuel reduction → ceramic UO₂ pellets; 4. Metal synthesis → pure U metal.'],
  qs:[
  ['Match: what is the output of hydrofluorination?','Green salt — UF₄.'],
  ['Which reagents are used in yellowcake preparation?','NH₃ and heat (precipitate ammonium diuranate then calcine to U₃O₈).'],
  {m:'In the summary matrix, enrichment is achieved by:',o:['Chemical reduction','Physical mass separation of ²³⁵UF₆ and ²³⁸UF₆','Solvent extraction','Ion exchange'],c:1}
 ]}
]},
{n:6, title:'Fuel Pellets, Rods & Assemblies', parts:[
 {h:'From powder to assembly', k:[
  'Pressed UO₂ → **sintered** at **> 1400 °C** → ceramic pellets.',
  'Pellets in **Zr alloy or stainless steel** tubes, sealed in **helium** → fuel rods.',
  'Rods grouped into **fuel assemblies**.',
  'PWR rod: **~1 inch diameter, ~4 m long**; **179–264 rods** per assembly; **121–193 assemblies** per core.'],
  qs:[
  ['At what temperature are UO₂ pellets sintered?','Over 1400 °C.'],
  ['In what atmosphere are fuel rods sealed?','Helium.'],
  ['Give typical PWR fuel rod dimensions.','About 1 inch diameter and 4 m long.'],
  ['How many rods per PWR assembly and assemblies per PWR core?','179–264 rods per assembly; 121–193 assemblies per core.']
 ]}
]},
{n:7, title:'Plutonium Production', parts:[
 {h:'Steps to obtain plutonium', k:[
  'From dedicated production reactors or as by-product of power/research reactors.',
  '**Uranium irradiation**: U absorbs neutrons → heavier elements → Pu.',
  '**Spent fuel**: mixture of remaining U, new Pu and waste.',
  '**Chemical extraction** by **PUREX** (Plutonium Uranium Reduction Extraction) using solvents.',
  'Electro-refined Pu ring: purity **> 99.96%**, **5.3 kg**, ~11 cm diameter (one bomb core).'],
  qs:[
  ['Outline the three steps of plutonium production.','Uranium irradiation in a reactor (neutron absorption → Pu); removal of spent fuel (U + Pu + waste); chemical extraction by PUREX.'],
  ['What does PUREX stand for?','Plutonium Uranium Reduction Extraction.'],
  ['Describe the high-purity plutonium ring.','Electro-refined Pu metal, purity > 99.96%, mass 5.3 kg (enough for one bomb core), ~11 cm diameter.']
 ]}
]}
]});
