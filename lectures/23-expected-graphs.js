(function(){const G=GRAPHS;
LECTURES.push({
id:'exp-graphs', group:'🎯 متوقع النهائي', label:'Graph', title:'Expected Graph Questions', ar:'اشرح من الرسم البياني',
note:'الدكتور يعطي رسم ويقول «استخدم الرسم لتشرح». طريقة الإجابة: وش على المحورين، كيف يتغير المنحنى، ثم السبب الفيزيائي. الرسوم هنا تخطيطية رسمتها على شكل رسوم السلايدات، فارجع للسلايد للقيم الدقيقة.',
slides:[
{n:1,title:'Void swelling and temperature',parts:[{h:'Radiation Damage B, page 3',qs:[
 ['Describe the swelling of nickel with irradiation temperature and explain both sides of the peak.','Swelling rises from about 300 °C, peaks near 500 °C (about 0.15%), then falls to zero near 750 °C.\n**Low T side:** vacancies are practically immobile, so voids cannot grow.\n**High T side:** voids emit vacancies, which cancels the incoming flux (loss of supersaturation).',G.swellT,'rad-b_3_3']]}]},
{n:2,title:'Helium bubble formation with time',parts:[{h:'Radiation Damage C, page 5',qs:[
 ['Curves 1, 2 and 3 are helium concentration, bubble concentration and bubble radius. Match and explain them.','**1 = helium concentration (C_He):** rises, reaches a maximum when nucleation is fastest, then drops as bubbles absorb the helium.\n**2 = bubble concentration (C_B):** rises during nucleation, then saturates.\n**3 = bubble radius (r_B):** grows by gas absorption, then faster by vacancy condensation, when bubbles become voids.',G.helium,'rad-c_5_1']]}]},
{n:3,title:'Irradiation creep and thermal creep',parts:[{h:'Radiation Damage C, page 4',qs:[
 ['Which curve is irradiation creep? What does the graph show?','X is irradiation creep, Y is thermal creep. At the same stress and temperature (138 MPa, 454 °C) thermal creep is negligible, while strain under irradiation rises quickly and then increases steadily with time. So radiation plus load deforms the steel far below its yield stress.',G.creep,'rad-c_4_2']]}]},
{n:4,title:'Radiation-induced segregation',parts:[{h:'Radiation Damage C, page 1',qs:[
 ['Identify elements P and Q in irradiated 304 stainless steel, and explain why the change at the grain boundary is dangerous.','P is **chromium**, which falls from about 19% to 13% at the boundary. Q is **nickel**, which rises from about 9% to 12%.\nLess Cr means less corrosion protection there, so the boundary becomes a preferred site for corrosion and stress corrosion cracking.',G.ris,'rad-c_1_2']]}]},
{n:5,title:'Fission yield curve',parts:[{h:'Fission Products A, page 2',qs:[
 ['Describe the shape of the curve and the difference between ²³⁵U and ²³⁹Pu.','The curve has two peaks because fission is **asymmetric**: a light group near A ≈ 95 and a heavy group near A ≈ 139. Symmetric fission in the middle has a very low yield.\nFor ²³⁹Pu the light peak shifts to higher mass number.',G.yield,'fp-a_2_2']]}]},
{n:6,title:'Gas density in bubbles',parts:[{h:'Fission Products C, page 6',qs:[
 ['Explain regions M and N of the graph.','**M – small bubbles (R < 10 Å):** dense gas; 1/ρg is constant at B = 85 Å³/atom.\n**N – large bubbles (R > 1000 Å):** perfect-gas limit; 1/ρg = (kT/2γ)R, so it increases linearly with R.\nReason: pressure 2γ/R falls as the bubble grows, so the gas becomes less dense.',G.rho,'fp-c_6_1']]}]},
{n:7,title:'Irradiation swelling of uranium',parts:[{h:'Fuels, page 3',qs:[
 ['Compare the materials and state the best choice for metallic fuel.','High-purity uranium swells extremely (more than 70% below 2000 MWd/t). Adding Al reduces swelling, and **adjusted uranium** swells least (about 5% near 6000 MWd/t). So trace additions (Fe, Al, C, Si, Ni) are used in Magnox fuel.',G.uswell,'fuels_3_2']]}]},
{n:8,title:'Void size distribution with dose',parts:[{h:'Radiation Damage B, page 5',qs:[
 ['How do void size and the shape of the distribution change with dose?','With dose from 9 to 80 dpa the peak moves to larger sizes (about 10 nm to 50 nm), and the distribution becomes lower and wider. Voids keep growing with dose, and their sizes become less uniform.',G.voidsize,'rad-b_5_1']]}]},
{n:9,title:'Operating conditions of reactor materials',parts:[{h:'Radiation Effects A, page 1',qs:[
 ['Which reactor materials do positions 1, 2, 3 and 4 represent?','**1 = thermal reactor** materials (low temperature, about 1–10 dpa).\n**2 = fast reactor** materials (similar temperature, higher dose).\n**3 = HTR** materials (high temperature, moderate dose).\n**4 = fusion** materials (high temperature and the highest dose), which is why they are the hardest to develop.',G.window,'rad-a_1_1']]}]},
{n:10,title:'Hydrogen release from polymers',parts:[{h:'Radiation Damage B, page 9',qs:[
 ['What does the graph show, and how could it be used in practice?','Hydrogen release is **proportional to dose** (a straight line through the origin). Knowing the slope, the released gas can be predicted from the dose, or the dose estimated from the gas.',G.h2,'rad-b_9_2']]}]},
{n:11,title:'Alloying effect on dislocation loops',parts:[{h:'Radiation Damage C, page 10',qs:[
 ['The graph shows loop density in Cu divided by that in Cu-5%Ni. Give two conclusions.','(1) The ratio is always far below 1, so loop density is **higher in the alloy** at every damage rate.\n(2) The ratio rises with damage rate, so the **difference gets smaller** at higher rates.',G.looprate,'rad-c_10_1']]}]}
]});
LECTURES.push({
id:'exp-why', group:'🎯 متوقع النهائي', label:'Topic', title:'Explain Why / Compare', ar:'علّل وقارن: «وش السبب الفيزيائي؟»',
note:'أسئلة قصيرة على نمط «Explain why» و«What is the physical reason». اكتب إجابتك في سطرين، ثم قارنها.',
slides:[
{n:1,title:'Fission products and fuel',parts:[{h:'Explain why',qs:[
 ['Why do some fission products form oxides while others stay metallic?','It depends on their affinity for oxygen. Elements with very negative ΔG° (La, Zr, Sr, Ba) form oxides at tiny oxygen pressures; noble metals (Ru, Rh, Pd) would need high oxygen pressure, so they stay metallic.'],
 ['Why does fission-gas release increase strongly with fuel temperature?','Gas mobility rises with temperature: at low T gas is trapped, at medium T it diffuses to grain boundaries and interlinks, and at high T it is driven by the thermal gradient to open gaps.'],
 ['Why is the cladding called the first barrier in the fuel rod?','The pellets inhibit the release of fission products, while the cladding is the first barrier that keeps radioactive products from reaching the coolant.'],
 ['Why does fission-gas swelling raise the fuel temperature?','Gas bubbles have low thermal conductivity, so heat leaves the pellet less easily.'],
 ['Why are Ba and Sr important for solid swelling even though their yield is small?','They form separate zirconate phases with a large relative volume (v/v_U = 1.74).']]}]},
{n:2,title:'Radiation damage in metals',parts:[{h:'Explain why',qs:[
 ['Why does irradiation make a metal harder but more brittle?','Defect clusters and dislocation loops block dislocation motion. Yield strength rises, but uniform elongation and fracture toughness fall.'],
 ['Why does only a small part of the displaced atoms cause damage?','90–99% recombine with vacancies. Only the remaining stable defects change the properties.'],
 ['Why do phosphorus and sulphur at grain boundaries harm steel?','They weaken cohesion along the boundary, which reduces toughness and makes it a preferred corrosion site.'],
 ['Why did the head of the PWR baffle bolt show no voids although it had the highest dose (19.5 dpa)?','It was cooled by the coolant (about 320 °C). The shank was hotter (about 340 °C) because of gamma heating, so voids grew there. Temperature was the dominant factor.'],
 ['Why are metals little affected by ionization, unlike polymers?','Metals share their valence electrons, so lost electrons are replaced at once. In polymers ionization breaks covalent bonds and forms free radicals.']]}]},
{n:3,title:'Compare',parts:[{h:'Give two or three differences',qs:[
 ['Compare crosslinking and chain scission.','**Crosslinking** joins chains: lower elongation, higher tensile strength and modulus.\n**Chain scission** cuts chains: brittleness, fracture, gas generation, sometimes a return to liquid.'],
 ['Compare growth, swelling and creep.','**Swelling:** volume increases (voids, bubbles).\n**Growth:** dimensions change differently in different directions with no applied stress (Zr, U, graphite).\n**Creep:** permanent deformation under an applied stress.'],
 ['Compare recoil and knock-out.','**Recoil:** the energetic fission fragment itself flies out through the surface.\n**Knock-out:** a fission fragment or fast atom hits a gas atom near the surface and ejects it. Both affect only the outer ~10 µm.'],
 ['Compare radiation damage in LWRs and in fast reactors.','**LWR:** vessel embrittlement, dimensional stability of fuel components, segregation with irradiation-assisted stress corrosion cracking.\n**Fast reactor:** much higher dose, so swelling, irradiation creep and helium voids/bubbles dominate.'],
 ['Compare 9%Cr and 12%Cr ODS steels.','9%Cr: radiation-resistant martensitic matrix. 12%Cr: fully ferritic with better corrosion resistance.']]}]},
{n:4,title:'Materials selection',parts:[{h:'Choose and justify',qs:[
 ['A thermal reactor and a fast breeder each need a cladding. Choose one for each and justify.','**Thermal: Zr alloy**, because its capture cross-section is about 30 times lower than iron.\n**Fast: stainless steel**, because it handles about 100 dpa and 250–700 °C liquid metal.'],
 ['A structural material must work at 900 °C in a reactor. Suggest two options.','From the > 800 °C group: Ni-based alloys, advanced ODS and refractory systems, SiC composites, graphite or carbon–carbon composites.'],
 ['You need a coolant at low pressure and very high temperature. Suggest one and give a drawback.','Sodium (reacts violently with water), lead (toxicity and disposal), or a molten salt such as FLiBe.']]}]}
]});
})();
