LECTURES.push({
id:'fp-d', title:'Fission Product Behavior (D) — Bubbles & Gas Release', ar:'سلوك نواتج الانشطار — الجزء D (الفقاعات وتحرر الغازات)',
file:'D_Fission_product_behavior_in_nuclear_fuel.pdf',
slides:[
{n:1, title:'Swelling Due to Gas Bubbles', parts:[
 {h:'Fractional swelling', k:[
  'N = number of bubbles per unit volume (all same size): `ΔV/V = (4πR³/3) N` (bubble volume × number density).',
  'With a size distribution: `N = ∫₀^∞ N(R) dR` and `ΔV/V = (4π/3) ∫ R³ N(R) dR` (the slide writes it as 4π∫R²N(R)dR).'],
  qs:[
  ['Write the fractional swelling due to N equal-size bubbles of radius R.','ΔV/V = (4πR³/3)·N.'],
  ['What assumption does ΔV/V = (4πR³/3)N make?','All bubbles are the same size.'],
  ['How is N written for a bubble size distribution?','N = ∫₀^∞ N(R) dR.'],
  ['HW: UO₂ pellet of 2 cm³ with 100 bubbles/µm³: 60% have d = 10 nm and 40% d = 50 nm. Calculate swelling.',
   'R₁ = 5 nm = 5×10⁻³ µm, N₁ = 60 µm⁻³; R₂ = 25 nm = 2.5×10⁻² µm, N₂ = 40 µm⁻³. ΔV/V = (4π/3)[60(5×10⁻³)³ + 40(2.5×10⁻²)³] = 4.189×(7.5×10⁻⁶ + 6.25×10⁻⁴) = 4.189×6.325×10⁻⁴ ≈ 2.65×10⁻³ ≈ 0.265%. ΔV = 0.00265×2 cm³ ≈ 5.3×10⁻³ cm³.']
 ]}
]},
{n:2, title:'Overall Fission Gas Mass Balance', parts:[
 {h:'Gas balance', k:[
  '`Y_NG · F · t_irr = C + M`',
  'Y_NG = total cumulative yield of Xe+Kr (atoms/fission); F = fission rate density; C = gas atoms/cm³ **dissolved** in matrix; M = gas atoms/cm³ in **bubbles**.',
  'Uniform bubbles: `M = mN`; distribution: `M = ∫ m(R)N(R) dR`.',
  '`m(R) = (4πR³/3) / (B + (kT/2γ)R)`.'],
  qs:[
  ['Write the mass balance of fission gas in a unit volume of fuel (no release).','Y_NG·F·t_irr = C + M.'],
  ['Define C and M in the gas balance.','C = gas atoms per cm³ dispersed atomically in the matrix; M = gas atoms per cm³ contained in bubbles.'],
  ['Write the number of gas atoms in a bubble of radius R.','m(R) = (4πR³/3)/(B + (kT/2γ)R).'],
  {t:'The basic fractional-radius analysis distinguishes matrix bubbles from those on dislocations and grain boundaries.',v:false,a:'It does NOT distinguish between them.'}
 ]}
]},
{n:3, title:'Growth of Stationary Bubbles', parts:[
 {h:'Assumptions & derivation', k:[
  'Bubbles grow by absorbing continuously generated gas.',
  'Assumptions: (1) **all gas in bubbles**, none in matrix; (2) all bubbles **same size**, in mechanical equilibrium.',
  'Ideal gas: `PV = mkT`, `P = 2γ/R`, `V = 4/3 πR³` → `m = 8πγR²/(3kT)`.',
  '`R(t) = [(3/4π)(kT/2γ)(Y_NG F t_irr / N)]^{1/2}`',
  '`ΔV/V = (3/4π)^{1/2} [(kT/2γ) Y_NG F t_irr]^{3/2} / N^{1/2}`',
  'Example: N = 10¹⁷ cm⁻³ in UO₂, R ≈ 3.8 nm, 10% burn-up → **ΔV/V ≈ 2.3%**.'],
  qs:[
  ['State the two assumptions of the simple stationary bubble growth model.','(1) All gas is contained within bubbles (none in the matrix); (2) all bubbles are the same size and in mechanical equilibrium with the solid.'],
  ['Derive the number of gas atoms m in a bubble (ideal gas).','PV = mkT with P = 2γ/R and V = (4/3)πR³ → (2γ/R)(4/3πR³) = mkT → m = 8πγR²/(3kT).'],
  ['How does bubble radius grow with irradiation time in this model?','R ∝ (Y_NG F t_irr / N)^{1/2} — proportional to the square root of time.'],
  ['How does ΔV/V depend on t_irr and N?','ΔV/V ∝ (t_irr)^{3/2} / N^{1/2}.'],
  ['What swelling results for N = 10¹⁷ cm⁻³, R ≈ 3.8 nm at 10% burn-up?','About 2.3%.']
 ]}
]},
{n:4, title:'Fission Gas Release (FGR)', parts:[
 {h:'Where gas is released', k:['FGR occurs when gas reaches a space connected to the pin free volume: **fuel-cladding gap**, **central void**, **connected porosity**.'],
  qs:[
  ['When does fission gas release occur?','When gases reach any space connected to the free volume of the fuel pin — the fuel-cladding gap, central void, or interconnected porosity.']
 ]},
 {h:'Release mechanisms vs temperature', k:[
  '**< 1300 K**: gas mobility too low; only near-surface gas escapes by **recoil** (direct flight) and **knock-out**; affects outer **~10 µm**; small fraction.',
  '**1300–1900 K**: release by **diffusion**; gas collects at grain boundaries and is released when bubbles **interlink**.',
  '**> 1900 K**: gas driven by the **thermal gradient** to open gaps.'],
  qs:[
  ['Describe fission gas release mechanisms at low temperature (< 1300 K).','Gas mobility is too low; only gas formed very close to the surface escapes by recoil (direct flight of fission fragments) and knock-out; affects only the outer ~10 µm, a small fraction.'],
  ['What happens between 1300 and 1900 K?','Release by diffusion: gas collects at grain boundaries and is released when intergranular bubble density is large enough to interlink and open a pathway to the gap.'],
  ['What drives release above 1900 K?','The thermal gradient drives gas to open gaps in the fuel element.'],
  {m:'Release by diffusion and grain-boundary interlinkage dominates at:',o:['< 1300 K','1300–1900 K','> 1900 K','Room temperature'],c:1},
  ['Distinguish recoil from knock-out.','Recoil: direct flight of an energetic fission fragment out of the surface. Knock-out: interaction of a fission fragment (or gas atom) near the surface ejects gas atoms.']
 ]}
]}
]});
