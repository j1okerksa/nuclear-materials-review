LECTURES.push({
id:'fp-a', title:'Fission Product Behavior (A) — Fission Yields', ar:'سلوك نواتج الانشطار — الجزء A (حصيلة الانشطار)',
file:'A_Fission_product_behavior_in_nuclear_fuel.pdf',
slides:[
{n:1, title:'Outline', parts:[
 {h:'Topics of the chapter', k:['1. Fission yields • 2. Solid fission product behavior • 3. Fuel swelling • 4. Fuel gas release.'],
  qs:[
  ['List the four topics of fission product behavior studied.','Fission yields, solid fission product behavior, fuel swelling, and fuel gas release.']
 ]}
]},
{n:2, title:'Fission Energy, Burn-up Units & Yield Curves', parts:[
 {h:'Asymmetric fission & energy distribution', k:[
  'U-235/Pu-239 split **asymmetrically** into fragments with A centred around **95** (Br, Kr, Zr) and **139** (I, Xe, Ba).',
  'Total **~200 MeV/fission**: fragment KE **80%**, neutrons **3%**, gamma + neutrinos **10%**, decay of fission products **7%**.'],
  qs:[
  ['Around which mass numbers are fission fragments centred?','A ≈ 95 (e.g. Br, Kr, Zr) and A ≈ 139 (e.g. I, Xe, Ba).'],
  ['How much energy is released per fission?','About 200 MeV.'],
  ['Give the distribution of fission energy.','Kinetic energy of fragments 80%; emitted neutrons 3%; gamma rays and neutrinos 10%; radioactive decay of fission products 7%.'],
  {m:'What fraction of fission energy appears as kinetic energy of fission fragments?',o:['3%','7%','10%','80%'],c:3}
 ]},
 {h:'Burn-up unit GWd/tHM', k:[
  'Energy extracted expressed as **GWd/tHM** (gigawatt-day per metric ton of heavy metal at start of irradiation).',
  '**1 GWd = 8.64×10¹³ J** ≈ fission of **~1.05 kg of U-235**.'],
  qs:[
  ['What does GWd/tHM mean?','Gigawatt-day per metric ton of heavy metal present in the fuel at the beginning of irradiation — a unit of burn-up.'],
  ['How many joules is 1 GWd and how much U-235 does it correspond to?','8.64×10¹³ J, corresponding to the fission of ~1.05 kg of U-235.'],
  ['Verify 1 GWd = 8.64×10¹³ J.','1×10⁹ W × 86400 s = 8.64×10¹³ J.']
 ]},
 {h:'Chain yield curves', k:['Chain yields vs mass number (double-humped) for fast and thermal spectra; peaks **shift to higher mass** for Pu-239 compared with U-235.'],
  qs:[
  {t:'Comparing U-235 to Pu-239, the yield peaks shift to higher mass numbers for Pu-239.',v:true},
  ['What is the shape of the fission yield vs mass number curve?','Double-humped (asymmetric fission), with peaks near A≈95 and A≈139.']
 ]}
]},
{n:3, title:'Forms & Classes of Fission Products', parts:[
 {h:'Solid vs gaseous fission products', k:[
  'Two forms: **solid** or **gaseous**, distinguished by the gas tendency to form **bubbles**.',
  'Completely soluble FPs that **replace heavy-metal atoms** and **do not nucleate bubbles** = solid FPs.'],
  qs:[
  ['How are solid and gaseous fission products distinguished?','By the gaseous products\' tendency to organize into bubbles in the fuel; soluble products that replace heavy-metal atoms and don\'t form bubbles are "solid".']
 ]},
 {h:'Four classes of fission products', k:[
  '1. **Fission gases & volatiles**: Br, Kr, Rb, I, Xe, Cs, Te.',
  '2. **Metallic precipitates**: Mo, Tc, Ru, Rh, Pd, Ag, Cd, In, Sn, Sb, Se, Te.',
  '3. **Oxide precipitates**: Rb, Sr, Zr, Nb, Mo, Se, Te, Cs, Ba.',
  '4. **Dissolved as oxides in matrix**: Rb, Sr, Y, Zr, Nb, La, Ce, Pr, Nd, Pm, Sm, Eu.',
  'Elemental yields for ²³⁵U: Y + rare earths 0.534 (highest), Zr+Nb 0.298, Ru+Tc+Rh+Pd 0.263, Xe+Kr 0.251, Mo 0.240, Cs+Rb 0.226, Ba+Sr 0.149. For ²³⁹Pu the noble metals rise to 0.516.'],
  qs:[
  ['List the four classes of fission products.','(1) Fission gases and volatiles; (2) metallic precipitates; (3) oxide precipitates; (4) oxides dissolved in the fuel matrix.'],
  {m:'Xe, Kr, I and Cs belong to:',o:['Metallic precipitates','Fission gases & volatile elements','Oxide precipitates','Dissolved oxides'],c:1},
  {m:'Ru, Rh, Pd and Tc belong to:',o:['Metallic precipitates','Volatile','Dissolved oxides','Gases'],c:0},
  ['Name four rare-earth fission products dissolved as oxides in the fuel matrix.','e.g. La, Ce, Pr, Nd (also Y, Pm, Sm, Eu, Sr, Zr, Nb, Rb).']
 ]}
]},
{n:4, title:'Chemical State of Fission Products', parts:[
 {h:'Why chemical state matters', k:[
  'Seven chemical groups: noble gas (Xe, Kr); halogens (I, Br); alkali metals (Cs, Rb); tellurium group (Te, Se, Sb); alkaline earths (Sr, Ba); noble metals (Ru, Mo, Pd, Rh, Tc); rare earths (La, Nd, Eu, Y, Ce, Pr, Pm, Sm, Zr, Nb).',
  'Absolute yield is not the only consideration — FPs vary chemically and physically.',
  'Chemical state affects fuel **thermal conductivity, swelling, melting point**.',
  'Periodic-table colour map: **orange = volatile**, **grey = metallic precipitates**, **blue = oxide precipitates**, **green = solid solution**.'],
  qs:[
  ['Why is the chemical state of fission products important?','It influences the physical properties of the fuel, e.g. thermal conductivity, swelling and melting point.'],
  ['In the chemical-state chart, what do orange, grey, blue and green denote?','Orange: volatile; grey: metallic precipitates; blue: oxide precipitates; green: in solid solution.'],
  ['Name the seven chemical groups of fission products with one example each.','Noble gases (Xe), halogens (I), alkali metals (Cs), tellurium group (Te), alkaline earths (Sr), noble metals (Ru), rare earths (La).']
 ]}
]},
{n:5, title:'Effect on Fuel Performance; Independent & Cumulative Yield', parts:[
 {h:'How fission products affect fuel performance', k:[
  'Chemical state determines the **oxygen potential**.',
  'Physical/chemical state determines amount of **swelling**.',
  'Gaseous FPs (**Xe, Kr**) released to gap & plenum → **internal gas pressure** and cladding stresses.',
  'Affect **thermal performance** (fuel conductivity, gap conductance).',
  'Total FP quantity: mass balance of **production by fission** vs **loss by decay**; need the **fission yield**.'],
  qs:[
  ['List four ways fission products affect fuel performance.','Chemical state determines oxygen potential; physical/chemical state determines swelling; released Xe/Kr set internal gas pressure and cladding stresses; they alter fuel and gap thermal conductivity.'],
  ['How is the total quantity of fission products determined?','By a direct mass balance relating the rate of production (by fission) to the rate of loss by radioactive decay.']
 ]},
 {h:'Independent & cumulative yield', k:[
  'Model chain: A → B → C (stable).',
  '**Independent yield (IY)**: atoms born **directly** at the instant of fission, before any decay; probability per fission of directly forming a nuclide.',
  '**Cumulative yield (CY)**: own IY + everything decayed from parents: `CY(B) = IY(B) + CY(A)`.'],
  qs:[
  ['Define independent yield.','The probability per fission of directly forming a particular nuclide — atoms born at the moment of fission before any radioactive decay.'],
  ['Define cumulative yield and write its formula for nuclide B.','Total yield of a nuclide including its independent yield plus all contributions from decay of its precursors: CY(B) = IY(B) + CY(A).'],
  {m:'The overall fission product yield includes contributions from:',o:['Only direct fission','Beta-decaying precursors plus independent yield','Neutron capture only','Alpha decay'],c:1}
 ]}
]},
{n:6, title:'Chain Yield & Comparison', parts:[
 {h:'Chain yield', k:[
  '**Chain yield**: total yield of a mass chain = CY of the last stable atom: `= IY(A) + IY(B) + IY(C)`.',
  'Example: thermal fission of U-235 — **Xe-135 cumulative yield ≈ 6.6%** (mostly from **I-135** decay).'],
  qs:[
  ['Define chain yield.','The total yield of an entire mass chain — the cumulative yield of the last stable member; equals the sum of independent yields of all members.'],
  ['What is the cumulative yield of Xe-135 from thermal fission of U-235, and where does most of it come from?','≈6.6%; most comes from decay of its precursor I-135.'],
  {m:'For chain A→B→C(stable), the chain yield equals:',o:['IY(C)','IY(B)+CY(A)','IY(A)+IY(B)+IY(C)','CY(A)'],c:2}
 ]},
 {h:'Cumulative vs chain yield comparison', k:[
  'Cumulative: **one specific nuclide**; IY + precursor decay; used for **burn-up & decay heat**.',
  'Chain: **all nuclides of same mass**; used to **map mass distribution** of FPs.'],
  qs:[
  ['Compare cumulative and chain yields in scope and use.','Cumulative yield: one specific nuclide; used to calculate burn-up and decay heat. Chain yield: all nuclides with the same mass; used to map the mass distribution of fission products.']
 ]}
]},
{n:7, title:'Decay Chains (Cs & Xe)', parts:[
 {h:'Decay chain diagrams', k:[
  'Cs-containing chains at **A = 133, 135, 137** from thermal fission of U-235.',
  'Xe decay/ingrowth networks for **A = 131, 133, 135**; arrows show **branching factors (%)**.'],
  qs:[
  ['Which mass chains contain Cs isotopes in the lecture figure?','A = 133, 135 and 137.'],
  ['Which xenon mass chains were illustrated?','A = 131, 133 and 135.'],
  ['What do the numbers on arrows in decay chain diagrams represent?','Branching factors (%).']
 ]}
]},
{n:8, title:'Elemental Yield & Worked Example', parts:[
 {h:'Elemental yield definition', k:[
  'Material performance depends on the **quantity of each chemical element** produced.',
  '**Elemental yield** `Yᵢ = Σ_A Nᵢ,A / (F · t_irr)`.',
  'F = fission rate density (fissions/cm³·s); t_irr = irradiation time (s); Nᵢ,A = concentration of element i from chain A (atoms/cm³).'],
  qs:[
  ['Define elemental yield and write its formula.','Total quantity of element i formed per heavy-metal atom fissioned: Yᵢ = Σ Nᵢ,A / (F·t_irr).'],
  ['What do F and t_irr represent?','F = fission rate per unit volume (fissions/cm³·s); t_irr = total irradiation time (s).']
 ]},
 {h:'Worked example — Zirconium', k:[
  'Zr-91…Zr-96 concentrations sum to **3.09×10¹⁹ atoms/cm³**.',
  'F = 1.0×10¹³ fissions/cm³·s, t = 115 days ≈ 1×10⁷ s → F·t = 1×10²⁰.',
  '**Y_Zr = 3.09×10¹⁹ / 1×10²⁰ = 0.309 (30.9%)** → ~31 Zr atoms per 100 fissions.'],
  qs:[
  ['Calculate Y_Zr if ΣN = 3.09×10¹⁹ atoms/cm³, F = 1×10¹³ fissions/cm³·s, t = 115 days.','t ≈ 115×86400 ≈ 1×10⁷ s → F·t = 1×10²⁰ fissions/cm³ → Y = 3.09×10¹⁹/10²⁰ = 0.309 (30.9%).'],
  ['Interpret Y_Zr = 0.309.','For every 100 fissions, about 31 Zr atoms are created across all mass chains.'],
  ['Practice: If ΣN for an element = 1.5×10¹⁹ atoms/cm³ with F·t = 1×10²⁰, find Y.','Y = 1.5×10¹⁹/1×10²⁰ = 0.15 (15%).']
 ]}
]}
]});
