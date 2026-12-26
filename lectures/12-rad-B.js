LECTURES.push({
id:'rad-b', title:'Radiation Damage (B) — Specific Effects', ar:'الضرر الإشعاعي — الجزء B (تأثيرات محددة، الفراغات، أشباه الموصلات، البوليمرات)',
file:'B_Radiation_damage.pdf',
slides:[
{n:1, title:'Mechanical Effects of Radiation', parts:[
 {h:'Mechanism', k:[
  'Radiation changes chemical, electrical, magnetic, mechanical, optical properties.',
  'Radiation destroys the well-defined lattice → **point defects** → changes hardness, ductility.',
  '**Amorphization**: crystalline → amorphous.',
  'Dislocations/defects **inhibit slip** → resistance to penetration & failure stress ↑, but **energy for fracture and permanent strain ↓**.'],
  qs:[
  ['What is the primary cause of mechanical radiation damage?','Point defects created in the crystal structure (displacement damage).'],
  ['Define amorphization.','The conversion of a crystalline material to an amorphous (non-ordered) structure by radiation.'],
  ['Explain why irradiated materials become harder but less ductile.','Radiation defects inhibit slip of atomic planes, so more stress is needed to deform (harder, stronger), but the energy for fracture and the permanent strain decrease (less ductile).']
 ]}
]},
{n:2, title:'Effects in Metals & Electrical Effects', parts:[
 {h:'Radiation effects in metals', k:[
  'Changes are **comparatively small** in metals.',
  '**Hardness and creep rate ↑**; **electrical & thermal conductivities ↓**; **ordered alloys become disordered**.',
  'Metals (shared valence electrons) **hardly affected by ionization**.'],
  qs:[
  ['List the radiation effects in metals.','Hardness and creep rate increase; electrical and thermal conductivities decrease; ordered alloys become disordered.'],
  ['Why are metals little affected by ionization?','Because of their shared (free) valence electrons.'],
  {t:'Irradiation increases the electrical conductivity of metals.',v:false,a:'Conductivity decreases.'}
 ]},
 {h:'Electrical effects', k:[
  'Indirectly ionizing radiation (neutrons, photons) damage mechanisms: **atomic displacements** (key in **metals**) and **molecular-level changes** (key in **nonmetals**).',
  'Both important for **semiconductors and insulators**.'],
  qs:[
  ['What are the two primary damage mechanisms from indirectly ionizing radiation?','Atomic displacements producing lattice defects (key in metals) and changes at the molecular level (key in nonmetals).'],
  ['For which components are both mechanisms important?','Electrical components such as semiconductors and insulators.']
 ]}
]},
{n:3, title:'Irradiation-Induced Voids and Bubbles', parts:[
 {h:'Voids & bubbles', pg:'2–3', k:[
  'Voids → **volumetric swelling**; can cause **tens of percent** volume increase.',
  'A void = **empty cavity**; bubble mechanics are more complicated.',
  'Insoluble gases (He) formed by **transmutation** → bubbles alter properties.',
  'Fast & thermal reactors make He; **fusion first wall** susceptible due to plasma gas loading.',
  'Micrographs: voids in **stainless steel, aluminum, magnesium**.'],
  qs:[
  ['Why are voids important for reactor design?','They cause volumetric swelling of tens of percent, giving large dimensional changes that are very hard to accommodate in design.'],
  ['What is the difference between a void and a bubble?','A void is essentially an empty cavity; a bubble contains gas (e.g. He) — bubble mechanics are more complicated.'],
  ['Why is the fusion first wall susceptible to bubble formation?','Due to the high gas loading from reaction products in the plasma.']
 ]}
]},
{n:4, title:'Temperature Dependence of Void Swelling', parts:[
 {h:'Swelling peak at intermediate temperature', pg:'3–4', k:[
  'Swelling shows a **peak at intermediate temperature** (e.g. Ni at 5×10¹⁹ n/cm²).',
  '**Low T**: vacancies practically **immobile** → low swelling.',
  '**High T**: **loss of supersaturation** — vacancy emission from voids balances the irradiation-driven influx → swelling suppressed.'],
  qs:[
  ['Describe the temperature dependence of void swelling.','Swelling is low at low and high temperatures and peaks at intermediate temperatures.'],
  ['Why is swelling low at low temperatures?','Low defect mobility — vacancies are practically immobile.'],
  ['Why is swelling low at high temperatures?','Loss of vacancy supersaturation — thermal emission of vacancies from voids counterbalances the net irradiation-driven vacancy influx.'],
  {m:'Void growth at low temperature is limited by:',o:['Loss of supersaturation','Low defect mobility','Helium shortage','Phase transformation'],c:1}
 ]},
 {h:'Example: PWR baffle bolt', k:[
  'Cold-worked **316 SS** baffle bolt: **head** closest to core (highest dose) but in coolant → **lowest T → no voids**.',
  '**Gamma heating** raised T above coolant (~320 °C) along bolt → **largest voids at top shank** (highest T).',
  'Shows the **dominant influence of temperature**.'],
  qs:[
  ['In the PWR baffle bolt example, why did the head show no voids despite the highest dose?','It was exposed to the coolant, so it had the lowest temperature.'],
  ['What caused the temperature in the bolt shank to exceed the coolant temperature?','Gamma heating.'],
  ['What does the baffle bolt example demonstrate?','That temperature has the dominant influence on void swelling.']
 ]}
]},
{n:5, title:'Void Lattices', parts:[
 {h:'Self-organized void arrays', k:[
  'Voids can organize in **periodic arrays (lattices)**.',
  'Examples: bcc **Nb** (8.5 MeV Ta⁺, 300 dpa, 800 °C); **Mo** (2 MeV N⁺, 100 dpa, 870 °C).',
  'Much easier in **bcc** than fcc (but seen in Ni, Al, SS).',
  'A form of **self-organization** in response to external stimuli.'],
  qs:[
  ['What is a void lattice?','A periodic array of voids formed in a metal under irradiation — a form of self-organization.'],
  {m:'Void lattices form most easily in:',o:['FCC metals','BCC metals','HCP metals','Amorphous metals'],c:1},
  ['Give an example of a void lattice observation.','bcc Nb irradiated with 8.5 MeV Ta⁺ to 300 dpa at 800 °C (or Mo with 2 MeV N⁺ to 100 dpa at 870 °C).']
 ]}
]},
{n:6, title:'Conditions for Ordered Defect Structures', parts:[
 {h:'Four conditions', k:[
  '1. **Agglomeration of vacancies** into clusters during cascade cooling.',
  '2. **Dislocation bias** for preferential absorption of interstitials.',
  '3. **Asymmetry** in production and diffusion of mobile point defects.',
  '4. Some **anisotropy** in evolution of clustered defects.'],
  qs:[
  ['List the four conditions for ordered defect structures (e.g. void lattices) to form.','(1) Vacancy agglomeration into clusters during cascade cooling; (2) dislocation bias toward interstitial absorption; (3) asymmetry in production and diffusion of mobile point defects; (4) some anisotropy in clustered defect evolution.'],
  {t:'Dislocations preferentially absorb vacancies over interstitials.',v:false,a:'They have a bias toward interstitials.'}
 ]}
]},
{n:7, title:'Helium Production & Ion Irradiation of Nonmetals', parts:[
 {h:'Helium production', pg:'6', k:[
  'He production is governed by **boron and nickel** contents: `¹⁰B(n,α)⁷Li` and `⁵⁸Ni(n,γ)⁵⁹Ni(n,α)⁵⁶Fe`.',
  'Ni in stainless steel: **smaller but sustained** He source at high dose.',
  '**Thermal reactors** produce more He at **low dose** → low-dose He swelling is a bigger problem in thermal than fast reactors.'],
  qs:[
  ['Which alloy constituents govern helium production in a reactor?','Boron and nickel.'],
  ['Write the He-producing reactions from boron and nickel.','¹⁰B(n,α)⁷Li; ⁵⁸Ni(n,γ)⁵⁹Ni(n,α)⁵⁶Fe.'],
  ['Why is low-dose helium swelling a greater problem in thermal reactors?','Thermal reactors produce greater amounts of helium at low dose and lower dose rate.']
 ]},
 {h:'Ion irradiation of nonmetals', k:[
  '**Ion implantation** produces nanocrystal precipitates near the surface.',
  'Example: **ZrSiO₄ (zircon)** with 800 keV Kr⁺ → decomposes into **ZrO₂ nanocrystals in amorphous SiO₂**.'],
  qs:[
  ['What happens to zircon (ZrSiO₄) irradiated with 800 keV Kr⁺ ions?','Radiation-induced phase decomposition into randomly oriented ZrO₂ nanocrystals in an amorphous SiO₂ matrix.'],
  ['What is ion implantation used for?','Producing nanocrystal precipitates embedded in the near-surface region of materials.']
 ]}
]},
{n:8, title:'Radiation Effects on Semiconductor Devices', parts:[
 {h:'Electron-hole pairs & device changes', pg:'7', k:[
  'Radiation creates **electron–hole pairs** (electron in conduction band, hole in valence band).',
  'Charge **build-up** changes operating conditions and life.',
  'Changes in **resistance, voltage, current, capacity, conductivity**.',
  '**Radiation-hard** devices (typically **MOSFETs**) used at nuclear sites.'],
  qs:[
  ['What does radiation create in semiconductors?','Electron–hole pairs: electrons in the conduction band and holes in the valence band.'],
  ['Which circuit parameters change due to irradiation?','Resistance, voltage, current, capacitance, conductivity.'],
  ['What devices are used in nuclear sites to resist radiation?','Radiation-hard electronic devices, typically MOSFETs.']
 ]},
 {h:'Examples', pg:'7–8', k:[
  'Ex.1: Co-60 γ, **1 Mrad (10 kGy)** at **10 Gy/h** on **30 V power MOSFETs** → threshold voltage shift limited to **−6 V** worst case.',
  'Ex.2: 2 MeV electrons & 70 MeV protons on **p⁺n diodes** (Ge/Si) → above **5×10¹⁵ e/cm²** both reverse & forward currents change.'],
  qs:[
  ['In the MOSFET irradiation test, what was the worst-case threshold voltage shift?','−6 V (Co-60, 1 Mrad at 10 Gy/h on 30 V power MOSFETs).'],
  ['Above what electron fluence did p⁺n diode currents change?','Above 5×10¹⁵ e/cm² — both reverse and forward currents changed.']
 ]}
]},
{n:9, title:'Radiation Effects on Polymers', parts:[
 {h:'Mechanism', k:[
  'Polymer = large molecule of repeating units (covalent bonds), e.g. polypropylene.',
  'High-energy radiation → reactive intermediates: **excited states, ions, free radicals** → new bond structures.',
  'Above binding energy → **ionization**; below → excited states → **free radicals**.',
  'Gamma → electrons by **Compton scattering**; neutrons → ionization by **recoil**.'],
  qs:[
  ['What reactive intermediates are formed when polymers are irradiated?','Excited states, ions and free radicals.'],
  ['How do gamma rays produce ionization in polymers?','By producing electrons through Compton scattering.']
 ]},
 {h:'Crosslinking vs chain scission', k:[
  '**Crosslinking** → ↓ elongation, ↑ tensile strength, ↑ modulus.',
  '**Chain scission** → brittleness, fracture, **gas generation**, sometimes depolymerization to liquid.',
  'In **air**: oxygen → oxygenated species, discoloration, MW degradation at much lower doses.',
  '**H₂ release** proportional to dose.'],
  qs:[
  ['What are the two main outcomes of polymer irradiation?','Crosslinking and chain scission.'],
  ['What are the effects of crosslinking?','Decreased elongation, increased tensile strength, increased modulus.'],
  ['What are the effects of chain scission?','Brittleness, fracturing, gas generation, and sometimes depolymerization back to a liquid.'],
  {m:'The amount of H₂ released from irradiated polyethylene is:',o:['Independent of dose','Proportional to dose','Inversely proportional to dose','Zero'],c:1},
  ['How does air affect polymer radiation damage?','Oxygen reacts strongly → oxygenated species, discoloration and molecular weight degradation at much lower doses.']
 ]}
]}
]});
