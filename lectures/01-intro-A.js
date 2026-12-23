LECTURES.push({
id:'intro-a', title:'Introduction: Types of Reactors (A)', ar:'مقدمة: أنواع المفاعلات ومكوناتها — الجزء A',
file:'A_Introduction_types_of_reactor_and_their_materials.pdf',
slides:[
{n:1, title:'Nuclear Reactors Types — Basics of Fission', parts:[
 {h:'What is a nuclear reactor?', k:[
  'A device designed to **initiate, sustain and control** a self-sustaining nuclear chain reaction.',
  'In power plants: binding energy released by fission → **thermal energy** → coolant → high-pressure **steam** → turbine-generator → electricity.'],
  qs:[
  ['Define a nuclear reactor.','A device designed to initiate, sustain, and control a self-sustaining nuclear chain reaction.'],
  ['Describe the energy-conversion chain in a commercial nuclear power reactor.','Binding energy released by fission → intense thermal energy → harvested by a circulating coolant → high-pressure steam → drives turbine-generators → electricity.'],
  {m:'In a commercial reactor, the heat of fission is removed from the core by:',o:['The control rods','A circulating fluid coolant','The moderator only','The pressure vessel'],c:1}
 ]},
 {h:'Fission at the microscopic scale', k:[
  'A heavy **fissile** nucleus (mainly **U-235** or **Pu-239**) absorbs a neutron → becomes unstable → splits.',
  'Products: lighter **fission fragments** + kinetic energy + gamma radiation + **fast neutrons (~2 MeV each)**.',
  'Controlled chain reaction: **exactly one neutron per fission** must cause a subsequent fission.'],
  qs:[
  ['What are the two primary fissile nuclei mentioned?','U-235 and Pu-239.'],
  ['What is released when a fissile nucleus splits?','Lighter fission fragments, significant kinetic energy, gamma radiation and fast neutrons (~2 MeV each).'],
  {m:'The average energy of neutrons emitted by fission is about:',o:['0.025 eV','1 keV','2 MeV','200 MeV'],c:2},
  {t:'To keep a chain reaction controlled (steady), exactly one neutron from each fission must trigger another fission.',v:true},
  ['List the components/materials needed to achieve a controlled chain reaction.','Nuclear fuel elements, moderators, control rods, coolants and structural containment vessels.']
 ]},
 {h:'The six commercial reactor types', k:[
  'Magnox (basic gas-cooled) • AGR (advanced gas-cooled) • PWR • BWR • CANDU (pressurized heavy water) • RBMK (Chernobyl type).',
  'RBMK = Reaktor Bolshoy Moshchnosti Kanalniy = High Power Channel Reactor.'],
  qs:[
  ['Name the six reactor types used for commercial electricity worldwide.','Magnox, AGR, PWR, BWR, CANDU (PHWR) and RBMK.'],
  ['What does RBMK stand for and which accident is it linked with?','Reaktor Bolshoy Moshchnosti Kanalniy — High Power Channel Reactor; the Chernobyl type.'],
  {m:'CANDU is a:',o:['Boiling water reactor','Pressurized heavy water reactor','Gas-cooled reactor','Fast breeder reactor'],c:1}
 ]}
]},
{n:2, title:'Classification by Nuclear Reaction & by Moderator', parts:[
 {h:'Fission reactors: thermal vs fast', k:[
  '**Thermal reactors** use slow (thermal) neutrons **~0.025 eV**, slowed by a moderator. Thermal neutrons → higher fission probability for U-235 and lower capture by U-238.',
  '**Fast reactors** use fast neutrons **(>0.1 MeV)**, **no moderator**. Need enriched U (and/or Pu-239).',
  'Fast reactors: less waste with much shorter half-life, but harder to build and more expensive to operate.'],
  qs:[
  ['What is the energy of thermal neutrons?','About 0.025 eV.'],
  ['Why do thermal reactors slow neutrons down?','Thermal neutrons have a higher probability of fissioning U-235 and a lower probability of being captured by U-238 than fast fission neutrons.'],
  {m:'Fast neutron reactors are defined by neutrons with energy:',o:['< 1 eV','~0.025 eV','> 0.1 MeV','> 100 MeV'],c:2},
  ['Why do fast reactors need enriched uranium (or Pu-239) to start the chain reaction?','Because with fast neutrons the probability of fissioning U-235 is lower and the probability of capture by U-238 is higher.'],
  ['Give the advantages and disadvantages of fast reactors.','Advantages: produce less waste, and that waste has a much shorter half-life. Disadvantages: more difficult to build and more expensive to operate.'],
  {t:'Fast reactors use a moderator to sustain the chain reaction.',v:false,a:'They operate WITHOUT moderating material.'}
 ]},
 {h:'Fusion reactors', k:['Fusion is still **experimental**; fuel is generally hydrogen isotopes (**Deuterium–Tritium**).'],
  qs:[
  ['What fuel is generally used in fusion reactors?','Hydrogen isotopes — Deuterium and Tritium (D-T).'],
  {t:'Fusion power is a mature commercial technology.',v:false,a:'It is still an experimental technology.'}
 ]},
 {h:'Classification by moderator', k:[
  'Used by thermal reactors: **Graphite**, **Light water (H₂O)**, **Heavy water (D₂O)**.',
  'Light water: if temperature ↑ → density ↓ → fewer neutrons slowed → reaction rate ↓ = **negative feedback** (stabilizing).',
  'Graphite and heavy water reactors are **more thoroughly thermalised** → can use **natural (unenriched) uranium**.'],
  qs:[
  ['List the three moderator types used to classify thermal reactors.','Graphite, light water (H₂O) and heavy water (D₂O).'],
  ['Explain the negative feedback that stabilizes a light water reactor.','When water temperature rises, its density drops, so fewer neutrons are slowed enough to cause fission → reaction rate falls → self-stabilizing.'],
  {m:'Which reactors can use natural (unenriched) uranium because of extra thermalization?',o:['Light water reactors','Graphite and heavy water moderated reactors','Fast reactors','Pool-type reactors'],c:1},
  {t:'Light water reactors are more thoroughly thermalised than graphite and heavy water reactors.',v:false,a:'The opposite — graphite and heavy water reactors are more thoroughly thermalised.'}
 ]}
]},
{n:3, title:'Classification by Coolant, Generation, Fuel Phase', parts:[
 {h:'Water-cooled reactors (PWR, BWR, Pool-type)', k:[
  'Water cooled: PWR (most commercial & naval reactors), BWR, Pool-type.',
  '**Pool-type**: core immersed in an **open pool** of water; water = moderator + coolant + **radiation shield**.',
  'Pool reactors: neutron source, training, rarely process heat — **not electricity**.'],
  qs:[
  ['Name the three types of water-cooled reactors.','Pressurized water reactor, boiling water reactor and pool-type reactor.'],
  ['What three roles does water play in a pool-type reactor?','Neutron moderator, cooling agent and radiation shield.'],
  {m:'Pool-type reactors are used for all of the following EXCEPT:',o:['Neutron source','Training','Electrical generation','(Rarely) process heat'],c:2},
  {t:'Most commercial and naval reactors use pressure vessels (PWR).',v:true}
 ]},
 {h:'Liquid-metal and gas-cooled reactors', k:[
  'All fast reactors used for power so far are **liquid-metal cooled** (sodium, lead-bismuth).',
  'Gas cooled: circulating inert gas, usually **helium**; also nitrogen and CO₂.'],
  qs:[
  ['Which coolants have been used in all power-generating fast reactors?','Liquid metals — sodium and lead-bismuth.'],
  ['What gases are used in gas-cooled reactors?','Usually helium; nitrogen and carbon dioxide have also been used.']
 ]},
 {h:'Classification by generation', k:[
  '**Gen I**: early prototypes 1950s–60s (e.g. Magnox).',
  '**Gen II**: commercial fleet 1970s–90s (PWR, BWR, CANDU, AGR).',
  '**Gen III/III+**: advanced LWRs with enhanced **passive safety**.',
  '**Gen IV**: next-gen fast reactors, high-temperature gas reactors, molten salt systems.'],
  qs:[
  {m:'Magnox reactors belong to which generation?',o:['Generation I','Generation II','Generation III','Generation IV'],c:0},
  {m:'PWR, BWR, CANDU and AGR built 1970s–1990s are:',o:['Gen I','Gen II','Gen III+','Gen IV'],c:1},
  ['What distinguishes Generation III/III+ reactors?','They are advanced LWRs with enhanced passive safety features.'],
  ['Give examples of Generation IV systems.','Next-generation fast reactors, high-temperature gas reactors and molten salt systems.']
 ]},
 {h:'Classification by fuel phase & cladding', k:[
  'Solid, fluid, gas fueled.',
  'Most reactors: **solid fuel rods** in metallic cladding (**Magnox alloy, Zircaloy, Stainless steel**).',
  'Fluid-fueled (e.g. **Molten Salt Reactor**): fuel dissolved in liquid **fluoride or chloride salt**.',
  'Gas-fueled: uses **UF₆** gas directly in the core.'],
  qs:[
  ['Name three cladding materials used for solid fuel rods.','Magnox alloy, Zircaloy and stainless steel.'],
  ['How is fuel handled in a fluid-fueled reactor such as the MSR?','The nuclear fuel is dissolved directly into a liquid fluoride or chloride salt.'],
  {m:'A gas-fueled reactor typically uses:',o:['UO₂','UF₆ gas','CO₂','Helium'],c:1}
 ]}
]},
{n:4, title:'Classification by Use', parts:[
 {h:'Applications of reactors', k:[
  'Power plants; marine propulsion; rocket propulsion; H₂ production; desalination; domestic/industrial heat; transmutation.',
  'Radioisotopes: **americium** (smoke detectors), **Co-60, Mo-99** (imaging and medical treatment).',
  'Weapons-grade plutonium production.',
  'Research reactors: neutron & positron sources; **~300 reactors in 56 countries**, many on university campuses.'],
  qs:[
  ['List at least six uses of nuclear reactors.','Power plants, marine propulsion, rocket propulsion, hydrogen production, desalination, district/industrial heat, transmutation, breeding, isotope production, weapons material, research/neutron sources.'],
  ['Which isotope from reactors is used in smoke detectors?','Americium.'],
  ['Name two medical isotopes produced in reactors.','Cobalt-60 and Molybdenum-99.'],
  {m:'About how many research reactors operate worldwide (per the lecture)?',o:['~30 in 10 countries','~300 in 56 countries','~3000 in 100 countries','~56 in 300 countries'],c:1}
 ]},
 {h:'Breeder reactors', k:[
  'Fast breeders convert **fertile U-238 → fissile Pu-239** during operation.',
  'They generate **more fissile material than they consume**.',
  'Once running, can be refueled with **natural or even depleted uranium**.'],
  qs:[
  ['What is a breeder reactor?','A (fast) reactor that converts fertile U-238 into fissile Pu-239, generating more fissile material than it consumes.'],
  ['What fuel can a running breeder be refueled with?','Natural or even depleted uranium.'],
  {t:'In a breeder reactor, U-238 is fissile and Pu-239 is fertile.',v:false,a:'U-238 is fertile; Pu-239 is fissile.'}
 ]}
]},
{n:5, title:'Key Structural Components (8 subsystems)', parts:[
 {h:'Core, fuel & cladding', k:[
  '**1. Core**: houses fuel assemblies, moderator, control-rod guide tubes and coolant channels; geometry keeps criticality & uniform thermal-hydraulics.',
  '**2. Fuel & cladding**: UO₂ pellets or U metal sealed in cylindrical metal tubes. Cladding: separates fuel from coolant, **contains fission gases**, **conducts heat**.',
  'Common cladding alloys: Magnox (Mg-Al), stainless steel, Zircaloy.'],
  qs:[
  ['How many fundamental structural subsystems does every reactor have?','Eight.'],
  ['What does the reactor core contain?','Fuel assemblies, neutron moderator, control rod guide tubes and coolant flow channels.'],
  ['State three functions of the fuel cladding.','Prevents direct contact between coolant and fuel; contains the radioactive fission gases; conducts heat to the coolant.'],
  {m:'Magnox alloy is mainly:',o:['Zirconium-Tin','Magnesium-Aluminum','Iron-Chromium-Nickel','Silicon carbide'],c:1}
 ]},
 {h:'Moderator, control rods & coolant', k:[
  '**3. Moderator**: fast neutrons (~2 MeV) collide **elastically** with light nuclei → thermal (~0.025 eV). Light water, heavy water, high-purity graphite.',
  '**4. Control rods**: strong neutron absorbers — **Boron, Cadmium, Indium, Hafnium**. Insert → absorb neutrons → power ↓; withdraw → power ↑.',
  '**5. Coolant**: H₂O, D₂O, CO₂, He, molten Na; pumps or gas blowers keep **forced convection**.'],
  qs:[
  ['What type of collision slows neutrons in the moderator?','Elastic collisions with light nuclei.'],
  ['Name four control rod materials listed in this slide.','Boron, Cadmium, Indium and Hafnium.'],
  {m:'Withdrawing control rods will:',o:['Shut down the reactor','Increase reactor power','Decrease coolant flow','Increase moderation'],c:1},
  ['List five coolant media.','H₂O, D₂O, CO₂ gas, helium and molten sodium.']
 ]},
 {h:'Pressure vessel, steam generator & turbine', k:[
  '**6. Pressure vessel & shielding**: heavy steel or prestressed concrete; up to **155 bar (2,250 psi)**; shields of lead, concrete, water absorb gamma & neutrons.',
  '**7. Steam generator**: heat transfers from radioactive primary loop across boiler tubes to secondary water **without cross-contamination**.',
  '**8. Turbine-generator**: steam expands in multi-stage turbines → thermal enthalpy → rotational kinetic energy → electricity.'],
  qs:[
  ['What is the maximum operating pressure the pressure vessel is designed for (per the lecture)?','Up to 155 bar (2,250 psi).'],
  ['What materials are used in multi-layer radiation shields?','Lead, concrete and water.'],
  ['What is the main role of the steam generator?','To transfer heat from the radioactive primary coolant loop to the secondary water (making steam) without contaminating the secondary turbine circuit.'],
  ['What energy conversion happens in the turbine?','Thermal enthalpy of steam → rotational kinetic energy → turns electrical generators.']
 ]}
]},
{n:6, title:'Basic Gas-Cooled Reactor (Magnox)', parts:[
 {h:'Magnox design', k:[
  '**Graphite moderated, gas (CO₂) cooled**. UK, 1956–2015.',
  'Named after the **magnesium alloy** cans that encase the fuel (**natural uranium metal**).',
  'Fuel elements in **vertical channels** in a core of graphite blocks; other vertical channels hold control rods.',
  'CO₂ blown past finned fuel cans (enhanced heat transfer) → hot gas makes steam in a steam generator.'],
  qs:[
  ['Why is the Magnox reactor called "Magnox"?','After the magnesium alloy (Magnox) used to encase (can) the fuel.'],
  {m:'Magnox fuel is:',o:['Enriched UO₂','Natural uranium metal','MOX','UC'],c:1},
  ['What are the moderator and coolant of Magnox?','Graphite moderator; carbon dioxide gas coolant.'],
  ['How is the heat output of Magnox controlled?','By inserting or withdrawing control rods (strong neutron absorbers) in vertical channels of the graphite core.'],
  {t:'Magnox fuel cans are specially designed to enhance heat transfer to the CO₂.',v:true}
 ]}
]},
{n:7, title:'Advanced Gas-Cooled Reactor (AGR)', parts:[
 {h:'AGR improvements over Magnox', k:[
  'Higher temperature (**~650 °C**), higher efficiency (**~40%**), higher power density → lower capital cost.',
  'Magnox cladding → **stainless steel**; uranium metal → **uranium dioxide**.',
  'Steam generators & gas circulators inside a **combined concrete pressure vessel/radiation shield**.',
  'High-pressure **CO₂ (40 bar)** in graphite channels.'],
  qs:[
  ['State the operating temperature and thermal efficiency of the AGR.','~650 °C and ~40% thermal efficiency.'],
  ['What two material changes were made in the AGR compared to Magnox?','Magnox cladding replaced by stainless steel; uranium metal fuel replaced by uranium dioxide.'],
  {m:'The CO₂ pressure in an AGR is about:',o:['1 bar','40 bar','155 bar','221 bar'],c:1},
  ['Where are the steam generators and gas circulators located in the AGR?','Within a combined concrete pressure vessel/radiation shield.'],
  ['Why was the AGR built for higher power density?','To reduce capital costs.']
 ]}
]}
]});
