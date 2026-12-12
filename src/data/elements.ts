export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth'
  | 'transition-metal'
  | 'post-transition'
  | 'metalloid'
  | 'reactive-nonmetal'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide';

export type ElementPhase = 'Gas' | 'Liquid' | 'Solid';

export interface ChemicalElement {
  number: number;
  symbol: string;
  name: string;
  atomicMass: number;
  category: ElementCategory;
  group: number | null;
  period: number;
  gridRow: number;
  gridCol: number;
  phase: ElementPhase;
  electronConfig: string;
  shells: number[];
  electronegativity: number | null;
  ionizationEnergy: number | null; // kJ/mol (1st)
  meltingPoint: number | null; // Kelvin
  boilingPoint: number | null; // Kelvin
  density: number | null; // g/cm^3 (or g/L for gases at STP noted in UI)
  oxidationStates: string;
  discoveredBy: string;
  discoveryYear: string;
  summary: string;
  applications: string;
}

export interface CategoryMeta {
  id: ElementCategory;
  label: string;
  shortLabel: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  swatchHex: string;
}

export const CATEGORY_META: Record<ElementCategory, CategoryMeta> = {
  'alkali-metal': {
    id: 'alkali-metal',
    label: 'Alkali Metals',
    shortLabel: 'Alkali',
    bgClass: 'bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/65 dark:hover:bg-rose-900/75',
    borderClass: 'border-rose-200 dark:border-rose-800/80',
    textClass: 'text-rose-900 dark:text-rose-200',
    swatchHex: '#FFE4E6',
  },
  'alkaline-earth': {
    id: 'alkaline-earth',
    label: 'Alkaline Earth Metals',
    shortLabel: 'Alkaline Earth',
    bgClass: 'bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/65 dark:hover:bg-amber-900/75',
    borderClass: 'border-amber-200 dark:border-amber-800/80',
    textClass: 'text-amber-950 dark:text-amber-200',
    swatchHex: '#FEF3C7',
  },
  'transition-metal': {
    id: 'transition-metal',
    label: 'Transition Metals',
    shortLabel: 'Transition',
    bgClass: 'bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/65 dark:hover:bg-sky-900/75',
    borderClass: 'border-sky-200 dark:border-sky-800/80',
    textClass: 'text-sky-950 dark:text-sky-200',
    swatchHex: '#E0F2FE',
  },
  'post-transition': {
    id: 'post-transition',
    label: 'Post-Transition Metals',
    shortLabel: 'Post-Transition',
    bgClass: 'bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/65 dark:hover:bg-teal-900/75',
    borderClass: 'border-teal-200 dark:border-teal-800/80',
    textClass: 'text-teal-950 dark:text-teal-200',
    swatchHex: '#CCFBF1',
  },
  metalloid: {
    id: 'metalloid',
    label: 'Metalloids',
    shortLabel: 'Metalloid',
    bgClass: 'bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/65 dark:hover:bg-emerald-900/75',
    borderClass: 'border-emerald-200 dark:border-emerald-800/80',
    textClass: 'text-emerald-950 dark:text-emerald-200',
    swatchHex: '#D1FAE5',
  },
  'reactive-nonmetal': {
    id: 'reactive-nonmetal',
    label: 'Reactive Nonmetals',
    shortLabel: 'Nonmetal',
    bgClass: 'bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/65 dark:hover:bg-indigo-900/75',
    borderClass: 'border-indigo-200 dark:border-indigo-800/80',
    textClass: 'text-indigo-950 dark:text-indigo-200',
    swatchHex: '#E0E7FF',
  },
  'noble-gas': {
    id: 'noble-gas',
    label: 'Noble Gases',
    shortLabel: 'Noble Gas',
    bgClass: 'bg-violet-50 hover:bg-violet-100 dark:bg-violet-950/65 dark:hover:bg-violet-900/75',
    borderClass: 'border-violet-200 dark:border-violet-800/80',
    textClass: 'text-violet-950 dark:text-violet-200',
    swatchHex: '#EDE9FE',
  },
  lanthanide: {
    id: 'lanthanide',
    label: 'Lanthanides',
    shortLabel: 'Lanthanide',
    bgClass: 'bg-orange-50 hover:bg-orange-100 dark:bg-orange-950/65 dark:hover:bg-orange-900/75',
    borderClass: 'border-orange-200 dark:border-orange-800/80',
    textClass: 'text-orange-950 dark:text-orange-200',
    swatchHex: '#FFEDD5',
  },
  actinide: {
    id: 'actinide',
    label: 'Actinides',
    shortLabel: 'Actinide',
    bgClass: 'bg-stone-100 hover:bg-stone-200 dark:bg-stone-900/90 dark:hover:bg-stone-800',
    borderClass: 'border-stone-300 dark:border-stone-700',
    textClass: 'text-stone-900 dark:text-stone-200',
    swatchHex: '#F5F5F4',
  },
};

type RawTuple = [
  number,         // 0: atomic number
  string,         // 1: symbol
  string,         // 2: name
  number,         // 3: atomicMass
  ElementCategory,// 4: category
  number | null,  // 5: group
  number,         // 6: period
  number,         // 7: gridRow
  number,         // 8: gridCol
  ElementPhase,   // 9: phase
  string,         // 10: electronConfig
  number[],       // 11: shells
  number | null,  // 12: electronegativity
  number | null,  // 13: ionizationEnergy (kJ/mol)
  number | null,  // 14: meltingPoint (K)
  number | null,  // 15: boilingPoint (K)
  number | null,  // 16: density (g/cm3)
  string,         // 17: oxidationStates
  string,         // 18: discoveredBy
  string,         // 19: discoveryYear
  string,         // 20: summary
  string          // 21: applications
];

const RAW_ELEMENTS: RawTuple[] = [
  [1, 'H', 'Hydrogen', 1.008, 'reactive-nonmetal', 1, 1, 1, 1, 'Gas', '1s¹', [1], 2.20, 1312, 13.99, 20.27, 0.0000899, '-1, +1', 'Henry Cavendish', '1766', 'The lightest and most abundant chemical element in the universe, fueling stellar nucleosynthesis and forming water and organic molecules.', 'Ammonia synthesis (Haber process), fuel cells, hydrogenation of oils, rocket propellant.'],
  [2, 'He', 'Helium', 4.0026, 'noble-gas', 18, 1, 1, 18, 'Gas', '1s²', [2], null, 2372, 0.95, 4.22, 0.0001786, '0', 'Pierre Janssen & Norman Lockyer', '1868', 'A colorless, odorless monatomic noble gas with a closed 1s² valence shell and the lowest boiling point of any element.', 'MRI superconducting magnet cryogenics, leak detection, deep-sea breathing mixtures, arc welding shielding.'],
  [3, 'Li', 'Lithium', 6.94, 'alkali-metal', 1, 2, 2, 1, 'Solid', '[He] 2s¹', [2, 1], 0.98, 520, 453.65, 1603, 0.534, '+1', 'Johan August Arfwedson', '1817', 'The least dense solid element and metal, possessing a single 2s valence electron and high electrochemical reduction potential.', 'Rechargeable lithium-ion batteries, high-temperature lubricating greases, psychiatric mood stabilizers, ceramic glazes.'],
  [4, 'Be', 'Beryllium', 9.0122, 'alkaline-earth', 2, 2, 2, 2, 'Solid', '[He] 2s²', [2, 2], 1.57, 899, 1560, 2742, 1.85, '+2', 'Louis Nicolas Vauquelin', '1798', 'A lightweight, stiff, steel-gray alkaline earth metal transparent to X-rays and possessing exceptionally high thermal conductivity.', 'X-ray tube windows, aerospace structural alloys, beryllium-copper non-sparking tools, optical mirror substrates.'],
  [5, 'B', 'Boron', 10.81, 'metalloid', 13, 2, 2, 13, 'Solid', '[He] 2s² 2p¹', [2, 3], 2.04, 801, 2349, 4200, 2.34, '+3', 'Joseph Louis Gay-Lussac & Humphry Davy', '1808', 'An electron-deficient metalloid that forms covalent three-center two-electron bonds and refractory borosilicate networks.', 'Borosilicate laboratory glassware (Pyrex), fiberglass insulation, semiconductor p-type doping, neodymium magnets.'],
  [6, 'C', 'Carbon', 12.011, 'reactive-nonmetal', 14, 2, 2, 14, 'Solid', '[He] 2s² 2p²', [2, 4], 2.55, 1086, 3823, 4098, 2.267, '-4 to +4', 'Ancient', 'Prehistoric', 'Tetravalent nonmetal capable of forming stable single, double, and triple bonds with itself, creating the backbone of organic chemistry.', 'Organic compounds, steel alloying, carbon fiber composites, activated filtration, graphene electronics.'],
  [7, 'N', 'Nitrogen', 14.007, 'reactive-nonmetal', 15, 2, 2, 15, 'Gas', '[He] 2s² 2p³', [2, 5], 3.04, 1402, 63.15, 77.36, 0.001251, '-3 to +5', 'Daniel Rutherford', '1772', 'Makes up 78% of Earth’s atmosphere as N₂, stabilized by a remarkably strong triple covalent bond (945 kJ/mol).', 'Liquid nitrogen cryogenics, fertilizer production, inert food packaging, nitric acid and pharmaceutical synthesis.'],
  [8, 'O', 'Oxygen', 15.999, 'reactive-nonmetal', 16, 2, 2, 16, 'Gas', '[He] 2s² 2p⁴', [2, 6], 3.44, 1314, 54.36, 90.19, 0.001429, '-2, -1', 'Carl Wilhelm Scheele & Joseph Priestley', '1774', 'Highly electronegative chalcogen essential for aerobic respiration and combustion; its diatomic form O₂ is paramagnetic.', 'Medical oxygen therapy, steelmaking (basic oxygen process), water purification, aerospace oxidizers.'],
  [9, 'F', 'Fluorine', 18.998, 'reactive-nonmetal', 17, 2, 2, 17, 'Gas', '[He] 2s² 2p⁵', [2, 7], 3.98, 1681, 53.48, 85.03, 0.001696, '-1', 'Henri Moissan', '1886', 'The most electronegative and chemically reactive element on the periodic table, readily oxidizing almost every other element.', 'Fluoropolymers (PTFE/Teflon), dental fluoride toothpastes, uranium enrichment (UF₆), pharmaceutical fluorination.'],
  [10, 'Ne', 'Neon', 20.180, 'noble-gas', 18, 2, 2, 18, 'Gas', '[He] 2s² 2p⁶', [2, 8], null, 2081, 24.56, 27.10, 0.000900, '0', 'William Ramsay & Morris Travers', '1898', 'An inert noble gas with a complete second-shell octet that emits vivid reddish-orange light under high-voltage discharge.', 'High-voltage indicators, neon signage, helium-neon lasers, cryogenic refrigeration.'],
  [11, 'Na', 'Sodium', 22.990, 'alkali-metal', 1, 3, 3, 1, 'Solid', '[Ne] 3s¹', [2, 8, 1], 0.93, 496, 370.94, 1156, 0.968, '+1', 'Humphry Davy', '1807', 'A soft, silvery alkali metal that reacts vigorously with water to yield sodium hydroxide and hydrogen gas.', 'Table salt (NaCl), sodium-vapor street lamps, liquid metal coolants in fast reactors, chemical synthesis.'],
  [12, 'Mg', 'Magnesium', 24.305, 'alkaline-earth', 2, 3, 3, 2, 'Solid', '[Ne] 3s²', [2, 8, 2], 1.31, 738, 923, 1363, 1.738, '+2', 'Joseph Black', '1755', 'A lightweight structural metal that burns with a brilliant white flame and sits at the core of the chlorophyll molecule.', 'Aircraft and automotive alloys, sacrificial corrosion anodes, antacids (Mg(OH)₂), Grignard reagents in organic synthesis.'],
  [13, 'Al', 'Aluminum', 26.982, 'post-transition', 13, 3, 3, 13, 'Solid', '[Ne] 3s² 3p¹', [2, 8, 3], 1.61, 578, 933.47, 2743, 2.70, '+3', 'Hans Christian Ørsted', '1825', 'The most abundant metal in Earth’s crust, protected from further oxidation by a self-healing, transparent Al₂O₃ surface film.', 'Aerospace frames, beverage cans, electrical transmission lines, foil packaging, alum water treatment.'],
  [14, 'Si', 'Silicon', 28.085, 'metalloid', 14, 3, 3, 14, 'Solid', '[Ne] 3s² 3p²', [2, 8, 4], 1.90, 787, 1687, 3538, 2.329, '-4, +4', 'Jöns Jacob Berzelius', '1823', 'A tetravalent semiconductor metalloid forming the mineral silicate backbone of Earth’s crust and modern integrated circuits.', 'Microchips and integrated circuits, solar photovoltaic cells, silicone polymers, optical glass and ceramics.'],
  [15, 'P', 'Phosphorus', 30.974, 'reactive-nonmetal', 15, 3, 3, 15, 'Solid', '[Ne] 3s² 3p³', [2, 8, 5], 2.19, 1012, 317.3, 553.7, 1.823, '-3, +3, +5', 'Hennig Brand', '1669', 'Exists in white, red, and black allotropes; essential for DNA, RNA, ATP energy transfer, and bone mineral hydroxyapatite.', 'Agricultural phosphate fertilizers, safety matchboxes (red P), flame retardants, steel production.'],
  [16, 'S', 'Sulfur', 32.06, 'reactive-nonmetal', 16, 3, 3, 16, 'Solid', '[Ne] 3s² 3p⁴', [2, 8, 6], 2.58, 1000, 388.36, 717.8, 2.07, '-2, +4, +6', 'Ancient', 'Prehistoric', 'A bright yellow nonmetal forming S₈ puckered crown rings and disulfide bridges crucial to protein tertiary structure.', 'Sulfuric acid (H₂SO₄) manufacturing, rubber vulcanization, fungicides, black gunpowder, batteries.'],
  [17, 'Cl', 'Chlorine', 35.45, 'reactive-nonmetal', 17, 3, 3, 17, 'Gas', '[Ne] 3s² 3p⁵', [2, 8, 7], 3.16, 1251, 171.6, 239.11, 0.003214, '-1, +1, +5, +7', 'Carl Wilhelm Scheele', '1774', 'A pale yellow-green halogen gas with strong oxidizing power, widely used for disinfection and organochlorine synthesis.', 'Municipal drinking water disinfection, PVC plastics, household bleach (NaClO), hydrochloric acid production.'],
  [18, 'Ar', 'Argon', 39.948, 'noble-gas', 18, 3, 3, 18, 'Gas', '[Ne] 3s² 3p⁶', [2, 8, 8], null, 1521, 83.81, 87.30, 0.001784, '0', 'Lord Rayleigh & William Ramsay', '1894', 'The third most abundant gas in Earth’s atmosphere (0.93%), formed largely by the radioactive decay of potassium-40.', 'Inert shielding gas in TIG/MIG welding, double-pane window insulation, incandescent bulb filling, glovebox atmospheres.'],
  [19, 'K', 'Potassium', 39.098, 'alkali-metal', 1, 4, 4, 1, 'Solid', '[Ar] 4s¹', [2, 8, 8, 1], 0.82, 419, 336.7, 1032, 0.862, '+1', 'Humphry Davy', '1807', 'A soft alkali metal essential for nerve impulse transmission; burns with a characteristic lilac-violet flame test color.', 'NPK agricultural fertilizers, potassium hydroxide electrolytes, nerve physiology, low-sodium salt substitutes.'],
  [20, 'Ca', 'Calcium', 40.078, 'alkaline-earth', 2, 4, 4, 2, 'Solid', '[Ar] 4s²', [2, 8, 8, 2], 1.00, 590, 1115, 1757, 1.55, '+2', 'Humphry Davy', '1808', 'A reactive alkaline earth metal critical to biological mineralization (bones, shells) and cementitious building materials.', 'Portland cement and lime, steel deoxidation, dietary supplements, gypsum plaster.'],
  [21, 'Sc', 'Scandium', 44.956, 'transition-metal', 3, 4, 4, 3, 'Solid', '[Ar] 3d¹ 4s²', [2, 8, 9, 2], 1.36, 633, 1814, 3109, 2.985, '+3', 'Lars Fredrik Nilson', '1879', 'The first d-block transition metal, prized for creating remarkably strong, lightweight aluminum-scandium alloys.', 'Aerospace aluminum-scandium alloys, high-intensity stadium lamps, solid oxide fuel cells.'],
  [22, 'Ti', 'Titanium', 47.867, 'transition-metal', 4, 4, 4, 4, 'Solid', '[Ar] 3d² 4s²', [2, 8, 10, 2], 1.54, 659, 1941, 3560, 4.506, '+2, +3, +4', 'William Gregor', '1791', 'Corrosion-resistant, biocompatible transition metal combining steel-like strength with roughly half the density of steel.', 'Jet engine turbines, surgical implants, white TiO₂ paint pigment, marine hardware.'],
  [23, 'V', 'Vanadium', 50.942, 'transition-metal', 5, 4, 4, 5, 'Solid', '[Ar] 3d³ 4s²', [2, 8, 11, 2], 1.63, 651, 2183, 3680, 6.11, '+2, +3, +4, +5', 'Andrés Manuel del Río', '1801', 'Famous for exhibiting four colorful aqueous oxidation states (+2 violet, +3 green, +4 blue, +5 yellow) in redox chemistry.', 'High-strength tool steel alloys, vanadium redox flow batteries, V₂O₅ sulfuric acid catalysts.'],
  [24, 'Cr', 'Chromium', 51.996, 'transition-metal', 6, 4, 4, 6, 'Solid', '[Ar] 3d⁵ 4s¹', [2, 8, 13, 1], 1.66, 653, 2180, 2944, 7.19, '+2, +3, +6', 'Louis Nicolas Vauquelin', '1797', 'Hard, lustrous metal displaying an anomalous [Ar] 3d⁵ 4s¹ half-filled subshell configuration; imparts corrosion resistance to steel.', 'Stainless steel (>10.5% Cr), chrome plating, emerald and ruby mineral coloration, leather tanning.'],
  [25, 'Mn', 'Manganese', 54.938, 'transition-metal', 7, 4, 4, 7, 'Solid', '[Ar] 3d⁵ 4s²', [2, 8, 13, 2], 1.55, 717, 1519, 2334, 7.21, '+2, +4, +7', 'Johan Gottlieb Gahn', '1774', 'Essential steelmaking deoxidizer and catalytic cofactor in the oxygen-evolving complex of plant photosystem II.', 'Hadfield wear-resistant steels, alkaline battery cathodes (MnO₂), potassium permanganate oxidants.'],
  [26, 'Fe', 'Iron', 55.845, 'transition-metal', 8, 4, 4, 8, 'Solid', '[Ar] 3d⁶ 4s²', [2, 8, 14, 2], 1.83, 762, 1811, 3134, 7.874, '+2, +3', 'Ancient', 'Prehistoric', 'Ferromagnetic metal forming Earth’s core and binding oxygen reversibly inside hemoglobin’s heme cofactor.', 'Structural steel and cast iron, Haber-Bosch ammonia catalysis, permanent magnets, hemoglobin oxygen transport.'],
  [27, 'Co', 'Cobalt', 58.933, 'transition-metal', 9, 4, 4, 9, 'Solid', '[Ar] 3d⁷ 4s²', [2, 8, 15, 2], 1.88, 760, 1768, 3200, 8.90, '+2, +3', 'Georg Brandt', '1735', 'Ferromagnetic transition metal found at the center of vitamin B₁₂ and famous for producing deep cobalt-blue glass pigments.', 'Li-ion battery cathodes (NMC/LCO), jet engine superalloys, cobalt blue ceramics, gamma radiotherapy (Co-60).'],
  [28, 'Ni', 'Nickel', 58.693, 'transition-metal', 10, 4, 4, 10, 'Solid', '[Ar] 3d⁸ 4s²', [2, 8, 16, 2], 1.91, 737, 1728, 3003, 8.908, '+2', 'Axel Fredrik Cronstedt', '1751', 'Ductile, corrosion-resistant metal widely used in austenitic stainless steels and catalytic hydrogenation.', 'Stainless steels, Raney nickel hydrogenation catalysts, rechargeable NiMH/Li-ion batteries, coinage alloys.'],
  [29, 'Cu', 'Copper', 63.546, 'transition-metal', 11, 4, 4, 11, 'Solid', '[Ar] 3d¹⁰ 4s¹', [2, 8, 18, 1], 1.90, 745, 1357.77, 2835, 8.96, '+1, +2', 'Ancient', 'Prehistoric', 'Distinctive reddish metal with a filled 3d¹⁰ subshell, delivering exceptional electrical and thermal conductivity.', 'Electrical wiring and motors, brass and bronze alloys, plumbing tubing, antimicrobial touch surfaces.'],
  [30, 'Zn', 'Zinc', 65.38, 'transition-metal', 12, 4, 4, 12, 'Solid', '[Ar] 3d¹⁰ 4s²', [2, 8, 18, 2], 1.65, 906, 692.68, 1180, 7.14, '+2', 'Andreas Sigismund Marggraf', '1746', 'Bluish-white metal with a stable d¹⁰ configuration; vital enzymatic cofactor and primary sacrificial coating for steel.', 'Galvanized steel corrosion protection, brass alloy production, zinc-carbon batteries, sunscreen ZnO.'],
  [31, 'Ga', 'Gallium', 69.723, 'post-transition', 13, 4, 4, 13, 'Solid', '[Ar] 3d¹⁰ 4s² 4p¹', [2, 8, 18, 3], 1.81, 579, 302.91, 2673, 5.91, '+3', 'Lecoq de Boisbaudran', '1875', 'Melts right in the palm of a hand (29.8 °C) yet boils above 2400 °C; predicted by Mendeleev as "eka-aluminum".', 'Blue/violet LEDs and laser diodes (GaN), high-frequency GaAs microchips, medical thermometers.'],
  [32, 'Ge', 'Germanium', 72.630, 'metalloid', 14, 4, 4, 14, 'Solid', '[Ar] 3d¹⁰ 4s² 4p²', [2, 8, 18, 4], 2.01, 762, 1211.4, 3106, 5.323, '+2, +4', 'Clemens Winkler', '1886', 'Lustrous grayish metalloid that powered the earliest solid-state transistors and possesses a high refractive index.', 'Fiber-optic cable cores, infrared thermal imaging lenses, high-speed SiGe transistors, polymerization catalysts.'],
  [33, 'As', 'Arsenic', 74.922, 'metalloid', 15, 4, 4, 15, 'Solid', '[Ar] 3d¹⁰ 4s² 4p³', [2, 8, 18, 5], 2.18, 947, 1090, 887, 5.727, '-3, +3, +5', 'Albertus Magnus', '1250', 'Sublimes upon heating at standard pressure; forms compound semiconductors with gallium and indium.', 'Gallium arsenide (GaAs) solar cells and RF chips, lead-acid battery grid hardening, wood preservatives.'],
  [34, 'Se', 'Selenium', 78.971, 'reactive-nonmetal', 16, 4, 4, 16, 'Solid', '[Ar] 3d¹⁰ 4s² 4p⁴', [2, 8, 18, 6], 2.55, 941, 494, 958, 4.81, '-2, +4, +6', 'Jöns Jacob Berzelius', '1817', 'Photoconductive chalcogen whose electrical conductivity increases dramatically when illuminated by light.', 'Thin-film CIGS solar panels, glass decolorizing and ruby glass tinting, selenoprotein nutrition, photocopiers.'],
  [35, 'Br', 'Bromine', 79.904, 'reactive-nonmetal', 17, 4, 4, 17, 'Liquid', '[Ar] 3d¹⁰ 4s² 4p⁵', [2, 8, 18, 7], 2.96, 1140, 265.8, 332.0, 3.1028, '-1, +1, +5', 'Antoine Jérôme Balard', '1826', 'The only nonmetallic element that is a liquid at room temperature, fuming as a dense reddish-brown vapor.', 'Brominated flame retardants, organic synthesis intermediates, oil-well drilling fluids, water treatment.'],
  [36, 'Kr', 'Krypton', 83.798, 'noble-gas', 18, 4, 4, 18, 'Gas', '[Ar] 3d¹⁰ 4s² 4p⁶', [2, 8, 18, 8], 3.00, 1351, 115.78, 119.93, 0.003749, '0, +2', 'William Ramsay & Morris Travers', '1898', 'Dense noble gas capable of forming KrF₂ with fluorine; once defined the international meter standard via its orange-red emission line.', 'High-speed photographic flash lamps, excimer lasers, satellite Hall-effect ion thrusters, insulated glazing.'],
  [37, 'Rb', 'Rubidium', 85.468, 'alkali-metal', 1, 5, 5, 1, 'Solid', '[Kr] 5s¹', [2, 8, 18, 8, 1], 0.82, 403, 312.45, 961, 1.532, '+1', 'Robert Bunsen & Gustav Kirchhoff', '1861', 'Soft, silvery-white alkali metal that ignites spontaneously in air and melts just above room temperature (39.3 °C).', 'Rubidium atomic clocks for GPS/telecom synchronization, laser cooling Bose-Einstein condensates, specialty glass.'],
  [38, 'Sr', 'Strontium', 87.62, 'alkaline-earth', 2, 5, 5, 2, 'Solid', '[Kr] 5s²', [2, 8, 18, 8, 2], 0.95, 549, 1050, 1650, 2.64, '+2', 'Adair Crawford', '1790', 'Alkaline earth metal whose salts impart a brilliant crimson-red color to flames and phosphors.', 'Red pyrotechnic flares and fireworks, ferrite ceramic magnets, glow-in-the-dark SrAl₂O₄ pigments, optical glass.'],
  [39, 'Y', 'Yttrium', 88.906, 'transition-metal', 3, 5, 5, 3, 'Solid', '[Kr] 4d¹ 5s²', [2, 8, 18, 9, 2], 1.22, 600, 1799, 3203, 4.472, '+3', 'Johan Gadolin', '1794', 'Rare-earth transition metal key to YAG laser crystals, high-temperature superconductors (YBCO), and LED phosphors.', 'Nd:YAG industrial and medical lasers, white LED phosphors, YBCO superconductors, oxygen sensors.'],
  [40, 'Zr', 'Zirconium', 91.224, 'transition-metal', 4, 5, 5, 4, 'Solid', '[Kr] 4d² 5s²', [2, 8, 18, 10, 2], 1.33, 640, 2128, 4650, 6.52, '+4', 'Martin Heinrich Klaproth', '1789', 'Highly corrosion-resistant metal with an exceptionally low thermal neutron absorption cross-section.', 'Nuclear fuel rod cladding (Zircaloy), ceramic zirconia dental crowns and knives, cubic zirconia gemstones.'],
  [41, 'Nb', 'Niobium', 92.906, 'transition-metal', 5, 5, 5, 5, 'Solid', '[Kr] 4d⁴ 5s¹', [2, 8, 18, 12, 1], 1.60, 652, 2750, 5017, 8.57, '+5', 'Charles Hatchett', '1801', 'Ductile refractory metal (Niobium) that becomes superconducting below 9.2 K and greatly strengthens pipeline steels.', 'MRI and particle accelerator superconducting magnets (NbTi, Nb₃Sn), HSLA pipeline steels, rocket nozzles.'],
  [42, 'Mo', 'Molybdenum', 95.95, 'transition-metal', 6, 5, 5, 6, 'Solid', '[Kr] 4d⁵ 5s¹', [2, 8, 18, 13, 1], 2.16, 684, 2896, 4912, 10.28, '+4, +6', 'Carl Wilhelm Scheele', '1778', 'High-melting refractory metal essential in nitrogenase enzymes for biological nitrogen fixation.', 'High-strength chromoly steels, hydrodesulfurization petroleum catalysts, MoS₂ solid dry lubricants.'],
  [43, 'Tc', 'Technetium', 98, 'transition-metal', 7, 5, 5, 7, 'Solid', '[Kr] 4d⁵ 5s²', [2, 8, 18, 13, 2], 1.90, 702, 2430, 4538, 11.0, '+4, +7', 'Carlo Perrier & Emilio Segrè', '1937', 'The lightest element with no stable isotopes; first element to be produced synthetically in a laboratory.', 'Tc-99m medical nuclear imaging diagnostics (millions of scans annually), steel corrosion inhibition.'],
  [44, 'Ru', 'Ruthenium', 101.07, 'transition-metal', 8, 5, 5, 8, 'Solid', '[Kr] 4d⁷ 5s¹', [2, 8, 18, 15, 1], 2.20, 710, 2607, 4423, 12.45, '+3, +4, +8', 'Karl Ernst Claus', '1844', 'Hard platinum-group metal central to Grubbs olefin metathesis catalysts and solar dye-sensitized complexes.', 'Hard disk drive magnetic layers, wear-resistant electrical contacts, chemical metathesis catalysis.'],
  [45, 'Rh', 'Rhodium', 102.91, 'transition-metal', 9, 5, 5, 9, 'Solid', '[Kr] 4d⁸ 5s¹', [2, 8, 18, 16, 1], 2.28, 720, 2237, 3968, 12.41, '+3', 'William Hyde Wollaston', '1803', 'Silvery-white, corrosion-proof noble metal unmatched at reducing nitrogen oxides in automotive exhaust.', 'Three-way automotive catalytic converters, white gold electroplating, precision optical mirrors, thermocouples.'],
  [46, 'Pd', 'Palladium', 106.42, 'transition-metal', 10, 5, 5, 10, 'Solid', '[Kr] 4d¹⁰', [2, 8, 18, 18], 2.20, 804, 1828.05, 3236, 12.023, '+2, +4', 'William Hyde Wollaston', '1803', 'Unique among period-5 elements for having a completely filled 4d¹⁰ shell and no 5s electrons; absorbs 900× its volume of H₂.', 'Cross-coupling organic synthesis (Suzuki/Heck), catalytic converters, hydrogen purification membranes, dentistry.'],
  [47, 'Ag', 'Silver', 107.87, 'transition-metal', 11, 5, 5, 11, 'Solid', '[Kr] 4d¹⁰ 5s¹', [2, 8, 18, 18, 1], 1.93, 731, 1234.93, 2435, 10.49, '+1', 'Ancient', 'Prehistoric', 'Exhibits the highest electrical and thermal conductivity and highest optical reflectivity of any metal.', 'Solar panel silver paste, electrical contacts, antimicrobial wound dressings, mirrors, jewelry and bullion.'],
  [48, 'Cd', 'Cadmium', 112.41, 'transition-metal', 12, 5, 5, 12, 'Solid', '[Kr] 4d¹⁰ 5s²', [2, 8, 18, 18, 2], 1.69, 868, 594.22, 1040, 8.65, '+2', 'Karl Samuel Leberecht Hermann & Friedrich Stromeyer', '1817', 'Soft bluish metal chemically similar to zinc; its sulfide and telluride compounds have finely tunable optical bandgaps.', 'CdTe thin-film solar cells, quantum dot displays (QLED), nuclear reactor control rods, NiCd batteries.'],
  [49, 'In', 'Indium', 114.82, 'post-transition', 13, 5, 5, 13, 'Solid', '[Kr] 4d¹⁰ 5s² 5p¹', [2, 8, 18, 18, 3], 1.78, 558, 429.75, 2345, 7.31, '+3', 'Ferdinand Reich & Hieronymous Theodor Richter', '1863', 'Extremely soft silvery metal that emits a high-pitched "tin cry" when bent; forms transparent conductive ITO films.', 'Indium tin oxide (ITO) touchscreens and flat-panel displays, low-melting solders, thermal interface pads.'],
  [50, 'Sn', 'Tin', 118.71, 'post-transition', 14, 5, 5, 14, 'Solid', '[Kr] 4d¹⁰ 5s² 5p²', [2, 8, 18, 18, 4], 1.96, 709, 505.08, 2875, 7.265, '+2, +4', 'Ancient', 'Prehistoric', 'Malleable metal transitioning from metallic β-tin to powdery semiconductor α-tin below 13.2 °C ("tin pest").', 'Lead-free electronics solder (SAC alloys), tinplate food cans, bronze alloys, float-glass manufacturing baths.'],
  [51, 'Sb', 'Antimony', 121.76, 'metalloid', 15, 5, 5, 15, 'Solid', '[Kr] 4d¹⁰ 5s² 5p³', [2, 8, 18, 18, 5], 2.05, 834, 903.78, 1908, 6.697, '-3, +3, +5', 'Ancient', 'Prehistoric', 'Lustrous, brittle metalloid that expands slightly upon freezing, making sharp castings and stiff lead alloys.', 'Sb₂O₃ flame-retardant textiles, lead-acid battery plates, infrared semiconductor detectors (InSb).'],
  [52, 'Te', 'Tellurium', 127.60, 'metalloid', 16, 5, 5, 16, 'Solid', '[Kr] 4d¹⁰ 5s² 5p⁴', [2, 8, 18, 18, 6], 2.10, 869, 722.66, 1261, 6.24, '-2, +4, +6', 'Franz-Joseph Müller von Reichenstein', '1782', 'Rare silvery metalloid whose atomic mass slightly exceeds iodine despite sitting one atomic number earlier.', 'CdTe solar modules, thermoelectric Peltier coolers (Bi₂Te₃), phase-change optical media, steel machinability.'],
  [53, 'I', 'Iodine', 126.90, 'reactive-nonmetal', 17, 5, 5, 17, 'Solid', '[Kr] 4d¹⁰ 5s² 5p⁵', [2, 8, 18, 18, 7], 2.66, 1008, 386.85, 457.4, 4.933, '-1, +1, +5, +7', 'Bernard Courtois', '1811', 'Dark violet-black crystalline halogen that sublimes into violet vapor and turns deep blue-black in the presence of starch.', 'Thyroid hormone synthesis (iodized salt), povidone-iodine antiseptics, LCD polarizing films, X-ray contrast media.'],
  [54, 'Xe', 'Xenon', 131.29, 'noble-gas', 18, 5, 5, 18, 'Gas', '[Kr] 4d¹⁰ 5s² 5p⁶', [2, 8, 18, 18, 8], 2.60, 1170, 161.4, 165.05, 0.005894, '0, +2, +4, +6', 'William Ramsay & Morris Travers', '1898', 'The first noble gas proven to form stable chemical compounds (XePtF₆ in 1962), shattering the absolute inertness rule.', 'Spacecraft Hall-effect ion thrusters, surgical anesthesia, high-intensity projector lamps, dark matter detectors.'],
  [55, 'Cs', 'Cesium', 132.91, 'alkali-metal', 1, 6, 6, 1, 'Solid', '[Xe] 6s¹', [2, 8, 18, 18, 8, 1], 0.79, 376, 301.7, 944, 1.93, '+1', 'Robert Bunsen & Gustav Kirchhoff', '1860', 'Pale gold alkali metal with the lowest ionization energy of any stable element; defines the SI second via hyperfine transitions.', 'Cesium-133 primary atomic clocks, oil-drilling cesium formate brines, photoelectric cells, vacuum tubes.'],
  [56, 'Ba', 'Barium', 137.33, 'alkaline-earth', 2, 6, 6, 2, 'Solid', '[Xe] 6s²', [2, 8, 18, 18, 8, 2], 0.89, 503, 1000, 2118, 3.51, '+2', 'Humphry Davy', '1808', 'Heavy alkaline earth metal whose insoluble sulfate salt (BaSO₄) absorbs X-rays cleanly for gastrointestinal imaging.', 'Medical barium-sulfate X-ray contrast meals, green fireworks, YBCO high-Tc superconductors, drilling muds.'],
  [57, 'La', 'Lanthanum', 138.91, 'lanthanide', 3, 6, 9, 4, 'Solid', '[Xe] 5d¹ 6s²', [2, 8, 18, 18, 9, 2], 1.10, 538, 1193, 3737, 6.162, '+3', 'Carl Gustaf Mosander', '1839', 'Prototype of the lanthanide series, oxidized rapidly in air and prized for high-refractive-index camera glass.', 'High-index camera and telescope lenses, fluid catalytic cracking catalysts, NiMH hybrid vehicle batteries.'],
  [58, 'Ce', 'Cerium', 140.12, 'lanthanide', null, 6, 9, 5, 'Solid', '[Xe] 4f¹ 5d¹ 6s²', [2, 8, 18, 19, 9, 2], 1.12, 534, 1068, 3716, 6.770, '+3, +4', 'Martin Heinrich Klaproth & Jöns Jacob Berzelius', '1803', 'The most abundant rare-earth element; toggles smoothly between Ce³⁺ and Ce⁴⁺ to store and release oxygen in catalysis.', 'Automotive catalytic converters, ferrocerium lighter flints, precision glass polishing (CeO₂), self-cleaning ovens.'],
  [59, 'Pr', 'Praseodymium', 140.91, 'lanthanide', null, 6, 9, 6, 'Solid', '[Xe] 4f³ 6s²', [2, 8, 18, 21, 8, 2], 1.13, 527, 1208, 3403, 6.77, '+3', 'Carl Auer von Welsbach', '1885', 'Silvery lanthanide whose ions produce a vivid yellow-green color in glass and shield welders from intense yellow sodium glare.', 'Didymium glassblower safety goggles, high-strength aircraft engine alloys, permanent magnets, yellow ceramic stains.'],
  [60, 'Nd', 'Neodymium', 144.24, 'lanthanide', null, 6, 9, 7, 'Solid', '[Xe] 4f⁴ 6s²', [2, 8, 18, 22, 8, 2], 1.14, 533, 1297, 3347, 7.01, '+3', 'Carl Auer von Welsbach', '1885', 'Rare-earth metal forming Nd₂Fe₁₄B, the strongest permanent magnet material known, essential for electric motors and wind turbines.', 'EV traction motors and wind turbine generators, headphones and speakers, high-power Nd:YAG lasers.'],
  [61, 'Pm', 'Promethium', 145, 'lanthanide', null, 6, 9, 8, 'Solid', '[Xe] 4f⁵ 6s²', [2, 8, 18, 23, 8, 2], 1.13, 540, 1315, 3273, 7.26, '+3', 'Jacob A. Marinsky, Lawrence E. Glendenin & Charles D. Coryell', '1945', 'The only radioactive lanthanide, found only in trace quantities from uranium fission and used in miniature beta-voltaic cells.', 'Spacecraft miniature nuclear batteries, luminous thickness gauges, research phosphor excitation.'],
  [62, 'Sm', 'Samarium', 150.36, 'lanthanide', null, 6, 9, 9, 'Solid', '[Xe] 4f⁶ 6s²', [2, 8, 18, 24, 8, 2], 1.17, 545, 1345, 2173, 7.52, '+2, +3', 'Lecoq de Boisbaudran', '1879', 'Forms samarium-cobalt magnets that retain their magnetic field at far higher temperatures than neodymium magnets.', 'High-temperature SmCo₅ aerospace magnets, nuclear reactor neutron absorbers, SmI₂ organic reducing agent.'],
  [63, 'Eu', 'Europium', 151.96, 'lanthanide', null, 6, 9, 10, 'Solid', '[Xe] 4f⁷ 6s²', [2, 8, 18, 25, 8, 2], 1.20, 547, 1099, 1802, 5.244, '+2, +3', 'Eugène-Anatole Demarçay', '1901', 'The most chemically reactive lanthanide; its +2 and +3 ions produce pure red and blue luminescence in phosphors.', 'Euro banknote anti-counterfeit fluorescent inks, white LED red phosphors, compact fluorescent lamps.'],
  [64, 'Gd', 'Gadolinium', 157.25, 'lanthanide', null, 6, 9, 11, 'Solid', '[Xe] 4f⁷ 5d¹ 6s²', [2, 8, 18, 25, 9, 2], 1.20, 593, 1585, 3273, 7.90, '+3', 'Jean Charles Galissard de Marignac', '1880', 'Contains seven unpaired 4f electrons, giving it an extraordinary magnetic moment and the highest neutron capture cross-section.', 'Intravenous MRI contrast agents, magnetic refrigeration prototypes, nuclear reactor burnable poisons.'],
  [65, 'Tb', 'Terbium', 158.93, 'lanthanide', null, 6, 9, 12, 'Solid', '[Xe] 4f⁹ 6s²', [2, 8, 18, 27, 8, 2], 1.10, 566, 1629, 3396, 8.23, '+3', 'Carl Gustaf Mosander', '1843', 'Silvery lanthanide emitting brilliant emerald-green fluorescence and expanding magnetically in Terfenol-D actuators.', 'Green solid-state phosphors, Terfenol-D sonar transducers and acoustic actuators, fuel cell stabilizers.'],
  [66, 'Dy', 'Dysprosium', 162.50, 'lanthanide', null, 6, 9, 13, 'Solid', '[Xe] 4f¹⁰ 6s²', [2, 8, 18, 28, 8, 2], 1.22, 573, 1680, 2840, 8.540, '+3', 'Lecoq de Boisbaudran', '1886', 'Possesses high magnetic susceptibility; added in small fractions to neodymium magnets to prevent demagnetization at high heat.', 'High-temperature EV motor magnets, metal-halide stadium lighting, nuclear control rods.'],
  [67, 'Ho', 'Holmium', 164.93, 'lanthanide', null, 6, 9, 14, 'Solid', '[Xe] 4f¹¹ 6s²', [2, 8, 18, 29, 8, 2], 1.23, 581, 1734, 2873, 8.79, '+3', 'Marc Delafontaine & Jacques-Louis Soret', '1878', 'Holds the highest magnetic permeability and magnetic moment of any naturally occurring element.', 'Concentrator pole pieces for ultra-high-field magnets, Ho:YAG surgical lasers, optical wavelength calibration.'],
  [68, 'Er', 'Erbium', 167.26, 'lanthanide', null, 6, 9, 15, 'Solid', '[Xe] 4f¹² 6s²', [2, 8, 18, 30, 8, 2], 1.24, 589, 1802, 3141, 9.066, '+3', 'Carl Gustaf Mosander', '1843', 'Pink-ion lanthanide whose optical amplification window at 1550 nm underpins global transoceanic fiber-optic internet cables.', 'Erbium-doped fiber amplifiers (EDFAs) in telecommunications, dermatology Er:YAG lasers, pink glass tinting.'],
  [69, 'Tm', 'Thulium', 168.93, 'lanthanide', null, 6, 9, 16, 'Solid', '[Xe] 4f¹³ 6s²', [2, 8, 18, 31, 8, 2], 1.25, 597, 1818, 2223, 9.32, '+3', 'Per Teodor Cleve', '1879', 'The least abundant non-radioactive rare-earth element; emits soft X-rays when neutron-activated.', 'Portable medical and industrial X-ray sources, surgical thulium fiber lasers, high-Tc superconductor ceramics.'],
  [70, 'Yb', 'Ytterbium', 173.05, 'lanthanide', null, 6, 9, 17, 'Solid', '[Xe] 4f¹⁴ 6s²', [2, 8, 18, 32, 8, 2], 1.10, 603, 1097, 1469, 6.90, '+2, +3', 'Jean Charles Galissard de Marignac', '1878', 'Final element with a completely filled 4f¹⁴ shell, enabling ultra-precise optical lattice atomic clocks.', 'Optical lattice atomic clocks, high-power Yb fiber lasers for metal cutting, stress gauges.'],
  [71, 'Lu', 'Lutetium', 174.97, 'lanthanide', null, 6, 9, 18, 'Solid', '[Xe] 4f¹⁴ 5d¹ 6s²', [2, 8, 18, 32, 9, 2], 1.27, 524, 1925, 3675, 9.841, '+3', 'Georges Urbain & Carl Auer von Welsbach', '1907', 'The densest, hardest, and smallest-radius lanthanide due to lanthanide contraction across the 4f series.', 'PET medical scanner scintillator crystals (LSO), targeted Lu-177 cancer radiotherapy, petroleum cracking.'],
  [72, 'Hf', 'Hafnium', 178.49, 'transition-metal', 4, 6, 6, 4, 'Solid', '[Xe] 4f¹⁴ 5d² 6s²', [2, 8, 18, 32, 10, 2], 1.30, 659, 2506, 4876, 13.31, '+4', 'Dirk Coster & George de Hevesy', '1923', 'Chemically nearly identical to zirconium because of lanthanide contraction, yet absorbs neutrons 600× more strongly.', 'High-k HfO₂ gate dielectrics in modern CPUs, submarine nuclear control rods, plasma torch electrodes.'],
  [73, 'Ta', 'Tantalum', 180.95, 'transition-metal', 5, 6, 6, 5, 'Solid', '[Xe] 4f¹⁴ 5d³ 6s²', [2, 8, 18, 32, 11, 2], 1.50, 761, 3290, 5731, 16.69, '+5', 'Anders Gustaf Ekeberg', '1802', 'Refractory blue-gray metal completely immune to aqua regia below 150 °C and fully bio-inert in human tissue.', 'Miniature smartphone electrolytic capacitors, surgical bone plates, jet turbine superalloys, chemical liners.'],
  [74, 'W', 'Tungsten', 183.84, 'transition-metal', 6, 6, 6, 6, 'Solid', '[Xe] 4f¹⁴ 5d⁴ 6s²', [2, 8, 18, 32, 12, 2], 2.36, 770, 3695, 6203, 19.25, '+4, +6', 'Juan José & Fausto Elhuyar', '1783', 'Possesses the highest melting point of any pure metal (3422 °C) and exceptional density rivaling gold.', 'Tungsten carbide (WC) cutting drills, TIG welding electrodes, X-ray tube targets, radiation shielding.'],
  [75, 'Re', 'Rhenium', 186.21, 'transition-metal', 7, 6, 6, 7, 'Solid', '[Xe] 4f¹⁴ 5d⁵ 6s²', [2, 8, 18, 32, 13, 2], 1.90, 760, 3459, 5903, 21.02, '+4, +7', 'Walter Noddack, Ida Tacke & Otto Berg', '1925', 'Ultra-rare refractory metal with one of the highest boiling points of all elements; resists creep in extreme turbine heat.', 'Single-crystal nickel-rhenium jet turbine blades, platinum-rhenium petroleum reforming catalysts, mass spectrometer filaments.'],
  [76, 'Os', 'Osmium', 190.23, 'transition-metal', 8, 6, 6, 8, 'Solid', '[Xe] 4f¹⁴ 5d⁶ 6s²', [2, 8, 18, 32, 14, 2], 2.20, 840, 3306, 5285, 22.59, '+4, +8', 'Smithson Tennant', '1803', 'The densest naturally occurring element on Earth (22.59 g/cm³); its volatile tetroxide OsO₄ is a classic syn-dihydroxylation reagent.', 'Fountain pen nib tips, electrical wear-resistant pivots, OsO₄ biological microscopy staining.'],
  [77, 'Ir', 'Iridium', 192.22, 'transition-metal', 9, 6, 6, 9, 'Solid', '[Xe] 4f¹⁴ 5d⁷ 6s²', [2, 8, 18, 32, 15, 2], 2.20, 880, 2719, 4403, 22.56, '+3, +4', 'Smithson Tennant', '1803', 'The most corrosion-resistant metal known; an iridium-rich clay layer worldwide marks the Cretaceous-Paleogene asteroid impact.', 'Spark plug electrodes, OLED phosphorescent emitters, crucibles for growing oxide crystals, PEM electrolyzer anodes.'],
  [78, 'Pt', 'Platinum', 195.08, 'transition-metal', 10, 6, 6, 10, 'Solid', '[Xe] 4f¹⁴ 5d⁹ 6s¹', [2, 8, 18, 32, 17, 1], 2.28, 870, 2041.4, 4098, 21.45, '+2, +4', 'Antonio de Ulloa', '1735', 'Precious silvery-white noble metal central to heterogeneous catalysis, hydrogen fuel cells, and chemotherapy drugs.', 'Catalytic converters, proton-exchange membrane fuel cells, cisplatin anticancer therapy, laboratory crucibles.'],
  [79, 'Au', 'Gold', 196.97, 'transition-metal', 11, 6, 6, 11, 'Solid', '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', [2, 8, 18, 32, 18, 1], 2.54, 890, 1337.33, 3243, 19.30, '+1, +3', 'Ancient', 'Prehistoric', 'Relativistic contraction of its 6s orbital narrows the 5d–6s gap, absorbing blue light and giving gold its warm yellow luster.', 'Microelectronic wire bonding, corrosion-free connectors, aerospace thermal reflectors, jewelry and monetary reserves.'],
  [80, 'Hg', 'Mercury', 200.59, 'transition-metal', 12, 6, 6, 12, 'Liquid', '[Xe] 4f¹⁴ 5d¹⁰ 6s²', [2, 8, 18, 32, 18, 2], 2.00, 1007, 234.32, 629.88, 13.534, '+1, +2', 'Ancient', 'Prehistoric', 'The only metallic element that is liquid at standard room temperature, due to relativistic stabilization of its 6s² pair.', 'Scientific barometers and manometers, fluorescent UV lamps, dental amalgams (phasing out), calomel electrodes.'],
  [81, 'Tl', 'Thallium', 204.38, 'post-transition', 13, 6, 6, 13, 'Solid', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', [2, 8, 18, 32, 18, 3], 1.62, 589, 577, 1746, 11.85, '+1, +3', 'William Crookes', '1861', 'Soft post-transition metal named for its bright green spectral emission line; exhibits the inert-pair +1 oxidation state.', 'Medical Tl-201 cardiac stress imaging, infrared optical crystals (KRS-5), high-temperature superconductor research.'],
  [82, 'Pb', 'Lead', 207.2, 'post-transition', 14, 6, 6, 14, 'Solid', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', [2, 8, 18, 32, 18, 4], 2.33, 716, 600.61, 2022, 11.34, '+2, +4', 'Ancient', 'Prehistoric', 'Dense, malleable metal that serves as the stable end-product of three natural radioactive decay chains.', 'Automotive lead-acid starter batteries, X-ray and gamma radiation shielding, ballast weights, acoustic dampening.'],
  [83, 'Bi', 'Bismuth', 208.98, 'post-transition', 15, 6, 6, 15, 'Solid', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', [2, 8, 18, 32, 18, 5], 2.02, 703, 544.7, 1837, 9.78, '+3, +5', 'Claude François Geoffroy', '1753', 'Diamagnetic heavy metal forming iridescent hopper crystals and remarkably low-toxicity compounds.', 'Pepto-Bismol (bismuth subsalicylate), lead-free ammunition and plumbing brass, low-melting fire sprinkler fusible alloys.'],
  [84, 'Po', 'Polonium', 209, 'post-transition', 16, 6, 6, 16, 'Solid', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', [2, 8, 18, 32, 18, 6], 2.00, 812, 527, 1235, 9.196, '+2, +4', 'Marie & Pierre Curie', '1898', 'Intensely alpha-radioactive chalcogen isolated from pitchblende uranium ore by Marie and Pierre Curie.', 'Industrial static eliminator brushes, space probe radioisotope heat sources, neutron triggers.'],
  [85, 'At', 'Astatine', 210, 'metalloid', 17, 6, 6, 17, 'Solid', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', [2, 8, 18, 32, 18, 7], 2.20, 890, 575, 610, 7.0, '-1, +1', 'Dale R. Corson, Kenneth Ross MacKenzie & Emilio Segrè', '1940', 'The rarest naturally occurring element in Earth’s crust; its short-lived At-211 isotope is studied for targeted alpha therapy.', 'Experimental At-211 targeted alpha-particle cancer radiotherapy.'],
  [86, 'Rn', 'Radon', 222, 'noble-gas', 18, 6, 6, 18, 'Gas', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', [2, 8, 18, 32, 18, 8], 2.20, 1037, 202, 211.5, 0.00973, '0, +2', 'Friedrich Ernst Dorn', '1900', 'Dense, colorless radioactive noble gas formed underground from radium decay; can accumulate in unventilated basements.', 'Basement air-quality monitoring, geological fault-line radon tracking, historical radiotherapy.'],
  [87, 'Fr', 'Francium', 223, 'alkali-metal', 1, 7, 7, 1, 'Solid', '[Rn] 7s¹', [2, 8, 18, 32, 18, 8, 1], 0.70, 380, 300, 950, 1.87, '+1', 'Marguerite Perey', '1939', 'The heaviest and most unstable alkali metal (half-life 22 min for Fr-223), studied in optical traps for parity nonconservation.', 'Fundamental atomic physics spectroscopy and parity-violation experiments.'],
  [88, 'Ra', 'Radium', 226, 'alkaline-earth', 2, 7, 7, 2, 'Solid', '[Rn] 7s²', [2, 8, 18, 32, 18, 8, 2], 0.90, 509, 973, 2010, 5.5, '+2', 'Marie & Pierre Curie', '1898', 'Luminescent radioactive alkaline earth metal isolated from uranium ore; its Ra-223 isotope targets bone metastases.', 'Ra-223 dichloride prostate cancer bone radiotherapy, historical radioluminescent watch dials.'],
  [89, 'Ac', 'Actinium', 227, 'actinide', 3, 7, 10, 4, 'Solid', '[Rn] 6d¹ 7s²', [2, 8, 18, 32, 18, 9, 2], 1.10, 499, 1500, 3500, 10.0, '+3', 'André-Louis Debierne', '1899', 'Silvery radioactive metal that glows pale blue in the dark due to Cherenkov/air ionization; lends its name to the actinides.', 'Ac-225 targeted alpha-immunotherapy trials, neutron sources when alloyed with beryllium.'],
  [90, 'Th', 'Thorium', 232.04, 'actinide', null, 7, 10, 5, 'Solid', '[Rn] 6d² 7s²', [2, 8, 18, 32, 18, 10, 2], 1.30, 587, 2023, 5061, 11.7, '+4', 'Jöns Jacob Berzelius', '1828', 'Weakly radioactive primordial actinide three times more abundant than uranium; investigated for molten-salt breeder reactors.', 'TIG welding thoriated tungsten electrodes, high-temperature magnesium alloys, next-generation thorium reactors.'],
  [91, 'Pa', 'Protactinium', 231.04, 'actinide', null, 7, 10, 6, 'Solid', '[Rn] 5f² 6d¹ 7s²', [2, 8, 18, 32, 20, 9, 2], 1.50, 568, 1841, 4300, 15.37, '+5', 'Kasimir Fajans & Oswald Helmuth Göhring', '1913', 'Dense, silvery radioactive actinide bridging thorium and uranium in the natural decay series.', 'Radiometric dating of deep-sea sediments (Pa-231 / Th-230 ratios).'],
  [92, 'U', 'Uranium', 238.03, 'actinide', null, 7, 10, 7, 'Solid', '[Rn] 5f³ 6d¹ 7s²', [2, 8, 18, 32, 21, 9, 2], 1.38, 598, 1405.3, 4404, 19.1, '+4, +6', 'Martin Heinrich Klaproth', '1789', 'Dense primordial actinide whose U-235 isotope sustains controlled nuclear fission chain reactions.', 'Commercial nuclear power reactor fuel, depleted-uranium radiation shielding, uranium-lead geological dating.'],
  [93, 'Np', 'Neptunium', 237, 'actinide', null, 7, 10, 8, 'Solid', '[Rn] 5f⁴ 6d¹ 7s²', [2, 8, 18, 32, 22, 9, 2], 1.36, 605, 917, 4273, 20.45, '+3, +4, +5, +6', 'Edwin McMillan & Philip H. Abelson', '1940', 'The first synthetic transuranium actinide, produced in nuclear reactors as a precursor to plutonium-238.', 'Target material for Pu-238 spacecraft RTG production, fast-neutron detector sensors.'],
  [94, 'Pu', 'Plutonium', 244, 'actinide', null, 7, 10, 9, 'Solid', '[Rn] 5f⁶ 7s²', [2, 8, 18, 32, 24, 8, 2], 1.28, 585, 912.5, 3501, 19.85, '+3, +4, +5, +6', 'Glenn T. Seaborg et al.', '1940', 'Complex actinide exhibiting six solid allotropes; Pu-238 powers deep-space probes like Voyager and Perseverance.', 'Pu-238 radioisotope thermoelectric generators (RTGs) for Mars rovers and deep-space missions, MOX nuclear fuel.'],
  [95, 'Am', 'Americium', 243, 'actinide', null, 7, 10, 10, 'Solid', '[Rn] 5f⁷ 7s²', [2, 8, 18, 32, 25, 8, 2], 1.13, 578, 1449, 2880, 12.0, '+3', 'Glenn T. Seaborg et al.', '1944', 'Synthetic actinide whose Am-241 isotope emits alpha particles to ionize air inside household smoke detectors.', 'Ionization household smoke detectors, industrial glass thickness gauges, neutron radiography sources.'],
  [96, 'Cm', 'Curium', 247, 'actinide', null, 7, 10, 11, 'Solid', '[Rn] 5f⁷ 6d¹ 7s²', [2, 8, 18, 32, 25, 9, 2], 1.28, 581, 1613, 3383, 13.51, '+3', 'Glenn T. Seaborg, Ralph A. James & Albert Ghiorso', '1944', 'Intensely radioactive actinide named after Marie and Pierre Curie; emits enough alpha heat to glow faintly red-violet.', 'Alpha Particle X-ray Spectrometers (APXS) aboard Mars rovers to analyze Martian rock chemistry.'],
  [97, 'Bk', 'Berkelium', 247, 'actinide', null, 7, 10, 12, 'Solid', '[Rn] 5f⁹ 7s²', [2, 8, 18, 32, 27, 8, 2], 1.30, 601, 1259, 2900, 14.78, '+3, +4', 'Stanley G. Thompson, Albert Ghiorso & Glenn T. Seaborg', '1949', 'Synthetic transuranic metal produced in milligram quantities and used as target material to synthesize tennessine (117).', 'Scientific target material for superheavy element synthesis (tennessine) and actinide chemistry research.'],
  [98, 'Cf', 'Californium', 251, 'actinide', null, 7, 10, 13, 'Solid', '[Rn] 5f¹⁰ 7s²', [2, 8, 18, 32, 28, 8, 2], 1.30, 608, 1173, 1743, 15.1, '+3', 'Stanley G. Thompson, Kenneth Street Jr., Albert Ghiorso & Glenn T. Seaborg', '1950', 'One microgram of Cf-252 emits 170 million neutrons per minute via spontaneous fission.', 'Reactor startup neutron sources, coal/cement elemental analyzers, neutron cancer brachytherapy.'],
  [99, 'Es', 'Einsteinium', 252, 'actinide', null, 7, 10, 14, 'Solid', '[Rn] 5f¹¹ 7s²', [2, 8, 18, 32, 29, 8, 2], 1.30, 619, 1133, 1269, 8.84, '+3', 'Albert Ghiorso et al.', '1952', 'Synthetic actinide discovered in 1952 thermonuclear test debris and named in honor of Albert Einstein.', 'Fundamental actinide coordination chemistry and heavy-ion synthesis of mendelevium.'],
  [100, 'Fm', 'Fermium', 257, 'actinide', null, 7, 10, 15, 'Solid', '[Rn] 5f¹² 7s²', [2, 8, 18, 32, 30, 8, 2], 1.30, 627, 1800, null, 9.7, '+3', 'Albert Ghiorso et al.', '1952', 'The heaviest element that can be synthesized by neutron bombardment of lighter elements.', 'Pure nuclear structure and heavy-element chemistry research.'],
  [101, 'Md', 'Mendelevium', 258, 'actinide', null, 7, 10, 16, 'Solid', '[Rn] 5f¹³ 7s²', [2, 8, 18, 32, 31, 8, 2], 1.30, 635, 1100, null, 10.3, '+2, +3', 'Albert Ghiorso, Bernard Harvey, Gregory Choppin, Stanley G. Thompson & Glenn T. Seaborg', '1955', 'Named in honor of Dmitri Mendeleev; exhibits a relatively stable divalent Md²⁺ ion in aqueous solution.', 'Basic research into relativistic f-orbital bonding and nuclear decay modes.'],
  [102, 'No', 'Nobelium', 259, 'actinide', null, 7, 10, 17, 'Solid', '[Rn] 5f¹⁴ 7s²', [2, 8, 18, 32, 32, 8, 2], 1.30, 642, 1100, null, 9.9, '+2, +3', 'Joint Institute for Nuclear Research & Lawrence Berkeley Lab', '1966', 'Final 5f actinide; uniquely prefers the +2 oxidation state in solution because of its closed 5f¹⁴ subshell.', 'Investigating relativistic electron shell stability at the end of the actinide row.'],
  [103, 'Lr', 'Lawrencium', 266, 'actinide', null, 7, 10, 18, 'Solid', '[Rn] 5f¹⁴ 7s² 7p¹', [2, 8, 18, 32, 32, 8, 3], 1.30, 470, 1900, null, 14.4, '+3', 'Albert Ghiorso, Torbjørn Sikkeland, Almon E. Larsh & Robert M. Latimer', '1961', 'Terminates the actinide series; relativistic effects unexpectedly favor a 7p¹ ground-state valence electron over 6d¹.', 'Single-atom gas-phase ionization and relativistic quantum chemistry benchmarks.'],
  [104, 'Rf', 'Rutherfordium', 267, 'transition-metal', 4, 7, 7, 4, 'Solid', '[Rn] 5f¹⁴ 6d² 7s²', [2, 8, 18, 32, 32, 10, 2], null, 580, 2400, 5800, 17.0, '+4', 'Joint Institute for Nuclear Research & Lawrence Berkeley Lab', '1969', 'The first transactinide (superheavy) element, behaving chemically as a tetravalent Group 4 homolog of hafnium.', 'Rapid automated aqueous and gas-phase single-atom chemistry experiments.'],
  [105, 'Db', 'Dubnium', 268, 'transition-metal', 5, 7, 7, 5, 'Solid', '[Rn] 5f¹⁴ 6d³ 7s²', [2, 8, 18, 32, 32, 11, 2], null, 665, null, null, 21.6, '+5', 'Joint Institute for Nuclear Research & Lawrence Berkeley Lab', '1970', 'Named after the nuclear research center in Dubna; shows pentavalent Group 5 behavior with subtle relativistic deviations.', 'Nuclear physics and single-atom complexation studies.'],
  [106, 'Sg', 'Seaborgium', 269, 'transition-metal', 6, 7, 7, 6, 'Solid', '[Rn] 5f¹⁴ 6d⁴ 7s²', [2, 8, 18, 32, 32, 12, 2], null, 757, null, null, 23.0, '+6', 'Lawrence Berkeley National Laboratory', '1974', 'Honors nuclear chemist Glenn T. Seaborg; forms volatile hexacarbonyl Sg(CO)₆ like tungsten and molybdenum.', 'Testing periodic Group 6 homology in superheavy carbonyl complexes.'],
  [107, 'Bh', 'Bohrium', 270, 'transition-metal', 7, 7, 7, 7, 'Solid', '[Rn] 5f¹⁴ 6d⁵ 7s²', [2, 8, 18, 32, 32, 13, 2], null, 740, null, null, 26.0, '+7', 'GSI Helmholtz Centre for Heavy Ion Research', '1981', 'Named after Niels Bohr; forms volatile oxychloride BhO₃Cl analogous to rhenium.', 'Superheavy nuclear shell stability and thermochromatography studies.'],
  [108, 'Hs', 'Hassium', 277, 'transition-metal', 8, 7, 7, 8, 'Solid', '[Rn] 5f¹⁴ 6d⁶ 7s²', [2, 8, 18, 32, 32, 14, 2], null, 730, null, null, 27.0, '+8', 'GSI Helmholtz Centre for Heavy Ion Research', '1984', 'Predicted to be extraordinarily dense; forms volatile tetroxide HsO₄ confirming its Group 8 status below osmium.', 'Probing deformed nuclear shells around Z = 108 and volatile tetroxide chemistry.'],
  [109, 'Mt', 'Meitnerium', 278, 'transition-metal', 9, 7, 7, 9, 'Solid', '[Rn] 5f¹⁴ 6d⁷ 7s²', [2, 8, 18, 32, 32, 15, 2], null, 800, null, null, 27.0, '+1, +3', 'GSI Helmholtz Centre for Heavy Ion Research', '1982', 'Honors nuclear fission pioneer Lise Meitner; exists only for milliseconds in heavy-ion accelerators.', 'Nuclear decay spectroscopy in particle accelerators.'],
  [110, 'Ds', 'Darmstadtium', 281, 'transition-metal', 10, 7, 7, 10, 'Solid', '[Rn] 5f¹⁴ 6d⁸ 7s²', [2, 8, 18, 32, 32, 16, 2], null, 960, null, null, 26.0, '+2, +4', 'GSI Helmholtz Centre for Heavy Ion Research', '1994', 'Synthetic Group 10 element named after Darmstadt, Germany; predicted to be a noble metal homolog of platinum.', 'Heavy-ion nuclear fusion research.'],
  [111, 'Rg', 'Roentgenium', 282, 'transition-metal', 11, 7, 7, 11, 'Solid', '[Rn] 5f¹⁴ 6d⁹ 7s²', [2, 8, 18, 32, 32, 17, 2], null, 1020, null, null, 22.0, '+3', 'GSI Helmholtz Centre for Heavy Ion Research', '1994', 'Honors X-ray discoverer Wilhelm Conrad Röntgen; relativistic shifts are calculated to make it silvery rather than gold-colored.', 'Fundamental superheavy atomic structure calculations and decay tracking.'],
  [112, 'Cn', 'Copernicium', 285, 'transition-metal', 12, 7, 7, 12, 'Liquid', '[Rn] 5f¹⁴ 6d¹⁰ 7s²', [2, 8, 18, 32, 32, 18, 2], null, 1155, 283, 340, 14.0, '+2', 'GSI Helmholtz Centre for Heavy Ion Research', '1996', 'Named after Nicolaus Copernicus; strong relativistic contraction of 7s² makes it volatile and noble-gas-like at room temperature.', 'Gas-adsorption experiments testing relativistic Group 12 volatility.'],
  [113, 'Nh', 'Nihonium', 286, 'post-transition', 13, 7, 7, 13, 'Solid', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', [2, 8, 18, 32, 32, 18, 3], null, 705, 700, 1430, 16.0, '+1', 'RIKEN Nishina Center', '2004', 'The first element discovered in Asia (RIKEN, Japan); predicted to favor the +1 oxidation state like thallium.', 'Superheavy element synthesis and alpha-decay chain verification.'],
  [114, 'Fl', 'Flerovium', 289, 'post-transition', 14, 7, 7, 14, 'Solid', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', [2, 8, 18, 32, 32, 18, 4], null, 824, 284, 380, 11.4, '+2', 'Joint Institute for Nuclear Research & Lawrence Livermore Lab', '1998', 'Sitting near the predicted nuclear "island of stability"; relativistic spin-orbit splitting makes its 7p₁/₂ subshell unusually inert.', 'Investigating quasi-noble-gas chemical inertness in Group 14.'],
  [115, 'Mc', 'Moscovium', 290, 'post-transition', 15, 7, 7, 15, 'Solid', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', [2, 8, 18, 32, 32, 18, 5], null, 538, 670, 1400, 13.5, '+1, +3', 'Joint Institute for Nuclear Research & Lawrence Livermore Lab', '2003', 'Synthetic Group 15 element decaying rapidly into nihonium; predicted to form an easily ionized Mc⁺ cation.', 'Superheavy nuclear physics research.'],
  [116, 'Lv', 'Livermorium', 293, 'post-transition', 16, 7, 7, 16, 'Solid', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', [2, 8, 18, 32, 32, 18, 6], null, 664, 700, 1100, 12.9, '+2', 'Joint Institute for Nuclear Research & Lawrence Livermore Lab', '2000', 'Named after Lawrence Livermore National Laboratory; Group 16 homolog of polonium.', 'Accelerator-based nuclear synthesis research.'],
  [117, 'Ts', 'Tennessine', 294, 'metalloid', 17, 7, 7, 17, 'Solid', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', [2, 8, 18, 32, 32, 18, 7], null, 743, 720, 883, 7.2, '+1, +3', 'Joint Institute for Nuclear Research, ORNL & Vanderbilt', '2010', 'Positioned at the bottom of Group 17, yet relativistic effects are calculated to give it semimetallic rather than halogen behavior.', 'Testing periodic limits of halogen reactivity in the 7th period.'],
  [118, 'Og', 'Oganesson', 294, 'noble-gas', 18, 7, 7, 18, 'Solid', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', [2, 8, 18, 32, 32, 18, 8], null, 860, 325, 450, 7.0, '0, +2', 'Joint Institute for Nuclear Research & Lawrence Livermore Lab', '2002', 'Heaviest known element (Z = 118); relativistic spin-orbit coupling blurs its shells so strongly that it is predicted to be a solid semiconductor rather than a gas.', 'Theoretical quantum electrodynamics and superheavy nuclear shell studies.'],
];

export const ELEMENTS: ChemicalElement[] = RAW_ELEMENTS.map((item) => ({
  number: item[0],
  symbol: item[1],
  name: item[2],
  atomicMass: item[3],
  category: item[4],
  group: item[5],
  period: item[6],
  gridRow: item[7],
  gridCol: item[8],
  phase: item[9],
  electronConfig: item[10],
  shells: item[11],
  electronegativity: item[12],
  ionizationEnergy: item[13],
  meltingPoint: item[14],
  boilingPoint: item[15],
  density: item[16],
  oxidationStates: item[17],
  discoveredBy: item[18],
  discoveryYear: item[19],
  summary: item[20],
  applications: item[21],
}));
