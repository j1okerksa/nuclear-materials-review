LECTURES.push({
id:'mat-b', title:'Materials in Reactors (B)', ar:'المواد في المفاعلات — الجزء B (المبردات، الكسوة، قضبان التحكم)',
file:'B_Materials_in_reactors.pdf',
slides:[
{n:1, title:'Coolants — Water & Molten Metal', parts:[
 {h:'Definition & water coolant', k:[
  'Coolant removes heat from the core and transfers it to generators and the environment.',
  'Almost all plants are **LWRs** (ordinary water as coolant + moderator).',
  '**~1/3 BWRs** (phase change in reactor), **~2/3 PWRs** (higher pressure).',
  'Heavy water (CANDU): similar to water but much lower neutron capture → more thorough moderation.'],
  qs:[
  ['Define a reactor coolant.','A fluid used to remove heat from the reactor core and transfer it to electrical generators and the environment.'],
  {m:'Of current light water reactors, about what fraction are PWRs?',o:['1/3','1/2','2/3','All'],c:2},
  ['Why does heavy water allow more thorough moderation than light water?','Deuterium oxide has much lower neutron capture.']
 ]},
 {h:'Liquid metal coolants — pros & cons', k:[
  'First adapted for **nuclear submarines**.',
  'Advantages: **no pressurization** needed; much **higher power density**.',
  'Disadvantages: hard **inspection/repair** in opaque metal; **corrosion** and/or **activation products** depending on metal.'],
  qs:[
  ['Where were liquid-metal cooled reactors first used?','In nuclear submarines.'],
  ['List two advantages and two disadvantages of liquid metal coolants.','Advantages: reactor need not be pressurized (safety); much higher power density. Disadvantages: difficult inspection/repair in opaque molten metal; corrosion and/or radioactive activation products.']
 ]}
]},
{n:2, title:'Liquid Metals: Sodium & Lead', parts:[
 {h:'Sodium (Na)', k:['Abundant (NaCl in oceans); easy to obtain and work with; **prevents corrosion** of immersed parts.'],
  qs:[
  ['Why is sodium attractive as a coolant?','It is abundant, relatively easy to obtain and work with, and prevents corrosion on reactor parts immersed in it.']
 ]},
 {h:'Lead (Pb)', k:[
  'Heavy metal; **highest atomic number of the stable elements**.',
  'Excellent shielding; very high temperatures; mostly **transparent to neutrons** → coolant not activated.'],
  qs:[
  {m:'Which coolant has the highest atomic number of all stable elements?',o:['Sodium','Lead','Mercury','Bismuth'],c:1},
  ['Why does lead coolant not become radioactive?','Lead is mostly transparent to neutrons, so few neutrons are absorbed in it.']
 ]}
]},
{n:3, title:'Lead-Bismuth & Mercury', parts:[
 {h:'Lead-bismuth eutectic (Pb-Bi)', k:[
  '**44.5% Pb + 55.5% Bi**; used in the lead-cooled fast reactor (**Gen IV**).',
  'Melting point **123.5 °C** (pure Pb melts at **327 °C**); boiling point **1670 °C**.'],
  qs:[
  ['What is the composition of the Pb-Bi coolant?','44.5% lead and 55.5% bismuth.'],
  ['Compare the melting point of Pb-Bi with pure lead.','Pb-Bi melts at 123.5 °C; pure lead at 327 °C. (Pb-Bi boils at 1670 °C.)'],
  {m:'Pb-Bi coolant is part of which reactor initiative?',o:['Gen II','Gen III','Gen IV','Fusion'],c:2}
 ]},
 {h:'Mercury (Hg)', k:['Used in the **first fast reactor**; liquid at standard conditions; occurs mostly as **mercuric sulfide**.'],
  qs:[
  ['Which liquid metal coolant was used in the first fast reactor?','Mercury.']
 ]}
]},
{n:4, title:'Molten Salt & Gas Coolants', parts:[
 {h:'Molten salts: FLiBe & FLiNaK', k:[
  'Like metals: **low vapor pressure** at high T, and **less chemically reactive than sodium**.',
  '**FLiBe** = LiF + BeF₂: coolant and also moderator (light elements); served as fuel solvent in the MSR Experiment.',
  '**FLiNaK** = LiF-NaF-KF (46.5-11.5-42 mol%): candidate coolant for the **VHTR**.'],
  qs:[
  ['What advantage do molten salts share with liquid metals?','Low vapor pressure even at high temperatures (and they are less chemically reactive than sodium).'],
  ['What is FLiBe and what roles can it play?','A mixture of LiF and BeF₂; acts as coolant, can provide moderation (light elements), and served as a fuel solvent in the Molten-Salt Reactor Experiment.'],
  ['Give the composition of FLiNaK.','LiF-NaF-KF, 46.5-11.5-42 mol%.'],
  {m:'FLiNaK could be used as coolant in the:',o:['PWR','VHTR','CANDU','BWR'],c:1}
 ]},
 {h:'Gas coolants', k:[
  '**Helium** (VHTR): extremely **inert** chemically and nuclearly, but **low heat capacity** → rapid circulation needed.',
  'CO₂ in Magnox and AGR; nitrogen also used.',
  'Gases must be **pressurized** for sufficient density at high temperature.'],
  qs:[
  ['What is the main disadvantage of helium coolant?','Low heat capacity, requiring rapid circulation.'],
  ['Why must gas coolants be pressurized?','To achieve sufficient density at high temperatures.'],
  ['Problem 1: For a concept prioritizing chemical inertness, choose helium or water. Why?','Helium — it is extremely inert chemically and with respect to nuclear reactions (but needs rapid circulation due to low heat capacity).']
 ]}
]},
{n:5, title:'Cladding — Role & Specifications', parts:[
 {h:'Requirements of cladding', k:[
  'Isolate fuel from coolant; **low neutron absorption**; corrosion-resistant & compatible; **conduct heat well**.',
  'Melting point well above operating T; adequate **strength & ductility** (to withstand fuel swelling).',
  'High **stability under irradiation**; **low induced radioactivity**.',
  'Cladding performance (irradiation growth, corrosion) often **limits attainable burn-up**.',
  'Standard choices: **stainless steels (FBRs)**, **Zr alloys (thermal reactors)**.'],
  qs:[
  ['List at least six requirements of a fuel cladding.','Isolate fuel from coolant; low neutron absorption; corrosion resistance & compatibility with fuel/coolant; good heat conduction; melting point well above operating T; adequate strength and ductility (withstand swelling); high irradiation stability; low induced radioactivity.'],
  ['What factor often limits the attainable burn-up?','The cladding performance, especially irradiation growth and corrosion resistance.'],
  {m:'Standard cladding for fast breeder reactors is:',o:['Zircaloy','Stainless steel','Magnox','Aluminium'],c:1},
  ['Why does cladding need ductility?','To withstand fuel swelling.']
 ]}
]},
{n:6, title:'Austenitic Stainless Steels', parts:[
 {h:'Structure & composition', k:[
  'Primary phase: **austenite (γ-Fe), FCC**; alloys of **Cr and Ni** (sometimes Mn and N).',
  '**Type 302**: 18% Cr, 8% Ni. **Type 304**: 18–20% Cr, 8–10% Ni.'],
  qs:[
  ['What is the crystal structure of austenite?','Face-centered cubic (γ-Fe).'],
  ['Give the composition of Type 304 stainless steel.','18–20% Cr and 8–10% Ni.']
 ]},
 {h:'Use in FBRs and problems', k:[
  'Cladding of choice in **FBRs**: up to **100 dpa**; liquid metal at **250–700 °C**.',
  'Problems: **phase instability, void swelling, irradiation creep, changes in mechanical properties** (all linked).',
  '**Void swelling ultimately determines** creep and other mechanical properties.',
  'New: **non-swelling ferritic-martensitic** steels strengthened by **yttrium oxides** (obstacles to dislocations → reduce creep).'],
  qs:[
  ['Under what conditions are austenitic steels used in FBRs?','Irradiation up to ~100 dpa and liquid-metal temperatures of 250–700 °C.'],
  ['What problems do austenitic steels suffer under irradiation?','Phase instability, void swelling, irradiation creep and irradiation-induced changes in mechanical properties.'],
  {m:'Which phenomenon ultimately determines the creep behavior of austenitic steels?',o:['Phase instability','Void swelling','Corrosion','Transmutation'],c:1},
  ['How do yttrium oxide particles improve ferritic-martensitic steels?','They act as stable obstacles to dislocation movement and reduce creep (and the matrix is non-swelling).']
 ]},
 {h:'Helium from transmutation', k:[
  'Only significant transmutation effect = **He production**.',
  'Reactions: `⁵⁸Ni(n,α)⁵⁵Fe` and `⁵⁸Ni(n,γ)⁵⁹Ni(n,α)⁵⁶Fe`.'],
  qs:[
  ['Write the two main He-producing reactions in steels.','⁵⁸Ni(n,α)⁵⁵Fe and ⁵⁸Ni(n,γ)⁵⁹Ni(n,α)⁵⁶Fe.'],
  {t:'In stainless steels, transmutation produces many significant effects besides helium.',v:false,a:'There are no significant effects apart from the production of He.'}
 ]}
]},
{n:7, title:'Strengthening Steels & ODS Steels', parts:[
 {h:'Ways to improve the strength of steels', k:[
  '**Carbon addition**: ↑ strength, but ↓ ductility.',
  '**Grain size reduction**: thermomechanical treatment; mechanical milling of steel powder.',
  '**Precipitate hardening**: carbide/nitride formers; maraging steels (Ni 25%, Al, Ti, Nb, Mo, Co).',
  '**Thermomechanical treatment**: deforming austenite before/during/after phase transition.'],
  qs:[
  ['List four methods to improve the strength of steels.','Carbon addition, reducing grain size, precipitate hardening, thermomechanical treatment.'],
  ['What is the drawback of carbon addition?','It increases strength but has a negative effect on ductility.'],
  ['Name the alloying elements in maraging steels.','Ni (25%), Al, Ti, Nb, Mo, Co.']
 ]},
 {h:'Oxide Dispersion Strengthened (ODS) steels', k:[
  'Oxide particles **Y₂O₃ or Ti₂O₃** + excess oxygen in matrix.',
  'Made by mixing particles with steel powder in a **high-energy ball mill/attritor**.',
  'Higher operating T (window **above 700 °C**); but **poor impact properties**, **limited volume**.',
  '**9% Cr**: radiation-resistant martensitic matrix; **12% Cr**: better corrosion resistance, fully ferritic.'],
  qs:[
  ['Which oxides are used in ODS steels?','Y₂O₃ or Ti₂O₃ (plus excess oxygen in the matrix).'],
  ['How are ODS steels produced?','By mixing oxide particles with steel powder in a high-energy ball mill/attritor.'],
  ['Compare 9%Cr and 12%Cr ODS steels.','9%Cr: radiation-resistant martensitic matrix. 12%Cr: better corrosion resistance, fully ferritic.'],
  ['Give the advantages and drawbacks of ODS steels.','Advantage: higher operating temperature (>700 °C). Drawbacks: poor impact (dynamic) properties; limited production volume.']
 ]}
]},
{n:8, title:'Zirconium Alloys — Properties & Alloying', parts:[
 {h:'Zr crystal structure', k:[
  '**Hexagonal α** up to **865 °C**, then **bcc β**; melts at **1860 °C**.',
  'Zr alloys are used in the **α phase**, which is **highly anisotropic**.',
  '**Anisotropy** = directionally dependent properties (vs isotropy).'],
  qs:[
  ['Describe the phases of zirconium.','Hexagonal α phase up to 865 °C, then bcc β phase; melts at 1860 °C.'],
  ['Define anisotropy.','The property of being directionally dependent, as opposed to isotropy (identical properties in all directions).'],
  {m:'Zr alloys for cladding are used in which phase?',o:['α (hexagonal)','β (bcc)','γ (fcc)','Liquid'],c:0}
 ]},
 {h:'Why zirconium?', k:[
  'Most used for cladding/assemblies in **light and heavy water reactors**.',
  'Neutron capture cross section **~30× lower than Fe** + good corrosion & mechanical properties.',
  'Pure Zr: good corrosion resistance but **low high-T strength** → alloying needed.'],
  qs:[
  ['Why was zirconium preferred over stainless steel in water reactors?','Its neutron capture cross section is ~30× lower than iron, combined with relatively good corrosion and mechanical properties.'],
  ['Why must zirconium be alloyed?','High-purity Zr has low strength at high temperatures.']
 ]},
 {h:'Alloying elements and their effects', k:[
  'Four major: **Sn, Nb, Fe, Cr**, each **≤ 1.7%**, very low neutron absorption.',
  '**Sn**: improves corrosion resistance, slightly ↑ yield stress.',
  '**Fe, Cr, Ni**: precipitates Zr(Cr,Fe)₂ and Zr₂(Ni,Fe). **Nb**: Nb precipitates.',
  '**O**: ↑ yield stress by **solid-solution hardening**.'],
  qs:[
  ['Name the four major alloying elements of Zr alloys and their max concentration.','Tin, niobium, iron, chromium — not more than 1.7%.'],
  ['What is the role of tin in Zr alloys?','Improves corrosion resistance and slightly increases yield stress.'],
  ['What precipitates do Fe, Cr, Ni form in Zircaloy?','Zr(Cr,Fe)₂ and Zr₂(Ni,Fe).'],
  {m:'Oxygen in Zr alloys increases yield stress by:',o:['Precipitation hardening','Solid solution hardening','Grain refinement','Work hardening'],c:1}
 ]}
]},
{n:9, title:'Irradiation Effects in Zirconium', parts:[
 {h:'Dislocation loops & consequences', k:[
  'Irradiation → **dislocation loops** → hardening, lower ductility, accelerated creep, growth.',
  'Unusually, **vacancy and interstitial loops are equally common**.',
  'Grain boundaries are **preferential sinks for interstitials**.',
  '**No significant void formation** (gases soluble in Zr), but cavities can form in the **interstitial-free zone** near grain boundaries.'],
  qs:[
  ['What are the effects of irradiation on Zr alloys?','Formation of dislocation loops → hardening, lower ductility, accelerated creep and irradiation growth.'],
  ['What is unusual about dislocation loops in irradiated Zr?','Vacancy and interstitial loops are equally common.'],
  ['Why is void formation not significant in Zr?','Many gases are soluble in Zr.'],
  ['Where can cavities be found in irradiated Zr?','In the interstitial-free zone near grain boundaries.']
 ]}
]},
{n:10, title:'SiC/SiC Composites', parts:[
 {h:'SiC basics & fabrication', k:[
  'SiC fibres in SiC matrix. SiC powder used as abrasive; sintered SiC → very hard ceramics (car brakes, clutches, bulletproof plates).',
  'Properties: **high density, excellent hermeticity, chemical stability**, good radiation resistance anticipated.',
  'Fabrication: fabrics → infiltration of slurry (SiC + additives) → drying → hot pressing/HIP.'],
  qs:[
  ['What is a SiC/SiC composite?','Silicon carbide fibres in a silicon carbide matrix.'],
  ['List the main properties of SiC.','High density, excellent hermeticity, chemical stability, anticipated good radiation resistance.'],
  ['Outline the fabrication steps of SiC/SiC.','Fabrics → infiltration with matrix slurry (SiC + additives) → drying → hot pressing/HIP.']
 ]}
]},
{n:11, title:'SiC/SiC Pros & Cons; Refractory Metals', parts:[
 {h:'SiC/SiC advantages & drawbacks', k:[
  '**+** Very low activation; high operating T; high strength at elevated T; little strength loss up to 1000 °C; moderate swelling 150–900 °C.',
  '**−** Low surface heat capacity (0.84 kW/K·m at RT); strong irradiation-induced drop in **thermal conductivity & fracture toughness**.',
  '**−** Crystalline → **amorphous** transition at **T < 150 °C**; high **He and H** production; swelling 11 vol% at T < 150 °C.',
  '**−** Temperature window of use: **600–1000 °C**.'],
  qs:[
  ['List four advantages of SiC/SiC.','Very low activation, high operating temperatures, high strength at elevated temperatures, little strength reduction up to 1000 °C, moderate swelling in 150–900 °C.'],
  ['List four drawbacks of SiC/SiC.','Low surface heat capacity; irradiation reduces thermal conductivity and fracture toughness; crystalline-to-amorphous transition below 150 °C; high He/H production (11 vol% swelling below 150 °C); narrow use window 600–1000 °C.'],
  {m:'Below which temperature does SiC undergo irradiation-induced amorphization (per this slide)?',o:['150 °C','600 °C','1000 °C','1500 °C'],c:0},
  {m:'The temperature window of use for SiC/SiC is:',o:['150–300 °C','300–600 °C','600–1000 °C','> 1500 °C'],c:2}
 ]},
 {h:'Refractory metals', k:[
  'Extraordinarily resistant to **heat and wear**.',
  'Five elements: **Nb, Mo** (5th period) and **Ta, W, Re** (6th period).',
  'Melting point **above 2000 °C**, high hardness at RT, chemically inert, relatively high density.',
  'Uses: hot-working tools, wire filaments, casting molds, vessels in corrosive environments.'],
  qs:[
  ['Name the five refractory metals.','Niobium, molybdenum, tantalum, tungsten and rhenium.'],
  ['What properties do refractory metals share?','Melting point above 2000 °C, high hardness at room temperature, chemically inert, relatively high density.'],
  ['Give two applications of refractory metals.','Tools for hot metal working, wire filaments, casting molds, reaction vessels in corrosive environments.']
 ]}
]},
{n:12, title:'Problem 2 — Choosing a Cladding', parts:[
 {h:'Zr alloy vs stainless steel', k:['For a **thermal reactor** with low absorption as top priority → **Zr alloy** (capture cross section ~30× lower than Fe).'],
  qs:[
  ['Problem 2: For a thermal reactor where low neutron absorption is the top priority, choose Zr alloy or stainless steel. Justify.','Zirconium alloy — standard in thermal reactors; its neutron capture cross section is about 30 times lower than iron.'],
  {m:'Zr capture cross section compared with Fe is about:',o:['Equal','3× lower','30× lower','300× lower'],c:2}
 ]}
]},
{n:13, title:'Control Rods', parts:[
 {h:'Control rod materials & design', k:[
  'Control the **rate of fission** of U and Pu.',
  'Elements that **absorb many neutrons without fissioning**: **B, Hf, Cd, Ag, Gd, In**.',
  'Composition must be designed for the reactor\'s **neutron spectrum** (different capture cross sections at different energies).',
  'Example: PWR control rod assembly sits **above the fuel element**.'],
  qs:[
  ['What is a control rod?','A rod made of neutron-absorbing elements used to control the rate of fission of uranium and plutonium.'],
  ['Name six control rod elements.','B, Hf, Cd, Ag, Gd, In.'],
  ['Why must control rod composition be designed for a specific reactor?','Because absorbers have different capture cross sections for neutrons of different energies, so the rod must match the reactor\'s neutron spectrum.'],
  {t:'Control rod materials absorb neutrons and then fission themselves.',v:false,a:'They absorb many neutrons WITHOUT fissioning themselves.'}
 ]}
]}
]});
