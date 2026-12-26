LECTURES.push({
id:'fp-b', title:'Fission Product Behavior (B) — Solid FPs & Solid Swelling', ar:'سلوك نواتج الانشطار — الجزء B (النواتج الصلبة والانتفاخ)',
file:'B_Fission_product_behavior_in_nuclear_fuel.pdf',
slides:[
{n:1, title:'Location of Solid Fission Products', parts:[
 {h:'Where solid FPs are found', k:[
  'Found by metallography & electron microprobe:',
  '**Oxide matrix** of fuel: **Y, Zr, Nb, Mo**.',
  '**Metallic inclusions** at grain boundaries of columnar grains, or ingots in central void: **Ru, Tc, Rh, Pd** (+ rest of Mo).',
  '**Separate oxide phases** insoluble in matrix: **Sr, Ba**, rest of Zr, occasionally Ce.',
  'Other phases: **MN₃** (M = U, Pu; N = Rh, Pd); Cs, Mo at cladding grain boundaries.'],
  qs:[
  ['Which techniques revealed the locations of solid fission products?','Conventional metallographic and electron-microprobe techniques.'],
  ['Which solid FPs are located in the oxide fuel matrix?','Y, Zr, Nb, Mo.'],
  ['Where are Ru, Tc, Rh and Pd found?','As metallic inclusions at grain boundaries in the columnar grain region, or as large metallic ingots in the central void.'],
  {m:'Sr and Ba are usually found as:',o:['Metallic ingots','Separate oxide phases insoluble in the matrix','Gas bubbles','Solid solution in UO₂'],c:1},
  ['What is the intermetallic MN₃?','M = U or Pu, N = Rh or Pd — metallic inclusions in the fuel.']
 ]}
]},
{n:2, title:'Solubility of FP Oxides in UO₂', parts:[
 {h:'Soluble vs insoluble oxides', k:[
  'Solubility depends on chemical nature and **O/M ratio**.',
  'Highly soluble: **rare earths** (La₂O₃, Nd₂O₃, CeO₂) substitute for **U⁴⁺** in the fluorite lattice.',
  'Insoluble: **MoO₂** (< 0.006–0.01 mol%); Mo usually stays **metallic** in noble-metal (ε-phase) precipitates.'],
  qs:[
  ['Which fission product oxides are highly soluble in UO₂ and why?','Rare earth (lanthanide) oxides such as La₂O₃, Nd₂O₃ and CeO₂ — they substitute for U⁴⁺ in the fluorite lattice forming solid solutions.'],
  ['What is the solubility of MoO₂ in stoichiometric UO₂ and what state does Mo usually take?','Negligible (< 0.006–0.01 mol%); Mo usually remains metallic in noble-metal (ε-phase) precipitates.']
 ]},
 {h:'Solubility table', k:[
  'Lanthanides (La…Gd): **100%** complete solid solution.',
  'Tetravalent (Zr, Th): ~100% at high T (>1350 °C), drops to <20% at lower T.',
  '**Sr: ~10–15%**; **Ba: <1%** (virtually insoluble).',
  'Noble metals (Mo, Tc, Ru, Rh, Pd): **~0%** (reducing). Mo at high burn-up: <0.5% (oxidizing).',
  'Volatiles (Cs, Rb, I, Te): **~0%**.'],
  qs:[
  {m:'Maximum solubility of lanthanide oxides in UO₂ is:',o:['~0%','<1%','10–15%','100%'],c:3},
  {m:'Which alkaline earth oxide is virtually insoluble (<1%) in UO₂?',o:['SrO','BaO','ZrO₂','La₂O₃'],c:1},
  ['What is the solubility of Sr oxide in UO₂?','About 10–15%.'],
  {t:'Cs, Rb, I and Te are highly soluble in UO₂.',v:false,a:'They are ~0% soluble.'}
 ]}
]},
{n:3, title:'Oxygen Potential & FP Oxide Formation', parts:[
 {h:'Affinity for oxygen', k:[
  'Fundamental question: **what compounds do the FPs form?** Answer: their **affinity for oxygen**.',
  'Relation: `ΔG_FP = RT ln(P_O₂)` → `P_O₂ = exp(ΔG/RT)`; R = 8.314 J/K·mol, T in K.',
  'ΔG measures the change in available useful energy during a reaction.'],
  qs:[
  ['What determines the chemical compounds formed by fission products in oxide fuel?','Their affinity for oxygen (compare the FP oxide formation free energy with the fuel oxygen potential).'],
  ['Write the relation between oxygen partial pressure and free energy of formation.','ΔG = RT ln P_O₂ → P_O₂ = exp(ΔG/RT).']
 ]},
 {h:'Worked example (MoO₂ at 1500 K)', k:[
  'ΔG = −350 kJ/mol → `P_O₂ = exp(−350000 / (8.314×1500)) ≈ 6.5×10⁻¹³ atm`.',
  'Least stable — **PdO**: ΔG = +50 kJ/mol → P_O₂ ≈ **55 atm**. Most stable — **La₂O₃**: ΔG = −960 kJ/mol → extremely small P_O₂ (the slide gives ≈1×10⁻³⁵ atm; the calculator gives 3.7×10⁻³⁴).',
  'MoO₂ needs **more** P_O₂ than **La₂O₃** but **less** than **PdO₂**.'],
  qs:[
  ['Calculate P_O₂ for MoO₂ at 1500 K if ΔG = −350 kJ/mol.','P_O₂ = exp(−350000/(8.314×1500)) = exp(−28.07) ≈ 6.5×10⁻¹³ atm.'],
  ['Rank La₂O₃, MoO₂ and PdO₂ by the oxygen partial pressure needed to form them.','La₂O₃ < MoO₂ < PdO₂ (La forms oxide most easily; Pd least).'],
  ['Practice: Find P_O₂ at 1000 K if ΔG = −400 kJ/mol.','P_O₂ = exp(−400000/(8.314×1000)) = exp(−48.1) ≈ 1.3×10⁻²¹ atm.'],
  ['Calculate P_O₂ for PdO at 1500 K if ΔG = +50 kJ/mol. What does it mean?','P_O₂ = exp(50000/(8.314×1500)) ≈ 55 atm. PdO is the least stable oxide, so Pd stays metallic in the fuel.']
 ]}
]},
{n:4, title:'Dissolution of FP Oxides & Charge Neutrality', parts:[
 {h:'Substitution in the fluorite lattice', k:[
  'FP oxides dissolve by **replacing U⁴⁺ and Pu⁴⁺** cations.',
  '**4+ cation (Zr⁴⁺)**: no change in electrical neutrality.',
  '**Different charge (La³⁺)**: lattice must compensate:',
  '— **Low oxygen potential**: remove an O ion → **anion vacancy**.',
  '— **High oxygen potential**: two U⁴⁺ oxidized to **U⁵⁺**.'],
  qs:[
  ['What happens to charge neutrality when Zr⁴⁺ dissolves in UO₂?','Nothing — it has the same charge as U⁴⁺, so neutrality is unchanged.'],
  ['How is charge neutrality maintained when La³⁺ substitutes for U⁴⁺ at low oxygen potential?','An oxygen ion is removed from the lattice, creating an anion vacancy.'],
  ['…and at high oxygen potential?','Uranium ions are oxidized from U⁴⁺ to U⁵⁺.'],
  {m:'At high oxygen potential, dissolution of trivalent FP cations is compensated by:',o:['Anion vacancies','Oxidation of U⁴⁺ to U⁵⁺','Interstitial oxygen removal','Cation vacancies only'],c:1}
 ]}
]},
{n:5, title:'Fuel Swelling Due to Solid Fission Products', parts:[
 {h:'Definition of swelling', k:[
  'Swelling = **fractional increase in volume** relative to fresh fuel: `(ΔV/V)_solid fp = (V − V°)/V°`.',
  'Volatile gaseous FPs (Xe, Kr) are **not** included here.'],
  qs:[
  ['Define fuel swelling.','The fractional increase in volume of the solid with respect to the initial volume of as-fabricated fuel: (V − V°)/V°.'],
  ['Why is swelling important?','To predict mechanical fuel performance (dimensional changes of the fuel).'],
  {t:'The solid FP swelling calculation includes Xe and Kr.',v:false,a:'Gaseous fission products are not considered.'}
 ]},
 {h:'Derivation variables', k:[
  '`V° = v_U N°_U + v_Pu N°_Pu ≈ v_U (N°_U + N°_Pu)`; `V = v_U(N_U + N_Pu) + Σ vᵢNᵢ`.',
  '`N_U = (1−q)(1−β)(N°_U + N°_Pu)`; `N_Pu = q(1−β)(N°_U+N°_Pu)`; `Nᵢ = Yᵢ β (N°_U+N°_Pu)`.',
  'q = Pu ratio `N_Pu/(N_U+N_Pu)`; β = burn-up `1 − (N_U+N_Pu)/(N°_U+N°_Pu)`; Yᵢ = elemental yield.'],
  qs:[
  ['Define q and β in the swelling model.','q = Pu fraction = N_Pu/(N_U+N_Pu); β = burn-up = 1 − (N_U+N_Pu)/(N°_U+N°_Pu).'],
  ['How is the number of FP atoms Nᵢ expressed?','Nᵢ = Yᵢ·β·(N°_U + N°_Pu), where Yᵢ is the elemental yield.']
 ]}
]},
{n:6, title:'Solid Swelling Formula & Example', parts:[
 {h:'Final formula & table', k:[
  '`(ΔV/V)_solid fp = (Σ Yᵢ vᵢ/v_U − 1) β`',
  'Table: soluble FPs (Nb+Zr, Y+RE) Y = 0.683, v/v_U = 1.00 → 0.683; Mo + Ru+Tc+Rh+Pd metallic 0.503 × 0.36 → 0.181;',
  'Ba+Sr (zirconates) 0.149 × 1.74 → 0.258; Cs+Rb+I+Te 0.238 × 0.76 → 0.181; others 0.027 × 0.76 → 0.021. **Σ = 1.324**.',
  'Swelling = (1.324 − 1) = **0.324% per atom % burn-up**.'],
  qs:[
  ['Write the formula for swelling due to solid fission products.','(ΔV/V) = (Σ Yᵢ·vᵢ/v_U − 1)·β.'],
  ['Using Σ Yᵢvᵢ/v_U = 1.324, what is the swelling per atom% burn-up?','(1.324 − 1) = 0.324% per atom % burn-up.'],
  ['Practice: Estimate solid FP swelling at 5 at.% burn-up.','0.324 × 5 ≈ 1.62% volume increase.'],
  {m:'Which FP group has the largest relative volume vᵢ/v_U (1.74)?',o:['Soluble FPs','Metallic inclusions','Ba + Sr (as zirconates)','Cs+Rb+I+Te'],c:2},
  ['Why does the metallic-inclusion group contribute little to swelling?','Its relative partial volume is small (vᵢ/v_U ≈ 0.36).']
 ]}
]}
]});
