LECTURES.push({
id:'rad-a', title:'Radiation Effects on Nuclear Materials (A)', ar:'تأثيرات الإشعاع على المواد النووية — الجزء A',
file:'A_Radiation_Effects_on_Nuclear_Materials.pdf',
slides:[
{n:1, title:'Requirements of Core Structural Materials & dpa', parts:[
 {h:'What core structural materials must do', k:[
  'Retain functionality → maintain **integrity of fuel rods & assemblies**.',
  'Prevent **release of radioactive materials** from fuel to coolant.',
  'Maintain **mechanical properties** and **dimensional stability**.'],
  qs:[
  ['State three requirements of core structural materials under irradiation.','Retain functionality to maintain fuel rod/assembly integrity; prevent release of radioactive material to the coolant; maintain mechanical properties and dimensional stability.']
 ]},
 {h:'Displacements per atom (dpa)', k:[
  '**dpa** = number of times an atom is displaced from its lattice site by collisions.',
  'LWR cladding at **40 GWd/tU** ≈ **20 dpa**.',
  'Future fast reactors: **150–200 dpa**.'],
  qs:[
  ['Define dpa.','Displacements per atom — the number of times an atom is displaced from its normal lattice site by atomic collision processes.'],
  ['What does "20 dpa" mean for LWR cladding?','On average, each atom has been displaced from its lattice site 20 times (at ~40 GWd/tU burn-up).'],
  {m:'Expected dpa in future fast reactor systems:',o:['~1 dpa','~20 dpa','150–200 dpa','> 10,000 dpa'],c:2}
 ]}
]},
{n:2, title:'Basic Nature of Radiation Damage', parts:[
 {h:'Displacement cascades', k:[
  'Energetic particle (neutron, fission fragment) hits an atom → **primary knock-on atom (PKA)** → further collisions → **cascade**.',
  'Fission neutron ~**2 MeV**; displacement threshold ~**20–40 eV** → **~50,000** displaced atoms per cascade.',
  '**90–99%** recombine; the remaining stable defects = **radiation damage**.'],
  qs:[
  ['What is a primary knock-on atom (PKA)?','The first lattice atom struck by an energetic particle (e.g. neutron) and knocked out of its lattice position, which then causes further collisions.'],
  ['What is the threshold displacement energy in metals?','About 20–40 eV.'],
  ['How many atoms are displaced in a typical cascade from a 2 MeV neutron?','About 50,000.'],
  {m:'What fraction of displaced atoms recombine in most metals?',o:['1–10%','30–50%','90–99%','100%'],c:2},
  ['What actually constitutes radiation damage?','The remaining non-correctly but stably sited defects and microstructural rearrangements (after recombination).']
 ]}
]},
{n:3, title:'Macroscopic Effects of Radiation Damage', parts:[
 {h:'Embrittlement, growth & swelling', k:[
  'Main effects: **embrittlement, growth & swelling, creep, phase transitions**.',
  '**Embrittlement**: e.g. **BCC ferritic steels** — point defects make the material less plastic.',
  '**Swelling**: common in **fcc austenitic steels & Ni alloys** (vacancies form volume clusters).',
  '**Growth**: in **Zr, U, graphite** → different dimensional changes in different directions.'],
  qs:[
  ['List the most important macroscopic effects of radiation damage.','Embrittlement, radiation-induced growth and swelling, irradiation creep, and phase transitions (plus gas production/transmutation).'],
  {m:'Swelling by vacancy clustering is common in:',o:['BCC ferritic steels','FCC austenitic steels and Ni alloys','Zirconium','Graphite only'],c:1},
  ['Which materials show radiation-induced growth?','Zirconium, uranium and graphite (anisotropic — different changes in different directions).'],
  ['How can growth and swelling affect reactor operation?','They change component geometry and can complicate coolant flow and control rod movement.']
 ]},
 {h:'Creep, phase transitions, gas production', k:[
  '**Irradiation creep**: permanent deformation from defects oriented relative to applied stress; does not recover when stress removed.',
  '**Phase transitions**: may reduce (or increase) resistance; or **homogenize** multiphase structure by cascade mixing.',
  'Fast neutrons → He & H via **(n,α)** and **(n,p)** → bubbles → voids & swelling.',
  '**Transmutation** changes elemental composition.'],
  qs:[
  ['Define irradiation creep.','Permanent deformation caused by the evolution of irradiation-induced defects depending on their orientation to an applied stress; the material does not return to its original dimensions after removing the stress.'],
  ['Which reactions produce helium and hydrogen in materials?','(n,α) and (n,p) reactions.'],
  ['What is neutron-induced transmutation?','The change of an element into another due to neutron absorption, altering composition and properties.'],
  {t:'Irradiation can homogenize a multi-phase structure through atom mixing in cascades.',v:true}
 ]}
]},
{n:4, title:'Enhancing Radiation Resistance; Zr & Steels', parts:[
 {h:'Means to enhance radiation resistance', k:[
  'Stabilize displaced atoms/vacancies by **sinks** (grain boundaries etc.) that capture migrating defects.',
  'Options: **grain size & orientation, trace elements, introduced sinks, dispersed strengthening precipitates**.',
  'Fuel cladding faces the most extreme T, pressure and radiation.'],
  qs:[
  ['How can radiation resistance of materials be improved?','By introducing sinks (e.g. grain boundaries) to capture migrating defects; adjusting grain size and orientation, trace elements, introduced sinks and dispersed strengthening precipitates.'],
  ['Which component is exposed to the most extreme conditions?','The fuel cladding.']
 ]},
 {h:'Zirconium alloys & stainless steels', k:[
  'Zr: low capture cross section, good corrosion & mechanical properties; alloyed with **Sn, Nb, Fe, Cr ≤ 1.5%** (this lecture).',
  'Fast reactor components: up to **750 °C** and **≥ 100 dpa** → only special stainless steels.',
  'Trend: **non-swelling ferritic-martensitic** steels with **yttrium oxide** dispersion.'],
  qs:[
  ['What conditions do fast reactor core components face?','High temperatures (up to 750 °C) and neutron irradiation ≥ 100 dpa.'],
  ['What is the challenge for stainless steels in the future?','Use as fuel cladding and assembly components in liquid-metal cooled fast reactors.']
 ]}
]},
{n:5, title:'Fusion Materials; Graphite & SiC Damage', parts:[
 {h:'Fusion materials', k:[
  'Need high T, very high displacement damage tolerance, low activation.',
  'Candidates: **ferritic-martensitic steels, vanadium alloys, SiC composites**.'],
  qs:[
  ['Name three candidate materials for fusion plants.','Ferritic-martensitic steels, vanadium alloys and silicon carbide composites.'],
  ['What three requirements must fusion materials meet?','Withstand high temperatures, tolerate extremely high displacement damage, and produce low-activity by-products.']
 ]},
 {h:'Graphite damage', k:['Layered planar structure (layers = **graphene**). Cascade → vacancies & interstitials → rearrange into **interstitial loops and vacancy loops** → dimensional changes.'],
  qs:[
  ['What are the individual layers of graphite called?','Graphene.'],
  ['Describe radiation damage in graphite.','Displacement cascades create vacancies and interstitials, which rearrange into interstitial and vacancy loops, causing dimensional changes.']
 ]},
 {h:'SiC damage vs temperature', k:[
  'SiC/C or SiC/SiC: structural (fusion & advanced fission), fuel cladding.',
  '**Amorphization**: up to ~**200 °C**.',
  '**Point defect swelling**: **200–1000 °C**.',
  '**Void swelling**: **above 1000 °C**.'],
  qs:[
  ['Give the three types of radiation damage in SiC with their temperature ranges.','Amorphization (up to ~200 °C); point defect swelling (200–1000 °C); void swelling (above 1000 °C).'],
  {m:'Void swelling in SiC occurs:',o:['Below 200 °C','200–1000 °C','Above 1000 °C','At all temperatures'],c:2}
 ]}
]},
{n:6, title:'LWR Components: Pressure Vessel & Cladding', parts:[
 {h:'Pressure vessel', k:[
  'Low alloy steel, inside clad with **austenitic steel** (against corrosion).',
  'Damage: displacement damage + irradiation-induced **nano-precipitates of Cu and Mn** → **hardening and embrittlement**.'],
  qs:[
  ['What is an LWR pressure vessel made of?','Low alloy steel, internally clad with austenitic steel for corrosion protection.'],
  ['What causes radiation damage of LWR pressure vessels?','Displacement damage and irradiation-induced nano-precipitates (Cu, Mn clusters) that cause hardening and embrittlement.'],
  {m:'Which nano-precipitates embrittle LWR vessel steels?',o:['Cr and Ni','Cu and Mn','Y and Ti','W and Mo'],c:1}
 ]},
 {h:'Cladding', k:[
  'Most exposed to irradiation. Zr: dislocation loops → hardening, lower ductility, accelerated creep, growth.',
  'Vacancy and interstitial loops equally common; GBs = preferred sinks for interstitials (irradiated 700 K, 1.1×10²⁵ n/m²).'],
  qs:[
  ['Why are claddings particularly susceptible to irradiation damage?','They are the structural parts most exposed to irradiation.'],
  ['What effects result from dislocation loops in irradiated Zr cladding?','Hardening, lower ductility, accelerated creep, and growth.']
 ]}
]},
{n:7, title:'Radiation Damage in Advanced Reactors', parts:[
 {h:'LWR vs fast reactor damage', k:[
  'LWR damage: **RPV embrittlement**, dimensional stability of fuel components, **radiation-induced segregation**, **irradiation-assisted stress corrosion cracking**.',
  'Fast reactors (higher irradiation): vessel embrittlement, **swelling, irradiation creep**; **He voids & bubbles** → creep.'],
  qs:[
  ['List the main irradiation damage issues in current LWRs.','Embrittlement of the RPV, dimensional stability of fuel element components, radiation-induced segregation and irradiation-assisted stress corrosion cracking.'],
  ['What damage is important in fast reactors?','Vessel embrittlement, swelling and irradiation creep; helium voids and bubbles are a major cause of creep.']
 ]},
 {h:'Pressure vessels & internals of advanced reactors', k:[
  'RPV candidate: **modified 9Cr-1Mo steel** — irradiation ↑ hardening, ↓ ductility.',
  'Internals: high fast flux + high T → **phase instabilities, void swelling, irradiation creep, mechanical property changes**; He-induced swelling at long exposure.'],
  qs:[
  ['What is the primary candidate pressure vessel steel for advanced reactors?','Modified 9Cr-1Mo steel.'],
  ['What did irradiation tests show for 9Cr-1Mo steel?','Hardening increases and ductility decreases.'],
  ['List the effects of high fast-neutron flux on advanced reactor internals.','Phase instabilities, void swelling, irradiation creep and changes in mechanical properties (plus helium-induced swelling at long high-T exposure).']
 ]}
]},
{n:8, title:'Cladding Swelling Example & Ceramic Components (HTR)', parts:[
 {h:'HTR coated fuel particle', k:[
  'Fuel kernel surrounded by **porous graphite (buffer)** layer → absorbs radiation damage & gives space for fission gas.',
  'Then **dense pyrolytic carbon**, **SiC layer**, **outer dense pyrolytic carbon** (TRISO).',
  'Graphite damage: **swelling and irradiation creep** → must be considered in design.'],
  qs:[
  ['Describe the layers of an HTR fuel particle from inside out.','Fuel kernel → porous graphite buffer → dense pyrolytic carbon → silicon carbide → outer dense pyrolytic carbon.'],
  ['What is the purpose of the porous graphite layer?','To absorb radiation damage and provide space for fission gases produced during irradiation.'],
  ['What damage mechanisms are known for graphite components?','Swelling and irradiation creep.']
 ]}
]}
]});
