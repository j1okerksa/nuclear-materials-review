LECTURES.push({
id:'intro-b', title:'Introduction: Types of Reactors (B)', ar:'مقدمة: أنواع المفاعلات — الجزء B (PWR, BWR, CANDU… والمفاعلات المتقدمة)',
file:'B_Introduction_types_of_reactor_and_their_materials.pdf',
slides:[
{n:1, title:'Pressurized Water Reactor (PWR)', parts:[
 {h:'PWR design features', k:[
  '**Most widely used** reactor type in the world.',
  'Water = **coolant and moderator**.',
  'Fuel: enriched UO₂ (**~3.2% U-235**) in **zirconium alloy** cans.',
  'Water at high pressure (to **suppress boiling**) pumped through a steam generator.',
  'Compact core, high power density, fewer control rods, inexpensive materials.'],
  qs:[
  ['What is the most widely used reactor type in the world?','The Pressurized Water Reactor (PWR).'],
  {m:'PWR fuel enrichment is about:',o:['0.7% U-235','1.8% U-235','3.2% U-235','90% U-235'],c:2},
  ['Why is the PWR water kept at high pressure?','To suppress boiling in the primary circuit.'],
  ['List the advantages of the PWR.','Compact core, high power density, fewer control rods, inexpensive materials; water serves as both coolant and moderator.']
 ]},
 {h:'PWR disadvantages', k:[
  'Water at **150–160 atm** → needs a heavy steel pressure vessel.',
  'Must be **completely shut down to refuel** → downtime.',
  '**Boric acid** additive → accelerated corrosion.',
  'Neutron bombardment makes the steel vessel **less ductile** → shorter lifespan.'],
  qs:[
  ['List four disadvantages of the PWR.','(1) Water kept at 150–160 atm → heavy steel pressure vessel; (2) complete shutdown required to change fuel → downtime; (3) corrosion, worsened by boric acid additive; (4) neutron bombardment embrittles the steel vessel (less ductile), shortening its life.'],
  {m:'Which chemical additive in PWRs promotes accelerated corrosion?',o:['Lithium hydroxide','Boric acid','Hydrogen','Sodium'],c:1},
  {t:'PWRs can be refuelled while running at full power.',v:false,a:'The PWR must be completely shut down to change fuel rods.'},
  ['How does continuous neutron bombardment affect the PWR pressure vessel?','It degrades the structural integrity of the steel, making it less ductile and shortening its operational lifespan.']
 ]}
]},
{n:2, title:'Boiling Water Reactor (BWR)', parts:[
 {h:'BWR operation & advantages', k:[
  'Water = coolant and moderator; water **boils inside the reactor** → steam goes **directly** to the turbine.',
  'Simpler design, **lower pressure**, lower construction complexity; slightly **higher thermodynamic efficiency** (direct energy transfer).',
  'Lower pressure → less mechanical stress, lower risk of high-pressure break.'],
  qs:[
  ['How does a BWR differ from a PWR in steam production?','In a BWR the water boils inside the reactor and the steam goes directly to the turbine; a PWR uses a separate steam generator.'],
  ['Why does a BWR have slightly higher efficiency?','It allows more direct energy transfer (no intermediate steam generator).'],
  ['What is the safety advantage of operating at lower pressure?','Less mechanical stress on piping and vessel → lower risk of a high-pressure break.']
 ]},
 {h:'BWR disadvantages', k:[
  '**Radioactive contamination** of steam circuit and turbine → extra shielding needed.',
  '**Larger pressure vessel** than an equal-power PWR (boiling + internal steam separators).',
  'Control rods inserted **from the bottom** using hydraulics (mechanically challenging).'],
  qs:[
  ['Why does a BWR turbine need shielding?','Because steam comes directly from the reactor, the steam circuit and turbine become radioactively contaminated.'],
  {m:'In a BWR, control rods are inserted:',o:['From the top by gravity','From the bottom using hydraulic systems','Horizontally','They have no control rods'],c:1},
  ['Why is the BWR pressure vessel larger than a PWR of equal power?','To accommodate the boiling process and internal steam separation equipment.']
 ]}
]},
{n:3, title:'Pressurized Heavy Water Reactor (CANDU)', parts:[
 {h:'CANDU design', k:[
  'Heavy water (D₂O) = coolant and moderator.',
  'Fuel: **natural uranium** (unenriched UO₂); thermal reactor.',
  'Fuel in Zr-alloy cans inside **horizontal** zirconium alloy tubes.',
  'Extra moderation: tubes immersed in an **unpressurised** tank of heavy water called a **calandria**.',
  'Control rods: **cadmium**.'],
  qs:[
  ['Why can CANDU use natural uranium?','Because heavy water has a very low neutron absorption, giving more thorough moderation (no enrichment needed).'],
  ['What is the calandria?','An unpressurised container of heavy water in which the zirconium alloy pressure tubes are immersed to give additional moderation.'],
  {m:'CANDU control rods are made of:',o:['Boron carbide','Hafnium','Cadmium','Silver-Indium-Cadmium'],c:2},
  {t:'CANDU fuel channels (zirconium alloy tubes) are horizontal.',v:true}
 ]}
]},
{n:4, title:'High Power Channel Reactor (RBMK, Chernobyl type)', parts:[
 {h:'RBMK design', k:[
  '**Water cooled, graphite moderated**.',
  'Fuel: enriched UO₂ (**1.8% U-235**).',
  'Pumps and steam drums inside a concrete shield to protect operators from radioactive steam.'],
  qs:[
  ['What are the coolant and moderator in the RBMK?','Light water coolant; graphite moderator.'],
  {m:'RBMK fuel enrichment:',o:['0.7%','1.8%','2.3%','3.2%'],c:1},
  ['Why are the RBMK pumps and steam drums placed inside a concrete shield?','To protect operators against the radioactivity of the steam.']
 ]}
]},
{n:5, title:'Summary of the Main Thermal Reactor Types (table)', parts:[
 {h:'Fuel, moderator, coolant comparison', k:[
  'html:<table class="t"><tr><th>Type</th><th>Fuel</th><th>Moderator</th><th>Coolant</th><th>Outlet T</th><th>Pressure</th><th>Eff.</th></tr>'+
  '<tr><td>Magnox</td><td>Natural U metal, Mg-alloy clad</td><td>Graphite</td><td>CO₂</td><td>360 °C</td><td>300 psia</td><td>31%</td></tr>'+
  '<tr><td>AGR</td><td>UO₂ 2.3%, stainless steel clad</td><td>Graphite</td><td>CO₂</td><td>650 °C</td><td>600 psia</td><td>42%</td></tr>'+
  '<tr><td>PWR</td><td>UO₂ 3.2%, Zr alloy</td><td>Light water</td><td>Pressurized H₂O</td><td>317 °C</td><td>2235 psia</td><td>32%</td></tr>'+
  '<tr><td>BWR</td><td>UO₂ 2.4%, Zr alloy</td><td>Light water</td><td>Boiling H₂O</td><td>286 °C</td><td>1050 psia</td><td>32%</td></tr>'+
  '<tr><td>CANDU</td><td>Natural UO₂ 0.7%, Zr alloy</td><td>Heavy water</td><td>Pressurized D₂O</td><td>305 °C</td><td>1285 psia</td><td>30%</td></tr>'+
  '<tr><td>RBMK</td><td>UO₂ 1.8%</td><td>Graphite</td><td>Boiling H₂O</td><td>284 °C</td><td>1000 psia</td><td>31%</td></tr></table>'],
  qs:[
  {m:'Which thermal reactor has the highest steam-cycle efficiency in the summary table?',o:['PWR','Magnox','AGR (~42%)','CANDU'],c:2},
  {m:'Which reactor has the highest coolant pressure?',o:['BWR','PWR (2235 psia)','CANDU','AGR'],c:1},
  ['Which reactors use graphite as moderator?','Magnox, AGR and RBMK.'],
  ['Which reactors use natural (unenriched) uranium?','Magnox (natural U metal) and CANDU (natural UO₂).'],
  ['Compare the enrichments of AGR, PWR, BWR and RBMK.','AGR 2.3%, PWR 3.2%, BWR 2.4%, RBMK 1.8% U-235.'],
  {t:'The Magnox reactor coolant cannot undergo a change of phase, which is a safety benefit.',v:true,a:'CO₂ gas does not boil — a safety benefit listed in the table; Magnox can also be refuelled while running.'}
 ]}
]},
{n:6, title:'Advanced Reactors — LMFBR (Lead-cooled)', parts:[
 {h:'Liquid Metal Fast Breeder Reactor', k:[
  'Cooled by liquid metal, **totally unmoderated**, produces **more fuel than it consumes** (U-238 → Pu-239 by fast neutrons).',
  'Liquid metal does **not need high pressure**, even at very high temperature.',
  'Two types: lead-cooled and sodium-cooled.'],
  qs:[
  ['What are the three defining features of an LMFBR?','Cooled by liquid metal, totally unmoderated, and breeds more fuel than it consumes.'],
  ['Why doesn\'t the liquid metal coolant need to be pressurized?','Because liquid metals remain liquid (do not boil) even at very high temperatures.'],
  {m:'In an LMFBR, fissile Pu-239 is produced from:',o:['U-235','Th-232','U-238','Pu-240'],c:2}
 ]},
 {h:'Lead-cooled fast reactor', k:[
  'Excellent **radiation shielding**; allows very high temperatures.',
  'Lead is (mostly) **transparent to neutrons** → fewer neutrons lost; coolant doesn\'t become radioactive.',
  'Mostly **inert** → less explosion risk than sodium.',
  'Drawback: large amounts of lead → **toxicology and disposal** problems.'],
  qs:[
  ['List three advantages of lead as a coolant.','Excellent radiation shielding; allows very high temperature operation; mostly transparent to neutrons (few neutrons lost, coolant not activated); mostly inert (less explosion risk).'],
  ['What is the main drawback of lead coolant?','Large quantities of lead are problematic from toxicology and disposal points of view.'],
  {t:'Lead coolant becomes highly radioactive because it absorbs many neutrons.',v:false,a:'Lead is mostly transparent to neutrons, so the coolant does not become radioactive.'}
 ]}
]},
{n:7, title:'Sodium-Cooled Fast Reactor', parts:[
 {h:'Sodium coolant', k:[
  '**Most LMFBRs** are sodium-cooled.',
  'Sodium is easy to obtain and work with and **prevents corrosion** of immersed parts.',
  'Danger: sodium **explodes violently with water**.'],
  qs:[
  ['Which is the most common type of LMFBR?','Sodium-cooled.'],
  ['What is the main hazard of sodium coolant?','It explodes violently when exposed to water.'],
  ['Give two advantages of sodium coolant.','Relatively easy to obtain and work with, and it prevents corrosion of the reactor parts immersed in it.']
 ]}
]},
{n:8, title:'Molten Salt Reactor (MSR)', parts:[
 {h:'MSR fuel and heat path', k:[
  'Fuel = circulating liquid mixture of **sodium, zirconium and uranium fluorides**.',
  'Flows through **graphite core channels**.',
  'Heat → secondary coolant via intermediate heat exchanger → tertiary heat exchanger → power conversion.'],
  qs:[
  ['What is the fuel in the MSR (per the lecture)?','A circulating liquid mixture of sodium, zirconium and uranium fluorides.'],
  ['Describe the heat transfer path in an MSR.','Molten salt fuel → intermediate heat exchanger → secondary coolant → tertiary heat exchanger → power conversion system.'],
  {m:'The molten salt fuel in the MSR flows through channels made of:',o:['Zircaloy','Stainless steel','Graphite','SiC'],c:2}
 ]}
]},
{n:9, title:'Pebble Bed Modular Reactor (PBMR)', parts:[
 {h:'PBMR fuel pebbles', k:[
  '**Helium-cooled, graphite-moderated**.',
  'Fuel = spherical **pebbles 6 cm** in diameter of graphite containing tiny UO₂ spheres coated with **carbon and silicon carbide**.',
  'Coating **retains gaseous and volatile fission products**.'],
  qs:[
  ['Describe the PBMR fuel element.','Spherical graphite pebbles 6 cm in diameter containing tiny UO₂ spheres coated with carbon and silicon carbide.'],
  ['What is the purpose of the carbon/SiC coating on PBMR fuel particles?','To retain the gaseous and volatile fission products generated during operation.'],
  {m:'PBMR coolant and moderator are:',o:['Water / graphite','Helium / graphite','CO₂ / graphite','Sodium / none'],c:1}
 ]}
]},
{n:10, title:'Supercritical Water Reactor (SCWR)', parts:[
 {h:'SCWR', k:[
  'High temperature **(500–625 °C)**, high pressure, operates **above the critical point of water (374 °C, 22.1 MPa)**.',
  'Merges LWR technology with supercritical steam cycles.',
  'Thermal efficiency **44–48%**.'],
  qs:[
  ['What is the critical point of water?','374 °C and 22.1 MPa (217.75 atm).'],
  {m:'SCWR thermal efficiency is about:',o:['31–33%','40%','44–48%','60%'],c:2},
  ['What two technologies does the SCWR merge?','Light-water reactor technology and supercritical steam cycles.']
 ]}
]},
{n:11, title:'Very-High-Temperature Reactor (VHTR)', parts:[
 {h:'VHTR', k:[
  '**Graphite-moderated, helium-cooled**, once-through uranium fuel cycle.',
  'Core outlet temperature **1,000 °C**.',
  'Enables **hydrogen production** and process heat for the petrochemical industry.'],
  qs:[
  ['What is the core outlet temperature of the VHTR?','About 1,000 °C.'],
  ['Give two applications enabled by the VHTR\'s high temperature.','Hydrogen production and process heat for the petrochemical industry.'],
  {t:'The VHTR is water-cooled and graphite-moderated.',v:false,a:'It is helium-cooled and graphite-moderated.'}
 ]}
]}
]});
