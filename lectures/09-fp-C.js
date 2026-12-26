LECTURES.push({
id:'fp-c', title:'Fission Product Behavior (C) — Fission Gas Swelling', ar:'سلوك نواتج الانشطار — الجزء C (انتفاخ الغازات الانشطارية)',
file:'C_Fission_product_behavior_in_nuclear_fuel.pdf',
slides:[
{n:1, title:'Outline & Swelling Due to Fission Gas', parts:[
 {h:'Chapter topics', k:['Swelling due to fission gas • swelling due to gas bubbles & overall gas balance • growth of stationary bubbles • bubble growth by coalescence.'],
  qs:[
  ['List the topics covered under fission gas swelling.','Swelling due to fission gas; swelling due to gas bubbles and overall gas balance; growth of stationary bubbles; bubble growth by coalescence.']
 ]},
 {h:'Why fission gas swelling matters', k:[
  'Fission gases **Xe & Kr always precipitate as bubbles** → occupy more volume → swelling.',
  'Effects: promotes **fuel-cladding contact** (↑ cladding stress); **lowers fuel thermal conductivity** → higher fuel temperature.'],
  qs:[
  ['Which fission gases cause swelling and in what form?','Xe and Kr — they always precipitate as bubbles.'],
  ['State two effects of fission gas swelling on fuel performance.','(1) Promotes fuel-cladding contact, increasing cladding stresses; (2) lowers fuel thermal conductivity (gas is a poor conductor) → higher fuel temperatures.'],
  {t:'Gas bubbles increase the thermal conductivity of the fuel.',v:false,a:'Gas lowers thermal conductivity.'}
 ]}
]},
{n:2, title:'Phenomena Governing Fission Gas Behavior', parts:[
 {h:'List of phenomena', k:[
  'Production by fission (rate and total amount at t_irr).',
  '**Nucleation** of bubbles; **growth** by migration of gas atoms to bubbles; **re-solution** of gas atoms.',
  '**Migration** of bubbles: random walk (no force) or driven by **thermal gradient** / stress gradients (dislocations, GBs).',
  '**Coalescence** of moving bubbles; interaction with crystal defects.',
  '**Release**: to external surface (central void, cracks) when GB bubbles **interlink**.',
  'Release by **direct flight (recoil & knock-out)** — small.'],
  qs:[
  ['List at least six phenomena that govern fission gas behavior.','Production by fission; bubble nucleation; growth by gas atom migration to bubbles; re-solution of gas atoms; bubble migration; coalescence of moving bubbles; interaction with crystal defects; release to free surfaces; release by recoil/knock-out.'],
  ['How can bubbles migrate in the fuel?','By random walk in the absence of a force, or driven by thermal gradients or stress gradients imposed by dislocations or grain boundaries.'],
  ['How does fission gas reach external surfaces from grain boundaries?','When grain-boundary bubbles become large enough they interlink and release gas to the external surface (central void or cracks).'],
  {t:'Release by recoil and knock-out is the dominant release mode.',v:false,a:'This mode of release is small.'},
  ['What is "re-solution"?','The return of gas atoms from inside a bubble back into the fuel matrix (e.g. knocked out by fission fragments).']
 ]}
]},
{n:3, title:'Quantities to Determine & Governing Variables', parts:[
 {h:'Quantities required (vs position & t_irr)', k:[
  'Concentration of gas **dissolved** in matrix.',
  'Number of bubbles per size range in the **matrix**, on **dislocation lines**, on **grain boundaries**.',
  'Amount of gas **released**.'],
  qs:[
  ['What quantities must be determined in a fission gas model?','Dissolved gas concentration; number of bubbles of each size in the matrix, on dislocations and on grain boundaries; and the amount of gas released.']
 ]},
 {h:'Variables governing FP behavior', k:[
  '**Temperature** & temperature gradient; **matrix stress** & stress gradient; **t_irr / burn-up**.',
  '**Fuel properties**: vapor pressure, surface/bulk diffusion coefficients, creep strength.',
  '**Gas properties**: yields, diffusion coefficients.',
  '**Microstructure**: dislocation density, grain size, restructuring, cracks.',
  '**Condition of fuel element** (temperature profile & stress state).'],
  qs:[
  ['List the variables that govern fission product behavior.','Temperature & its gradient; matrix stress & its gradient; irradiation time/burn-up; fuel properties; fission gas properties; fuel microstructure; condition of the fuel element.'],
  ['Which microstructural features affect fission gas behavior?','Dislocation density, grain size, restructuring and crack pattern.']
 ]}
]},
{n:4, title:'Fission Yields of Xe and Kr', parts:[
 {h:'Yield table', k:['Table of Xe and Kr isotope yields for U-235 and Pu-239; short-lived isotope yields are **cumulative** up to that isotope (marked †).','Total stable yields: ²³⁵U — Kr 2.8%, Xe 20.4%; ²³⁹Pu — Kr 1.7%, Xe 23.2%. **Total stable fission gas ≈ 25% (0.25 atoms per fission)**, mostly xenon.'],
  qs:[
  ['For short-lived isotopes in the Xe/Kr yield table, what kind of yield is given?','Cumulative yields up to the particular isotope.'],
  ['What is the total yield of stable fission gas, and which gas dominates?','About 25% (0.25 gas atoms per fission); xenon dominates (about 20% for ²³⁵U against 2.8% for Kr).']
 ]}
]},
{n:5, title:'Common Formulas (i) EOS & (ii) Force Balance', parts:[
 {h:'(i) Xe equation of state (Van der Waals)', k:[
  '`p (1/ρ_g − B) = kT`',
  'ρ_g = gas molecular density; **B = 85 Å³/atom** reflects short-range repulsion between Xe atoms.'],
  qs:[
  ['Write the equation of state for Xe in bubbles.','p(1/ρ_g − B) = kT (Van der Waals type).'],
  ['What does coefficient B represent and what is its value?','Short-ranged repulsive forces in the interatomic potential between Xe atoms; B ≈ 85 Å³/atom.']
 ]},
 {h:'(ii) Mechanical force balance on a bubble', k:[
  '`p = 2γ/R + σ_rr(R)`',
  'γ = surface tension of solid (**~1000 dynes/cm in UO₂**); at equilibrium σ_rr(R) = bulk hydrostatic stress.'],
  qs:[
  ['Write the mechanical force balance on a bubble.','p = 2γ/R + σ_rr(R).'],
  {m:'Surface tension of UO₂ used in bubble models is about:',o:['10 dynes/cm','100 dynes/cm','1000 dynes/cm','10⁵ dynes/cm'],c:2},
  ['For a stress-free solid, what is the gas pressure in a bubble of radius R?','p = 2γ/R.'],
  ['Practice: p in a 10 nm-radius bubble in stress-free UO₂ (γ = 1 J/m²)?','p = 2γ/R = 2×1/10⁻⁸ = 2×10⁸ Pa = 200 MPa.']
 ]}
]},
{n:6, title:'(iii) Number of Gas Atoms in a Bubble', parts:[
 {h:'Gas density in bubbles', k:[
  'Combining EOS and force balance: `1/ρ_g = B + [(2γ/kT)(1/R) + σ/kT]⁻¹`.',
  'Stress-free: `1/ρ_g = B + (kT/2γ) R`. Assume kT/2γ ≈ 1 Å.',
  '**Small bubbles (R < 10 Å)**: 1/ρ_g ≈ 85 Å³/atom (dense gas).',
  '**Large bubbles (R > 1000 Å)**: 1/ρ_g ≈ (kT/2γ)R ≈ R Å³/atom (perfect gas limit).'],
  qs:[
  ['Write 1/ρ_g for a bubble in a stress-free solid.','1/ρ_g = B + (kT/2γ)·R.'],
  ['What is 1/ρ_g for small bubbles (R < 10 Å)?','≈ B = 85 Å³/atom (dense gas).'],
  ['What is 1/ρ_g for large bubbles (R > 1000 Å)?','≈ (kT/2γ)R ≈ R Å³/atom — the perfect (ideal) gas limit.'],
  {m:'Large bubbles behave like:',o:['A dense van der Waals gas','An ideal (perfect) gas','A solid','A liquid'],c:1}
 ]}
]}
]});
