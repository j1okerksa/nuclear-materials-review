LECTURES.push({
id:'mat-a', title:'Materials in Reactors (A)', ar:'المواد في المفاعلات — الجزء A (المتطلبات والمهدئات)',
file:'A_Materials_in_reactors.pdf',
slides:[
{n:1, title:'Main Materials & General Requirements', parts:[
 {h:'The main materials in reactors', k:[
  '**Moderator**: graphite, water, heavy water, light water.',
  '**Coolant**: water, liquid metal, molten salts, gas.',
  '**Cladding**: alloys containing Al, Mg, Zr, Be, C.',
  '**Control rods**: B, Hf, Cd, Ag, Gd.',
  '**Fuel**: solid, fluid, gas.'],
  qs:[
  ['List the five main categories of materials in a nuclear reactor.','Moderator, coolant, cladding, control rods and fuel.'],
  ['Which elements appear in cladding alloys?','Al, Mg, Zr, Be, C.'],
  ['Name five control rod elements.','B, Hf, Cd, Ag, Gd.'],
  {m:'Which of these is NOT listed as a coolant type?',o:['Molten salts','Liquid metal','Graphite','Gas'],c:2}
 ]},
 {h:'General requirements of reactor materials', k:[
  'Mechanical & thermophysical: **creep resistance, tensile strength, fracture toughness after ageing**.',
  'Chemical compatibility, corrosion resistance.',
  'Availability, cost of fabrication, joining technology.',
  'Safety & waste disposal → **reduced activation materials**.',
  'Nuclear properties (**neutron economy** for claddings).'],
  qs:[
  ['State the general requirements for materials used in nuclear reactors.','Good mechanical/thermophysical properties (creep resistance, tensile strength, fracture toughness after ageing); chemical compatibility & corrosion resistance; availability, fabrication cost, joining technology; safety & waste disposal (reduced activation); nuclear properties (neutron economy).'],
  ['What does "reduced activation materials" relate to?','Safety and waste disposal aspects — materials that become less radioactive under irradiation.'],
  {m:'"Neutron economy" is a requirement mainly for:',o:['Turbine blades','Claddings','Concrete shields','Steam generator'],c:1}
 ]}
]},
{n:2, title:'Temperature Classification & Key Elements', parts:[
 {h:'Classification by maximum allowable temperature', k:[
  '**Low (300–600 °C)**: austenitic steels, ferritic/martensitic steels, ODS alloys.',
  '**Intermediate (600–800 °C)**: traditional & modified austenitic steels, ODS F/M steels, Fe- or Ni-based super-alloys, refractory alloys.',
  '**High (> 800 °C)**: Ni-based alloys, advanced ODS & refractory systems, ceramics (SiC composites), graphite and C-C composites.',
  '**ODS** = Oxide Dispersion-Strengthened.'],
  qs:[
  ['What does ODS stand for?','Oxide Dispersion-Strengthened.'],
  ['Give the three temperature ranges for classifying reactor materials.','Low 300–600 °C; Intermediate 600–800 °C; High > 800 °C.'],
  {m:'SiC composites, graphite and carbon-carbon composites belong to which temperature range?',o:['Low (300–600 °C)','Intermediate (600–800 °C)','High (> 800 °C)','None'],c:2},
  {m:'Austenitic and ferritic/martensitic steels and ODS alloys are classified as:',o:['Low temperature','Intermediate','High','Cryogenic'],c:0}
 ]},
 {h:'Key elements used in fission reactors', k:[
  '**U, Pu, Th**: fissionable/fertile; used as alloy, ceramic or **cermet** (ceramic + metal).',
  '**Al, Mg, Zr, Be, C**: low thermal-neutron capture cross section → cladding for thermal reactors; C and Be also moderators/reflectors.',
  '**Nb, Mo, Ta, V, W**: refractory metals suitable for **fast reactors**.',
  '**Na, Na-K, Li-7, Bi, Pb, Cs**: liquid metals for heat transfer; Bi also as solvent for U in LMR.',
  '**Steels (Fe, Ni, Cr, Mn)**: mild steels for pressure vessels → ferritic steels for core structure.',
  '**B, Hf, Cd, Ag**: very high absorption → control rods.',
  '**Organic coolants**: hydrocarbons for high temperature **without high pressure**.'],
  qs:[
  ['What is a cermet?','A ceramic + metal composite.'],
  ['Why are Al, Mg, Zr, Be and C used for cladding in thermal reactors?','They have a low thermal neutron capture cross section.'],
  {m:'Which group are refractory metals with capture cross sections suitable for fast reactors?',o:['B, Hf, Cd, Ag','Nb, Mo, Ta, V, W','Na, K, Li, Bi','Al, Mg, Zr, Be'],c:1},
  ['Which liquid metal has been considered as a solvent for uranium in a liquid metal cooled reactor?','Bismuth (Bi).'],
  ['Why are organic coolants used?','They are hydrocarbons used where high temperature is required without high pressure.'],
  {t:'Carbon and beryllium can be used as moderators and reflectors.',v:true}
 ]}
]},
{n:3, title:'Moderators — Theory', parts:[
 {h:'Purpose and requirements of a moderator', k:[
  'Slow fast neutrons (**~2 MeV**) to thermal (**~0.025 eV**) **without absorbing** too many.',
  'Need **high scattering** cross section and **low absorption** cross section.',
  'Energy transfer is most efficient when target mass ≈ neutron mass → **lighter nuclei moderate better**.'],
  qs:[
  ['What are the two cross-section requirements for a good moderator?','High scattering cross section and low absorption cross section.'],
  ['Why is the mass of the target nucleus important for moderation?','Energy transfer per collision is most efficient when the target mass is closest to the neutron mass.'],
  {t:'In general, heavier nuclei are more effective moderators.',v:false,a:'Lighter nuclei are more effective.'}
 ]},
 {h:'Logarithmic energy decrement ξ and number of collisions', k:[
  'Mean log energy loss per collision: `ξ ≈ 6 / (3A + 2)` (A in amu), independent of neutron energy.',
  'Average number of collisions to thermalize: `c̄ = ln(E₀/kT) / ξ`.',
  'Values: H₂O ξ = 0.927 (19 collisions); D₂O 0.510 (35); He 0.427 (42); Be 0.207 (86); B 0.171 (105); C 0.158 (114).'],
  qs:[
  ['Write the approximate formula for ξ.','ξ ≈ 6/(3A+2), where A is the mass number (amu) of the nuclide.'],
  ['Calculate ξ for carbon (A = 12).','ξ ≈ 6/(3×12+2) = 6/38 ≈ 0.158.'],
  ['Write the formula for the average number of collisions needed to thermalize a neutron.','c̄ = ln(E₀/kT)/ξ.'],
  {m:'How many collisions does a neutron need to thermalize in H₂O?',o:['~19','~35','~114','~1000'],c:0},
  {m:'How many collisions in carbon (graphite)?',o:['19','35','86','114'],c:3}
 ]},
 {h:'Slowing-down power & moderating ratio', k:[
  '**Macroscopic slowing-down power** = ξΣₛ: how rapidly a neutron slows down (energy lost per collision × likelihood of collision).',
  '**Moderating ratio** = ξΣₛ / Σₐ: measure of the **suitability** of a material as a moderator.',
  'Moderating ratio: H₂O 62; **D₂O 4830**; He 51; Be 126; B 0.00086; C 216.',
  '**Helium** is a poor moderator: **low density** and cannot form denser compounds.'],
  qs:[
  ['Define the moderating ratio.','The ratio of the macroscopic slowing-down power (ξΣₛ) to the macroscopic absorption cross section (Σₐ); it measures the suitability of a material as a moderator.'],
  ['What does the macroscopic slowing-down power measure?','How rapidly a neutron slows down in a moderator — accounting for the energy lost per collision and the likelihood that a collision occurs.'],
  {m:'Which material has the highest moderating ratio?',o:['H₂O','D₂O','Carbon','Beryllium'],c:1,a:'D₂O ≈ 4830, because of its very low absorption.'},
  ['Why is boron useless as a moderator despite reasonable ξ?','Its moderating ratio is tiny (0.00086) because it absorbs neutrons strongly.'],
  ['Why is helium not a very good moderator?','Due to its low density and inability to form denser chemical compounds.'],
  ['Which material has the highest slowing-down power, and why is it not the best moderator overall?','H₂O (1.425) — but its absorption is relatively high, so its moderating ratio (62) is much lower than D₂O.']
 ]}
]},
{n:4, title:'Graphite (1) — Structure & Irradiation Growth', parts:[
 {h:'Graphite as a moderator', k:[
  'Used in **AGRs, VHTRs**; proposed as liner for the first wall in fusion reactors.',
  'Absorption so low → **little or no enrichment** needed.',
  'Hexagonal: **c = 6.71 Å, a = 2.46 Å**.'],
  qs:[
  ['In which reactors is graphite used as moderator (per this slide)?','AGRs and VHTRs (also proposed as first-wall liner in fusion reactors).'],
  ['Why may graphite-moderated reactors need little or no enrichment?','Because graphite neutron absorption is very low.'],
  ['Give the crystal structure and lattice parameters of graphite.','Hexagonal, c = 6.71 Å, a = 2.46 Å.']
 ]},
 {h:'Irradiation-induced dimensional change', k:[
  'Under irradiation: **c increases**, **a decreases**.',
  'Changes occur mostly at **constant volume**.',
  'Origin of growth: **interstitial dislocation loops**.'],
  qs:[
  ['How do the graphite lattice parameters change under irradiation?','The c parameter increases and the a parameter decreases (mostly at constant volume).'],
  {m:'The origin of irradiation growth in graphite is:',o:['Voids','Helium bubbles','Interstitial dislocation loops','Phase transformation'],c:2},
  {t:'Irradiation growth in graphite causes large volume increase.',v:false,a:'The changes mostly occur at constant volume.'}
 ]}
]},
{n:5, title:'Graphite (2) — Property Changes under Irradiation', parts:[
 {h:'Effects below 300 °C', k:[
  'Coefficient of thermal expansion changes: parallel to **c** 26 → 14 ×10⁻⁶ K⁻¹; parallel to **a** −1.25 → +1 ×10⁻⁶ K⁻¹.',
  '**Thermal resistance doubles**.',
  '**Strength, Young\'s modulus and creep rate all increase**; reactivity increases.'],
  qs:[
  ['How are graphite properties affected by irradiation below 300 °C?','CTE changes, thermal resistance doubles, strength, Young\'s modulus and creep rate increase, and the (chemical) reactivity increases.'],
  {m:'Under irradiation below 300 °C, graphite thermal resistance:',o:['Halves','Doubles','Unchanged','Drops to zero'],c:1}
 ]}
]},
{n:6, title:'Other Moderators: ZrH₂, Be, Liquid Moderators', parts:[
 {h:'Zirconium hydride (ZrH₂)', k:[
  'Density of H atoms can be **higher than in liquid** water.',
  'Good where core **weight and volume** must be minimized: polar regions, space systems, other planets.',
  'Very **brittle** but **dimensionally stable** under irradiation.'],
  qs:[
  ['Why are hydrides like ZrH₂ attractive as moderators?','Their hydrogen atom density can be higher than in liquid, so they minimize core weight and volume.'],
  ['Give applications for ZrH₂ moderated reactors.','Power plants for polar regions, space systems, other planets.'],
  ['State one drawback and one advantage of Zr hydrides.','Drawback: very brittle. Advantage: dimensionally stable under irradiation.']
 ]},
 {h:'Beryllium', k:['Low absorption, high melting temperature — but **poor ductility** and **very toxic**.'],
  qs:[
  ['Give the advantages and disadvantages of beryllium as a moderator.','Advantages: low absorption cross section, high melting temperature. Disadvantages: poor ductility and very toxic.']
 ]},
 {h:'Liquid moderators (H₂O, D₂O)', k:[
  'Also serve as coolants. CANDU uses D₂O.',
  'Typical conditions: **PWR 150 bar, 300 °C**; **BWR 80 bar, 280 °C**.',
  'H₂O: excellent moderating power but absorption needs **enriched U (2–3%)** → extra cost.',
  'D₂O: absorption so low → **no enrichment** needed.'],
  qs:[
  ['Give typical pressure and temperature for PWR and BWR water.','PWR: 150 bar, 300 °C. BWR: 80 bar, 280 °C.'],
  ['Why does light water require enriched uranium?','Its neutron absorption cross section is significant, so enrichment (2–3% U-235) is needed.'],
  ['What is the advantage of heavy water?','Its absorption cross section is so low that enrichment is not required.']
 ]},
 {h:'Radiolysis of water & H₂ addition', k:[
  'Radiolysis produces active species: **H₂, O₂, H₂O₂, H, OH, HO₂, HO₂⁻, O₂⁻, O, H⁺, OH⁻, e⁻**.',
  'They cause **stress-corrosion cracking** of stainless steel components.',
  'Remedy: **dissolve H₂ in the water** → suppresses decomposition and oxygen production.',
  'Reactions: `H₂ + OH → H₂O + H`, `H + O₂ → HO₂`, `H + HO₂ → H₂O₂`, `H + H₂O₂ → H₂O + OH`.'],
  qs:[
  ['What problem does radiolysis of water cause?','It generates many active species that can lead to stress-corrosion cracking of stainless-steel reactor components.'],
  ['Why is hydrogen dissolved in reactor water?','To suppress water decomposition and oxygen production by suppressing oxygen precursors.'],
  ['Write one reaction by which dissolved H₂ suppresses oxidizing species.','H₂ + OH → H₂O + H (others: H + O₂ → HO₂; H + HO₂ → H₂O₂; H + H₂O₂ → H₂O + OH).'],
  ['Name four radiolytic species of water.','e.g. H₂, O₂, H₂O₂, OH, H, HO₂, e⁻ (any four).']
 ]}
]}
]});
