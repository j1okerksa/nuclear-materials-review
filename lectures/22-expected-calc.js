LECTURES.push({
id:'exp-calc', group:'🎯 متوقع النهائي', label:'Set', title:'Expected Calculations', ar:'مسائل حسابية متوقعة، القانون مُعطى والحل خطوة بخطوة',
note:'الدكتور يعطي القانون في السؤال ويطلب التعويض، وبعدها غالباً يسأل عن السبب الفيزيائي. ركّز على تحويل الوحدات: نصف القطر مو القطر، kJ إلى J، الأيام إلى ثواني، °C إلى K.',
slides:[
{n:1,title:'Bubbles: pressure, gas atoms and swelling',parts:[
 {h:'Bubble pressure: p = 2γ/R (stress-free solid), γ = 1000 dyne/cm = 1 N/m',qs:[
  ['Calculate the gas pressure in UO₂ bubbles of radius 5 nm and 50 nm.','R = 5 nm: p = 2(1)/(5×10⁻⁹) = 4×10⁸ Pa = **400 MPa**.\nR = 50 nm: p = 2(1)/(50×10⁻⁹) = 4×10⁷ Pa = **40 MPa**.'],
  ['Why is the pressure higher in the smaller bubble?','Surface tension must be balanced by the gas pressure, and its effect is proportional to 1/R, so a smaller radius needs a higher pressure.']]},
 {h:'Gas atoms in a bubble: ideal gas m = 8πγR²/(3kT); real gas m = (4πR³/3)/(B + (kT/2γ)R)',qs:[
  ['Ideal gas: calculate m for R = 5 nm at 1500 K (γ = 1 N/m, k = 1.38×10⁻²³ J/K).','m = 8π(1)(5×10⁻⁹)² / (3 × 1.38×10⁻²³ × 1500) = 6.28×10⁻¹⁶ / 6.21×10⁻²⁰ ≈ **1.0×10⁴ atoms**.'],
  ['Real gas: calculate m for R = 50 Å using B = 85 Å³/atom and (kT/2γ)R ≈ R (Å³/atom).','Volume = (4π/3)(50)³ = 5.24×10⁵ Å³. 1/ρg = 85 + 50 = 135 Å³/atom.\nm = 5.24×10⁵/135 ≈ **3.9×10³ atoms**.'],
  ['Why does the ideal gas law overestimate the number of atoms in small bubbles?','In a small bubble the gas is very dense and the volume of the Xe atoms themselves (B = 85 Å³/atom) cannot be neglected, so fewer atoms fit.']]},
 {h:'Bubble swelling: ΔV/V = (4πR³/3)N',qs:[
  ['What bubble density gives 2% swelling if all bubbles have R = 5 nm?','R = 5×10⁻⁷ cm. N = 0.02 / [(4π/3)(5×10⁻⁷)³] = 0.02/5.24×10⁻¹⁹ = **3.8×10¹⁶ bubbles/cm³**.'],
  ['If R doubles while N stays constant, by what factor does swelling change?','By 2³ = **8 times**.']]}
]},
{n:2,title:'Fission gas balance and bubble growth',parts:[
 {h:'Gas balance: Y·F·t = C + M, with M = m·N',qs:[
  ['Y = 0.25 gas atoms/fission, F = 1×10¹³ fissions/cm³·s, t = 2×10⁷ s. Calculate the gas produced. If 20% stays dissolved, find C and M.','Produced = 0.25 × 10¹³ × 2×10⁷ = **5×10¹⁹ atoms/cm³**.\nC = 0.2 × 5×10¹⁹ = 1×10¹⁹; M = **4×10¹⁹ atoms/cm³**.'],
  ['With M = 4×10¹⁹ atoms/cm³ and N = 1×10¹⁷ bubbles/cm³, how many gas atoms are in each bubble?','m = M/N = 4×10¹⁹/10¹⁷ = **400 atoms per bubble**.']]},
 {h:'Growth: R ∝ (t/N)^½ and ΔV/V ∝ t^(3/2)/N^½',qs:[
  ['If irradiation time increases 4 times at constant N, how do R and ΔV/V change?','R increases by √4 = **2 times**; ΔV/V increases by 4^(3/2) = **8 times**.'],
  ['For the same amount of gas, why does a higher bubble density N reduce swelling?','The gas is divided among more, smaller bubbles. Small bubbles have higher pressure (2γ/R), so the gas is packed more densely and takes up less volume: ΔV/V ∝ 1/√N.']]}
]},
{n:3,title:'Yields, burn-up and fission energy',parts:[
 {h:'Decay chain A → B → C (stable)',qs:[
  ['IY(A) = 3.0%, IY(B) = 2.5%, IY(C) = 0.4%. Calculate CY(B) and the chain yield.','CY(A) = 3.0%. CY(B) = 2.5 + 3.0 = **5.5%**. Chain yield = 3.0 + 2.5 + 0.4 = **5.9%**.'],
  ['Why is the cumulative yield of Xe-135 much larger than its independent yield?','Most Xe-135 comes from the decay of its precursor I-135, not directly from fission.']]},
 {h:'Burn-up: 1 GWd = 8.64×10¹³ J ≈ fission of 1.05 kg of ²³⁵U',qs:[
  ['A 3000 MW(thermal) reactor with 90 tHM runs for 365 days. Calculate the burn-up and the mass of ²³⁵U fissioned.','Energy = 3 GW × 365 d = 1095 GWd. Burn-up = 1095/90 = **12.2 GWd/tHM**.\nMass ≈ 1095 × 1.05 = **1150 kg** (treating all fissions as ²³⁵U).'],
  ['What is the energy in joules for 1095 GWd?','1095 × 8.64×10¹³ = **9.46×10¹⁶ J**.'],
  ['Of 200 MeV per fission, how much is kinetic energy of the fragments and how much comes from fission-product decay?','Fragments: 80% → **160 MeV**. Decay: 7% → **14 MeV**.']]}
]},
{n:4,title:'Oxygen potential of fission-product oxides',parts:[
 {h:'P(O₂) = exp(ΔG°/RT)',qs:[
  ['Calculate P(O₂) for PdO at 1500 K if ΔG° = +50 kJ/mol.','exp(50000/(8.314×1500)) = exp(4.01) = **55 atm**. Such a high pressure is not available in the fuel, so Pd stays metallic.'],
  ['For MoO₂ take ΔG° = −350 kJ/mol. Compare P(O₂) at 1500 K and 1800 K.','1500 K: exp(−28.07) = **6.5×10⁻¹³ atm**. 1800 K: exp(−23.39) = **7.0×10⁻¹¹ atm**.\nWith ΔG° taken as constant, the oxide needs more oxygen at higher temperature.'],
  ['An oxide forms at 1400 K when P(O₂) = 1×10⁻¹⁰ atm. Find ΔG°.','ΔG° = RT ln P = 8.314 × 1400 × ln(10⁻¹⁰) = 11640 × (−23.03) = **−268 kJ/mol**.']]}
]},
{n:5,title:'Point defects and diffusion',parts:[
 {h:'Equilibrium vacancies: Cᵥ ≈ exp(−Eᵥ/kT), k = 8.6173303×10⁻⁵ eV/K (entropy term neglected)',qs:[
  ['Calculate Cᵥ at 600 K and 900 K for Eᵥ = 1.0 eV.','600 K: exp(−1/0.0517) = exp(−19.34) = **4.0×10⁻⁹**.\n900 K: exp(−1/0.0776) = exp(−12.89) = **2.5×10⁻⁶**, about 630 times more.'],
  ['Why does irradiated metal above 0.5 Tm look like annealed metal?','The thermal vacancy concentration rises exponentially with temperature and becomes comparable to the concentration made by irradiation, so defects anneal out.']]},
 {h:'Radiation diffusion: D_rad = DᵥCᵥ + DᵢCᵢ',qs:[
  ['Dᵥ = 1×10⁻¹³ m²/s, Cᵥ = 1×10⁻⁵, Dᵢ = 1×10⁻⁹ m²/s, Cᵢ = 1×10⁻⁹. Calculate D_rad.','DᵥCᵥ = 1×10⁻¹⁸; DᵢCᵢ = 1×10⁻¹⁸ → **D_rad = 2×10⁻¹⁸ m²/s**.'],
  ['Why is D_rad much larger than thermal diffusion at low temperature?','At low temperature there are very few thermal vacancies, while irradiation keeps producing vacancies and interstitials far above equilibrium.']]}
]},
{n:6,title:'Temperature windows from the melting point',parts:[
 {h:'Void swelling: 0.3 Tm < T < 0.5 Tm. Helium bubbles: T > 0.45 Tm. (Tm in kelvin)',qs:[
  ['Nickel melts at 1728 K. In what temperature range (°C) is void swelling expected?','0.3 × 1728 = 518 K = **245 °C**; 0.5 × 1728 = 864 K = **591 °C**. This matches the swelling graph for nickel, with its peak near 500 °C.'],
  ['Above what temperature do helium bubbles form in iron (Tm = 1811 K)?','0.45 × 1811 = 815 K = **542 °C**.'],
  ['Copper (Tm = 1358 K) is irradiated at 100 °C. Do you expect void swelling?','100 °C = 373 K → 373/1358 = **0.27 Tm**, below 0.3 Tm. Little swelling, because vacancies are practically immobile.']]}
]},
{n:7,title:'Moderation and solid swelling',parts:[
 {h:'ξ ≈ 6/(3A+2), c̄ = ln(Eₙ/kT)/ξ, k = 8.6173303×10⁻⁵ eV/K',qs:[
  ['Calculate c̄ in graphite (A = 12.011) at 300 K and 600 K for Eₙ = 2 MeV.','ξ = 0.1578. 300 K: **115.1**. 600 K: **110.7**.'],
  ['Why is c̄ lower at the higher temperature?','Thermal energy kT is higher, so the neutron has to lose less energy to come into equilibrium with the moderator.'],
  ['At what temperature is c̄ = 110 in graphite for a 2 MeV neutron?','c̄·ξ = 110 × 0.15776 = 17.353 → kT = 2×10⁶·e^(−17.353) = 0.0582 eV → **T ≈ 675 K**.']]},
 {h:'Solid fission-product swelling: ΔV/V = (Σ Yᵢvᵢ/v_U − 1)β',qs:[
  ['Data (Y; v/v_U): soluble 0.683; 1.00 — metallic 0.503; 0.36 — Ba+Sr 0.149; 1.74 — Cs+Rb+I+Te 0.238; 0.76 — others 0.027; 0.76. Find the swelling at 8 atom % burn-up.','Σ = 0.683 + 0.181 + 0.259 + 0.181 + 0.021 ≈ 1.324.\nΔV/V = 0.324 × 8% = **2.6%**.']]}
]}
]});
