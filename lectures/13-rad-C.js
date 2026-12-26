LECTURES.push({
id:'rad-c', title:'Radiation Damage (C) — Microstructural Effects', ar:'الضرر الإشعاعي — الجزء C (الانفصال، الترسيب، الانتفاخ، الزحف، العيوب النقطية)',
file:'C_Radiation_damage.pdf',
slides:[
{n:1, title:'Radiation-Induced Segregation & Precipitation', parts:[
 {h:'Segregation (RIS)', k:[
  '**Thermal-induced segregation**: temperature-dependent redistribution of alloy constituents at **point-defect sinks** (grain boundaries).',
  'In steels: **P, S, Mn** diffuse to GBs → weaken cohesion → **↓ toughness**; GBs become sites for **stress corrosion cracking**.',
  'Example: **Ni enrichment and Cr depletion** at GBs in austenitic steel.'],
  qs:[
  ['Define (radiation/thermal) induced segregation.','Redistribution of alloy constituents at point-defect sinks such as grain boundaries.'],
  ['Which elements segregate to grain boundaries in steels and what is the effect?','P, S, Mn — they weaken GB cohesion (lower toughness) and make GBs preferential corrosion sites → stress corrosion cracking.'],
  {m:'RIS in austenitic steel results in grain-boundary:',o:['Cr enrichment, Ni depletion','Ni enrichment, Cr depletion','C enrichment','No change'],c:1},
  ['Why is Cr depletion at grain boundaries harmful?','It reduces local corrosion resistance → susceptibility to (irradiation-assisted) stress corrosion cracking.']
 ]},
 {h:'Irradiation-induced precipitation', k:['Radiation-induced phase transformation → precipitation; driving force = **large supersaturation of point defects**.'],
  qs:[
  ['What is the driving force for irradiation-induced precipitation?','The large supersaturation of point defects.']
 ]}
]},
{n:2, title:'Precipitation Example & Amorphization', parts:[
 {h:'W nanorods in Cu-W', k:['Kr-ion irradiation at **500 °C** of Cu-W → **W nanorods**.'],
  qs:[
  ['Give an example of radiation-induced precipitation.','W nanorods formed in Cu-W alloys irradiated with Kr ions at 500 °C.']
 ]},
 {h:'Amorphization', k:[
  'Amorphous metals = no ordered structure; made by rapid cooling (**metallic glasses**).',
  'Known in **precipitates in Zircaloy**; also **graphite and SiC**.',
  'Occurs at **lower temperatures** where equilibrium defect concentration is low.',
  'Example: 12 MeV Au⁵⁺ on Al₂O₃ film.'],
  qs:[
  ['Where is radiation-induced amorphization well known in reactor materials?','In precipitates in Zircaloy cladding (also graphite and SiC).'],
  ['At what temperatures does radiation-induced amorphization occur?','At lower temperatures, where the thermal equilibrium point defect concentration is still low.'],
  ['What are metallic glasses?','Amorphous metals without ordered atomic structure, produced by very rapid cooling.']
 ]}
]},
{n:3, title:'Production of Foreign Atoms & Void Swelling', parts:[
 {h:'Foreign atoms', k:[
  'Nuclear fragments and transmutation products = **foreign atoms**.',
  'Gas-producing reactions (α, p) — **helium** seriously degrades long-term mechanical integrity.',
  'Slide example — thermal neutrons: `⁵⁸Ni + n → ⁵⁹Ni + γ`; fast neutrons: `⁵⁹Ni + n → ⁵⁶Fe + ⁴He (4.67 MeV)`.'],
  qs:[
  ['Why is helium production particularly harmful?','Gaseous helium atoms can seriously degrade the long-term mechanical integrity of reactor components (bubbles, swelling, embrittlement).'],
  ['Write the two nickel reactions that lead to helium.','Thermal: ⁵⁸Ni + n → ⁵⁹Ni + γ. Fast (per the slide): ⁵⁹Ni + n → ⁵⁶Fe + ⁴He (4.67 MeV).']
 ]},
 {h:'Void swelling', k:[
  'Voids/bubbles with vacuum (vacancy clusters) or gas (He).',
  '**Bubbles** grow slowly by gas accumulation; **voids** (vacuum) grow **rapidly** by vacancy accumulation without gas addition.',
  'Void swelling = 3-D change in the range **0.3 Tm < T < 0.5 Tm**.',
  'Two phases: **nucleation** and **growth**. Steady-state nucleation rate: `ρ̇ₕ = βₕ ρ₀ exp(−Wₕ/kT)` (ρ₀ = unoccupied nucleation sites, βₕ = rate at which vacancies hit the critical nucleus, Wₕ = free energy to form a nucleus).'],
  qs:[
  ['Distinguish between a void and a bubble in growth behavior.','Bubbles grow slowly by gas accumulation; voids are (partially) vacuum-filled and grow rapidly by vacancy accumulation without further gas.'],
  {m:'Void swelling occurs in the temperature range:',o:['< 0.1 Tm','0.3–0.5 Tm','0.6–0.9 Tm','> Tm'],c:1},
  ['Which two phases must be considered for void formation?','Void nucleation and void growth.'],
  ['Write the steady-state void nucleation rate and define its terms.','ρ̇ₕ = βₕρ₀·exp(−Wₕ/kT): βₕ = rate at which vacancies impinge on the critical nucleus, ρ₀ = density of unoccupied nucleation sites, Wₕ = free formation energy of a nucleus (depends on vacancy supersaturation, internal pressure, surface energy).']
 ]}
]},
{n:4, title:'Swelling Stages & Radiation Creep', parts:[
 {h:'Three stages of swelling', k:[
  '**Transient** (voids nucleate & grow) → **steady-state** (≈ linear dose–swelling) → **saturation** (large voids; defect contribution decreases).'],
  qs:[
  ['Name and describe the three stages of void swelling.','Transient period: voids nucleate and start to grow. Steady state: almost linear relation between dose and swelling. Saturation: as voids get larger the relative contribution of new defects decreases.'],
  {m:'An almost linear relation between dose and swelling occurs during:',o:['Transient','Steady state','Saturation','Incubation only'],c:1}
 ]},
 {h:'Radiation creep', k:['Radiation + mechanical load → deformation at stresses **far below yield stress**; compared with thermal creep (austenitic steel example).'],
  qs:[
  ['Define radiation creep.','Deformation of a material under combined irradiation and mechanical load at stresses far below the yield stress.'],
  {t:'Radiation creep requires stresses above the yield stress.',v:false,a:'It occurs at stresses far below the yield stress.'}
 ]}
]},
{n:5, title:'Radiation Effects at High Temperatures (Helium)', parts:[
 {h:'Above 0.5 Tm', k:[
  'Thermal equilibrium vacancy concentration ≈ radiation-produced → microstructure approaches **annealed** material.',
  'Main high-T issue: **helium** from (n,α) → He-filled cavities **resistant to annealing**.',
  'He bubbles → hardening; under tension at GBs → **high temperature helium embrittlement**.',
  'He bubble formation above **0.45 Tm**; nucleation rate peaks quickly → density saturates → existing voids grow.'],
  qs:[
  ['What happens to irradiated microstructure above 0.5 Tm?','The thermal equilibrium vacancy concentration becomes comparable to the irradiation-produced one, so the microstructure approaches that of thermally annealed material.'],
  ['What is high-temperature helium embrittlement?','Under tensile stress, helium cavities form preferentially at grain boundaries, causing pronounced loss of grain boundary strength.'],
  ['Above what temperature does helium bubble formation occur?','Above about 0.45 Tm.'],
  ['Describe the time evolution of helium bubble formation.','The nucleation rate quickly reaches a maximum, bubble density increases to saturation, then mainly existing bubbles/voids grow.']
 ]},
 {h:'Helium sinks', k:['He diffuses to **dislocations, loops, dispersoids, grain boundaries**.'],
  qs:[
  ['List the sinks to which helium can diffuse.','Dislocations, loops, dispersoids and grain boundaries.']
 ]}
]},
{n:6, title:'He in ODS Alloys & Irradiation Hardening', parts:[
 {h:'PM2000 ODS example', k:[
  'Large bubbles at **oxide dispersoids** (3); intermediate in matrix/dislocations (2); small at loops (1).',
  '**Oxide dispersoids act as He sinks** → reduce He at grain boundaries.'],
  qs:[
  ['Why are oxide dispersoids beneficial against helium embrittlement?','They act as helium sinks, trapping He in bubbles around them and reducing helium concentration at grain boundaries.'],
  ['In PM2000, where are the largest helium bubbles found?','Around the oxide dispersoids.']
 ]},
 {h:'Irradiation hardening', k:[
  'Radiation-induced **obstacles to dislocation movement** (defect clusters, loops).',
  'Hardening → ↓ **uniform elongation**; ↓ **fracture toughness**.',
  'F/M steel: above **400 °C** hardening disappears (annealing).'],
  qs:[
  ['What causes irradiation hardening?','Radiation-induced obstacles to dislocation motion (point defect clusters, dislocation loops).'],
  ['State two consequences of radiation hardening.','Reduction in uniform elongation and reduction in fracture toughness.'],
  ['Above what temperature does hardening disappear in ferritic-martensitic steel?','Above ~400 °C, due to annealing.']
 ]}
]},
{n:7, title:'Reactions of Point Defects', parts:[
 {h:'Fate of point defects', k:[
  'Point defects can **recombine**, **migrate by diffusion**, or **diffuse to sinks**.',
  'Equilibrium concentration (slide): `C = exp(s_f/kT)·exp(−E_f/kT)` (s_f formation entropy, E_f formation enthalpy). Standard textbooks write the entropy term as exp(s_f/k).',
  '**Entropy** = randomness/disorder; **Enthalpy** = internal energy gained by reaction or heating.'],
  qs:[
  ['What three things can irradiation point defects do?','Recombine, migrate by diffusion, or diffuse to sinks.'],
  ['Write the thermal equilibrium concentration of vacancies.','Slide form: Cᵥ = exp(sᶠᵥ/kT)·exp(−Eᶠᵥ/kT), with sᶠᵥ the formation entropy and Eᶠᵥ the formation enthalpy. (Textbooks use exp(sᶠᵥ/k) for the entropy term.)'],
  ['Define entropy and enthalpy.','Entropy: degree of randomness/disorder in a system. Enthalpy: internal energy of the system gained by chemical reaction or heating.']
 ]},
 {h:'Rate equations', k:[
  'dCᵥ/dt and dCᵢ/dt balance: **production rate K₀**, **recombination K_iv**, **vacancy–sink K_vs**, **interstitial–sink K_is**, remainder forms agglomerates/loops.',
  '`dCᵥ/dt = K₀ − K_iv CᵢCᵥ − K_vs CᵥCₛ + ∇·(Dᵥ∇Cᵥ)` and `dCᵢ/dt = K₀ − K_iv CᵢCᵥ − K_is CᵢCₛ + ∇·(Dᵢ∇Cᵢ)`',
  'Solving predicts microstructure evolution.'],
  qs:[
  ['What terms appear in the point defect rate equations?','Production rate (K₀), vacancy–interstitial recombination (K_iv), vacancy–sink (K_vs) and interstitial–sink (K_is) reaction rates; the remainder form agglomerates or loops.'],
  ['What is the purpose of solving the rate equations?','To predict the development of radiation-induced microstructural changes.'],
  ['Write the rate equation for vacancies and name each term.','dCᵥ/dt = K₀ (production) − K_iv CᵢCᵥ (recombination) − K_vs CᵥCₛ (loss to sinks) + ∇·(Dᵥ∇Cᵥ) (diffusion).']
 ]}
]},
{n:8, title:'Radiation-Enhanced Diffusion & Recovery Stages', parts:[
 {h:'Radiation diffusion coefficient', k:[
  '`D_rad = DᵥCᵥ + DᵢCᵢ`',
  'At **lower temperature**, D_rad ≫ thermal D → radiation-induced defects dominate.'],
  qs:[
  ['Write the radiation-enhanced diffusion coefficient.','D_rad = DᵥCᵥ + DᵢCᵢ.'],
  ['Why is radiation-enhanced diffusion important at lower temperatures?','The radiation-induced point defect concentration greatly exceeds equilibrium, so D_rad ≫ thermal diffusion coefficient.']
 ]},
 {h:'Five recovery stages (Cu)', k:[
  'Isochronal annealing (10 min steps) of Cu at 10⁻⁵ dpa, resistivity vs T/Tm (FD = Frenkel defects):',
  '**I**: SIA migration (correlated & uncorrelated).',
  '**II**: long-range migration of SIA clusters & SIA-impurity complexes.',
  '**III**: **vacancy migration**.',
  '**IV**: migration of vacancy clusters & vacancy-solute complexes.',
  '**V**: thermal dissociation of cascade vacancy clusters.'],
  qs:[
  ['List the five recovery stages after irradiation.','I: self-interstitial migration; II: long-range migration of SIA clusters and SIA-impurity complexes; III: vacancy migration; IV: migration of vacancy clusters and vacancy-solute complexes; V: thermal dissociation of vacancy clusters.'],
  {m:'Stage III recovery is associated with:',o:['Interstitial migration','Vacancy migration','Vacancy cluster dissociation','SIA clusters'],c:1},
  ['What do isochronal recovery curves show?','The fraction of radiation-induced Frenkel defects surviving after annealing for 10 min at successively higher temperatures (measured by electrical resistivity).'],
  ['What is a Frenkel defect?','A vacancy–interstitial pair.']
 ]}
]},
{n:9, title:'Influence of Lattice Type', parts:[
 {h:'FCC vs BCC', k:[
  'Cascade cluster sizes **substantially larger in FCC** than BCC (comparable mass).',
  'Overall defect production efficiency and in-cascade clustering **similar** in FCC & BCC.',
  'Example: 20 keV PKA in FCC Cu vs BCC Fe; clustering **increases with atomic mass**.'],
  qs:[
  ['How do cascade clusters differ between FCC and BCC metals?','Average cluster sizes are substantially larger in FCC metals, though overall defect production efficiency and clustering amount are similar.'],
  ['How does in-cascade clustering change with atomic mass?','It increases with increasing atomic mass.']
 ]}
]},
{n:10, title:'Influence of Chemical Composition', parts:[
 {h:'Alloying effects', k:[
  'Cu vs **Cu-5%Ni** at ~1 dpa: loop density **higher in the alloy** at all rates; difference **diminishes** at higher damage rates.',
  'Cavities in alloys **smaller** than in pure Ni.',
  'Main role of alloying: create **second phases** → strength + radiation resistance.',
  'Fine, stable **nanoscale precipitates** → high **sink strength** → recombination → resist void swelling.'],
  qs:[
  ['What did the Cu vs Cu-5%Ni comparison show?','Loop density is considerably higher in the alloy at all irradiation rates, and the difference diminishes with increasing damage rate.'],
  ['What is the most important role of alloying additions for radiation resistance?','Creating second phases that improve mechanical strength and radiation resistance.'],
  ['How do nanoscale precipitates reduce void swelling?','They provide a high sink strength for recombination of radiation defects.'],
  {t:'Radiation-induced cavities are larger in Ni alloys than in pure Ni.',v:false,a:'They are smaller in the alloys.'}
 ]}
]}
]});
