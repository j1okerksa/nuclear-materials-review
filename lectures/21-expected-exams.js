(function(){const G=GRAPHS;
LECTURES.push({
id:'exp-exams', group:'🎯 متوقع النهائي', label:'Q', title:'Practice Final Exams (1–3)', ar:'ثلاث اختبارات تجريبية على أسلوب الدكتور',
note:'كل اختبار 8 أسئلة، «جاوب على 6 فقط» مثل اختبارات الدكتور. حاول تحل الاختبار كامل على ورقة قبل ما تفتح الإجابات. الأسئلة متوقعة من محتوى السلايدات، ومو مضمون إنها تجي.',
slides:[
{n:'1.1', title:'Practice Exam 1 — Gas-bubble swelling (calculation)', parts:[
 {h:'A UO₂ pellet of volume 3 cm³ contains 100 gas bubbles/µm³: 70% have a diameter of 20 nm and 30% have a diameter of 40 nm. Given: ΔV/V = (4πR³/3)·N', qs:[
  ['(i) Calculate the fractional swelling and the volume increase of the pellet.','R₁ = 10 nm = 0.010 µm, N₁ = 70 µm⁻³; R₂ = 20 nm = 0.020 µm, N₂ = 30 µm⁻³.\nΔV/V = (4π/3)[70(0.010)³ + 30(0.020)³] = 4.189 × (7.0×10⁻⁵ + 2.4×10⁻⁴) = **1.30×10⁻³ = 0.13%**.\nΔV = 1.30×10⁻³ × 3 cm³ = **3.9×10⁻³ cm³**.\n⚠️ Use the radius, not the diameter.'],
  ['(ii) Which bubble group causes most of the swelling, and what is the physical reason?','The 40 nm bubbles: 2.4×10⁻⁴ / 3.1×10⁻⁴ ≈ 77% of the swelling, although they are only 30% of the bubbles. Bubble volume scales with R³, so doubling the radius makes each bubble 8 times larger.']]}
]},
{n:'1.2', title:'Practice Exam 1 — Fission gas release', parts:[
 {h:'Describe and explain', qs:[
  ['(i) Describe the mechanism of fission gas release in the three temperature ranges of the fuel.','**Below 1300 K:** gas mobility is too low; only gas within ~10 µm of the surface escapes, by recoil and knock-out (small fraction).\n**1300–1900 K:** gas diffuses to grain boundaries; intergranular bubbles interlink and open a path to the gap.\n**Above 1900 K:** gas is driven by the thermal gradient to open gaps.'],
  ['(ii) What are two harmful effects of fission gas on fuel or cladding performance?','Gas in bubbles makes the fuel swell, which promotes fuel–cladding contact and stresses the cladding; it also lowers fuel thermal conductivity, so fuel temperature rises. Released Xe and Kr raise the internal gas pressure on the cladding.']]}
]},
{n:'1.3', title:'Practice Exam 1 — Choose the correct answer', parts:[
 {h:'Five items', qs:[
  {m:'(i) Fission gases that always precipitate as bubbles in the fuel are:',o:['Cs and I','Xe and Kr','Ru and Pd','Sr and Ba'],c:1},
  {m:'(ii) Void swelling is expected in the temperature interval:',o:['T < 0.1 Tm','0.3 Tm < T < 0.5 Tm','0.6 Tm < T < 0.8 Tm','T > 0.9 Tm'],c:1},
  {m:'(iii) Radiation-induced segregation in austenitic steel leads, at grain boundaries, to:',o:['Enrichment of Cr and depletion of Ni','Enrichment of Ni and depletion of Cr','Enrichment of both','No change'],c:1},
  {m:'(iv) Crosslinking of an irradiated polymer results in:',o:['Increased elongation','Increased tensile strength and modulus','Gas generation and brittleness only','Return to a liquid state'],c:1},
  {m:'(v) A fission product found as metallic inclusions in oxide fuel is:',o:['La','Ru','Sr','Y'],c:1}]}
]},
{n:'1.4', title:'Practice Exam 1 — Void swelling and temperature', parts:[
 {h:'Explain', qs:[
  ['(i) What is the difference between a void and a bubble?','A bubble contains gas (e.g. helium) and grows slowly by gas accumulation. A void is totally or partially vacuum-filled and can grow rapidly by absorbing vacancies, with no more gas needed.'],
  ['(ii) Void swelling is small at low and at high temperature. Give the physical reason for each.','**Low T:** vacancies are practically immobile, so they cannot reach voids.\n**High T:** voids emit vacancies thermally, which counterbalances the vacancy flux from irradiation (loss of supersaturation). Swelling therefore peaks at an intermediate temperature.']]}
]},
{n:'1.5', title:'Practice Exam 1 — Write √ or ×', parts:[
 {h:'Five statements', qs:[
  {t:'(i) La₂O₃ needs a higher oxygen partial pressure to form than PdO.',v:false,a:'La₂O₃ is the most stable oxide, so it needs a very small oxygen partial pressure.'},
  {t:'(ii) In irradiated zirconium, vacancy loops and interstitial loops are equally common.',v:true},
  {t:'(iii) Radiation creep occurs at stresses far below the yield stress.',v:true},
  {t:'(iv) Void lattices form more easily in fcc metals than in bcc metals.',v:false,a:'They form much more easily in bcc metals.'},
  {t:'(v) The electrical conductivity of a metal increases after irradiation.',v:false,a:'Electrical and thermal conductivities both decrease.'}]}
]},
{n:'1.6', title:'Practice Exam 1 — Complete the reactions and relations', parts:[
 {h:'Fill in the blanks', qs:[
  ['(i) ¹⁰B + n → ⁷Li + ........','⁴He (an alpha particle).'],
  ['(ii) ⁵⁸Ni + n → ........ + γ','⁵⁹Ni.'],
  ['(iii) ⁵⁹Ni + n → ........ + ⁴He','⁵⁶Fe (4.67 MeV released, as given on the slide).'],
  ['(iv) Cumulative yield: CY(B) = IY(B) + ........','CY(A), the cumulative yield of its parent.'],
  ['(v) D_rad = DᵥCᵥ + ........','DᵢCᵢ.']]}
]},
{n:'1.7', title:'Practice Exam 1 — Classes of fission products', parts:[
 {h:'Describe', qs:[
  ['(i) Name the four classes of fission products in oxide fuel and give two examples of each.','(1) Fission gases and volatiles: Xe, Kr, I, Cs.\n(2) Metallic precipitates: Ru, Rh, Pd, Tc, Mo.\n(3) Oxide precipitates: Sr, Ba, Zr.\n(4) Oxides dissolved in the matrix: Y, La, Ce, Nd.'],
  ['(ii) What happens in the UO₂ lattice when La³⁺ replaces U⁴⁺?','Charge neutrality must be restored. At low oxygen potential an oxygen ion is removed, leaving an anion vacancy. At high oxygen potential U⁴⁺ ions are oxidized to U⁵⁺.']]}
]},
{n:'1.8', title:'Practice Exam 1 — Use the graph', parts:[
 {h:'Volume swelling as a function of dose', qs:[
  ['Name regions A, B, C and D and explain what happens to the voids in each one.','**A – nucleation period:** voids nucleate; almost no swelling.\n**B – transient swelling:** voids start to grow and swelling speeds up.\n**C – steady state:** swelling is almost linear with dose.\n**D – saturation:** voids are large, so new radiation defects contribute relatively less and swelling levels off.',G.stages,'rad-c_4_1']]}
]},

{n:'2.1', title:'Practice Exam 2 — Elemental yield (calculation)', parts:[
 {h:'Fuel is irradiated for 100 days at a fission rate of 1.5×10¹³ fissions/cm³·s. Measured Mo concentrations (atoms/cm³): Mo-95 = 8.0×10¹⁸, Mo-97 = 7.6×10¹⁸, Mo-98 = 7.5×10¹⁸, Mo-100 = 8.0×10¹⁸. Given: Yᵢ = ΣNᵢ,A /(F·t)', qs:[
  ['(i) Calculate the elemental yield of Mo.','ΣN = (8.0 + 7.6 + 7.5 + 8.0)×10¹⁸ = 3.11×10¹⁹ atoms/cm³.\nt = 100 × 86400 = 8.64×10⁶ s → F·t = 1.296×10²⁰ fissions/cm³.\n**Y = 3.11×10¹⁹ / 1.296×10²⁰ = 0.24 (24%)**, i.e. about 24 Mo atoms per 100 fissions.'],
  ['(ii) Why do we add all the isotopes of Mo together?','Fuel behavior depends on the chemical element, not the isotope: isotopes of one element behave the same chemically (as with ¹³³Cs, ¹³⁵Cs and ¹³⁷Cs).']]}
]},
{n:'2.2', title:'Practice Exam 2 — Oxygen pressure and oxide stability (calculation)', parts:[
 {h:'At 1600 K two fission-product oxides have ΔG° = −500 kJ/mol (oxide X) and −250 kJ/mol (oxide Y). Given: P(O₂) = exp(ΔG°/RT), R = 8.314 J/K·mol', qs:[
  ['(i) Calculate the oxygen partial pressure needed to form each oxide.','RT = 8.314 × 1600 = 13302 J/mol.\nX: exp(−500000/13302) = exp(−37.59) = **4.7×10⁻¹⁷ atm**.\nY: exp(−250000/13302) = exp(−18.79) = **6.9×10⁻⁹ atm**.\n⚠️ Convert kJ to J.'],
  ['(ii) Which oxide is more stable, and what does this mean for its state in the fuel?','X is more stable: its more negative ΔG° means it forms at a much lower oxygen pressure. Elements like X (e.g. La) are found as oxides, while elements whose oxides need high oxygen pressure (e.g. Pd) stay metallic.']]}
]},
{n:'2.3', title:'Practice Exam 2 — Choose the correct answer', parts:[
 {h:'Five items', qs:[
  {m:'(i) A typical number of atoms displaced in one cascade by a fission neutron is about:',o:['50','500','50 000','5×10⁹'],c:2},
  {m:'(ii) Stage III of defect recovery in Cu is associated with:',o:['Interstitial migration','Vacancy migration','Void growth','Melting'],c:1},
  {m:'(iii) In ODS alloys, oxide dispersoids reduce helium embrittlement because they:',o:['Produce more helium','Act as sinks that trap helium','Dissolve in the matrix','Lower the melting point'],c:1},
  {m:'(iv) The total yield of stable fission gas (Xe + Kr) is about:',o:['2.5%','25%','60%','200%'],c:1,a:'About 0.25 gas atoms per fission.'},
  {m:'(v) Swelling is most common in:',o:['bcc ferritic steels','fcc austenitic steels and Ni alloys','SiC below 200 °C','Polymers'],c:1}]}
]},
{n:'2.4', title:'Practice Exam 2 — Helium in reactor materials', parts:[
 {h:'Explain', qs:[
  ['(i) What is high-temperature helium embrittlement?','Under tensile stress at high temperature, helium-filled cavities form preferentially at grain boundaries and cause a pronounced loss of grain-boundary strength. These cavities resist thermal annealing.'],
  ['(ii) Which two elements in an alloy control helium production, and why is low-dose helium swelling worse in thermal reactors?','Boron and nickel. Thermal reactors produce more helium at low dose and at a lower dose rate than fast reactors.']]}
]},
{n:'2.5', title:'Practice Exam 2 — Write √ or ×', parts:[
 {h:'Five statements', qs:[
  {t:'(i) Zr⁴⁺ dissolving in UO₂ creates oxygen vacancies to keep charge neutrality.',v:false,a:'Zr has the same 4+ charge as U⁴⁺, so neutrality does not change.'},
  {t:'(ii) Amorphization by irradiation occurs more easily at low temperature.',v:true},
  {t:'(iii) Average cascade cluster size is larger in bcc than in fcc metals.',v:false,a:'It is substantially larger in fcc metals.'},
  {t:'(iv) Radiation hardening is accompanied by lower uniform elongation and lower fracture toughness.',v:true},
  {t:'(v) Large gas bubbles (R > 1000 Å) behave like a perfect gas.',v:true}]}
]},
{n:'2.6', title:'Practice Exam 2 — Complete the following', parts:[
 {h:'Fill in the blanks', qs:[
  ['(i) Point defects created by irradiation can ........, ........ or ........','Recombine, migrate by diffusion, or diffuse to sinks.'],
  ['(ii) SiC shows ........ up to about 200 °C, ........ between 200 and 1000 °C, and ........ above 1000 °C.','Amorphization; point-defect swelling; void swelling.'],
  ['(iii) Nano-precipitates of ........ and ........ harden and embrittle LWR pressure vessels.','Cu and Mn.'],
  ['(iv) The two main results of polymer irradiation are ........ and ........','Crosslinking and chain scission.'],
  ['(v) The fractional increase in fuel volume relative to its initial volume is called ........','Swelling.']]}
]},
{n:'2.7', title:'Practice Exam 2 — Improving radiation resistance', parts:[
 {h:'Describe', qs:[
  ['(i) How can the radiation resistance of a structural material be improved?','Create sinks that capture migrating defects and help them recombine: grain boundaries (grain size and orientation), trace elements, introduced sinks, and finely dispersed stable precipitates such as yttrium oxide.'],
  ['(ii) Why does a fine dispersion of nanoscale precipitates reduce void swelling?','It gives a high sink strength, so vacancies and interstitials recombine at the precipitates instead of vacancies collecting in voids.']]}
]},
{n:'2.8', title:'Practice Exam 2 — Use the graph', parts:[
 {h:'Recovery of radiation defects in copper on annealing', qs:[
  ['Explain what happens in each of the five stages.','**I:** self-interstitial atoms start to migrate.\n**II:** long-range migration of interstitial clusters and interstitial–impurity complexes.\n**III:** vacancies migrate.\n**IV:** vacancy clusters and vacancy–solute complexes migrate.\n**V:** vacancy clusters from cascades dissociate thermally.\nOverall, the fraction of surviving defects falls as annealing temperature rises.',G.recovery,'rad-c_8_1']]}
]},

{n:'3.1', title:'Practice Exam 3 (whole course) — Moderators (calculation)', parts:[
 {h:'Compare beryllium (A = 9.012 u) and carbon (A = 12.011 u) as moderators at 600 K for Eₙ = 2 MeV. Given: ξ ≈ 6/(3A+2), c̄ = ln(Eₙ/kT)/ξ, k = 8.6173303×10⁻⁵ eV/K', qs:[
  ['(i) Calculate the average number of collisions in each material.','kT = 0.0517 eV → ln(2×10⁶/0.0517) = 17.47.\nBe: ξ = 6/29.04 = 0.2066 → **c̄ ≈ 84.5**.\nC: ξ = 6/38.03 = 0.1578 → **c̄ ≈ 110.7**.'],
  ['(ii) Why does carbon need more collisions? What is the physical reason?','Energy transfer is most efficient when the target mass is close to the neutron mass. Carbon is heavier, so the neutron loses less energy per collision (smaller ξ).'],
  ['(iii) If the temperature decreases, does c̄ increase or decrease? Why?','It increases. The final thermal energy kT is lower, so the neutron must lose more energy to reach equilibrium with the moderator.']]}
]},
{n:'3.2', title:'Practice Exam 3 — Describe reactors', parts:[
 {h:'State the coolant, moderator, fuel and cladding', qs:[
  ['(i) Advanced Gas-Cooled Reactor (AGR)','Coolant: CO₂ gas. Moderator: graphite. Fuel: enriched UO₂ (2.3% ²³⁵U). Cladding: stainless steel.'],
  ['(ii) Boiling Water Reactor (BWR)','Coolant and moderator: light water. Fuel: enriched UO₂ (2.4% ²³⁵U). Cladding: zirconium alloy.'],
  ['(iii) Sodium-cooled fast breeder reactor','Coolant: liquid sodium. Moderator: none. Fuel: mixed oxide (U,Pu)O₂. Cladding: stainless steel.'],
  ['(iv) CANDU','Coolant and moderator: heavy water. Fuel: natural (unenriched) UO₂. Cladding: **zirconium alloy** (not stainless steel).']]}
]},
{n:'3.3', title:'Practice Exam 3 — Choose the correct answer', parts:[
 {h:'Five items', qs:[
  {m:'(i) The moderator with the highest moderating ratio is:',o:['Light water','Heavy water','Graphite','Beryllium'],c:1},
  {m:'(ii) The cladding of choice in fast breeder reactors is:',o:['Zirconium alloy','Austenitic stainless steel','Magnox','Aluminium'],c:1},
  {m:'(iii) Compared with UO₂, UN has:',o:['Lower metal-atom density','Better thermal conductivity','Lower thermal conductivity','CaF₂ structure'],c:1},
  {m:'(iv) Helium as a coolant needs rapid circulation because of its:',o:['High reactivity','Low heat capacity','High neutron capture','High density'],c:1},
  {m:'(v) UO₂ is preferred to uranium metal at high temperature because it:',o:['Has better thermal conductivity','Has no phase changes and a high melting point','Is ductile','Has higher uranium density'],c:1}]}
]},
{n:'3.4', title:'Practice Exam 3 — Graphite and zirconium under irradiation', parts:[
 {h:'Explain', qs:[
  ['(i) What changes does irradiation cause in graphite, and what is their origin?','**Dimensional changes and growth:** c increases and a decreases, mostly at constant volume. The origin is interstitial dislocation loops. Also: thermal resistance doubles, and strength, Young\'s modulus and creep rate increase.'],
  ['(ii) What changes does irradiation cause in zirconium alloys?','Dislocation loops form, giving hardening, lower ductility, accelerated creep and growth. There is no significant void formation.']]}
]},
{n:'3.5', title:'Practice Exam 3 — Write √ or ×', parts:[
 {h:'Five statements', qs:[
  {t:'(i) Austenitic stainless steel has a face-centred cubic structure.',v:true},
  {t:'(ii) Liquid-metal coolants must be kept at high pressure.',v:false,a:'They do not need high pressure even at very high temperature.'},
  {t:'(iii) Uranium isotopes are separated by chemical methods.',v:false,a:'Isotopes are chemically identical, so physical methods based on mass are used.'},
  {t:'(iv) The boiling water reactor needs shielding around its turbine.',v:true},
  {t:'(v) Hydrogen is dissolved in reactor water to suppress radiolysis and oxygen production.',v:true}]}
]},
{n:'3.6', title:'Practice Exam 3 — Complete the reactions', parts:[
 {h:'Fuel processing', qs:[
  ['(i) UO₃ + H₂ → ........ + H₂O','UO₂.'],
  ['(ii) UF₄ + 2Ca → ........ + 2CaF₂','U (uranium metal).'],
  ['(iii) UO₃ + 2H⁺ → ........ + H₂O','UO₂²⁺ (uranyl ion).'],
  ['(iv) UO₂²⁺ + 3SO₄²⁻ → ........','UO₂(SO₄)₃⁴⁻.'],
  ['(v) 2R₃N + ........ → (R₃NH)₂SO₄','H₂SO₄.']]}
]},
{n:'3.7', title:'Practice Exam 3 — Solid fission-product swelling (calculation)', parts:[
 {h:'For a UO₂ fuel, Σ Yᵢ(vᵢ/v_U) = 1.324. Given: (ΔV/V) = (Σ Yᵢvᵢ/v_U − 1)·β', qs:[
  ['(i) Calculate the solid swelling at 3 atom % burn-up, and the burn-up that gives 4% swelling.','ΔV/V = 0.324 × 3% = **0.97%**.\nβ = 4% / 0.324 = **12.3 atom %**.'],
  ['(ii) Why are Xe and Kr not included, and what must be added for the total swelling?','This equation covers solid fission products only. Xe and Kr form gas bubbles, so their swelling is calculated separately with ΔV/V = (4πR³/3)N and then added.']]}
]},
{n:'3.8', title:'Practice Exam 3 — Use the graph', parts:[
 {h:'Stress–strain curves of irradiated ferritic-martensitic steel', qs:[
  ['Use the graph to explain the effect of irradiation temperature on strength and ductility.','At 200–300 °C the irradiated steel reaches about 800 MPa, well above the unirradiated yield band: **irradiation hardening**, caused by defect clusters and loops that block dislocations. Uniform elongation is small.\nAbove about 400 °C the strength falls back to the unirradiated level, because the defects **anneal out** and hardening disappears.',G.harden,'rad-c_6_2']]}
]}
]});
})();
