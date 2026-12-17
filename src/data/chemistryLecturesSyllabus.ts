import type {
  ChemChapterGroup,
  ChemistryLectureStatus,
  ChemMathConnection,
  ChemToolConnection,
  ChemistryVisualId,
} from "../types/chemistryLectures";

export interface ChemSectionSummary {
  id: string;
  chapterNumber: number;
  sectionCode: string;
  title: string;
  status: ChemistryLectureStatus;
  estimatedMinutes: number;
  prerequisites: string[];
  toolConnections?: ChemToolConnection[];
  mathConnections?: ChemMathConnection[];
  visualId?: ChemistryVisualId;
  searchTerms: string[];
}

export interface ChemChapterSummary {
  number: number;
  title: string;
  subtitle: string;
  sections: ChemSectionSummary[];
}

export const CHEM_CHAPTER_INDEX: ChemChapterSummary[] = [
  {
    "number": 1,
    "title": "Matter: Its Properties and Measurement",
    "subtitle": "The scientific method, physical/chemical and intensive/extensive properties, classification and separation of matter, SI base units and dimensional analysis, density, percent composition, temperature scales, significant figures, and error propagation.",
    "sections": [
      {
        "id": "chem-1-1",
        "chapterNumber": 1,
        "sectionCode": "1.1",
        "title": "The Scientific Method and Quantitative Chemical Inquiry",
        "status": "published",
        "estimatedMinutes": 25,
        "prerequisites": [],
        "searchTerms": [
          "Distinguish qualitative observations from quantitative measurements ($\\text{number} \\times \\text{unit}$) and identify independent, dependent, and controlled experimental variables.",
          "Contrast an empirical **scientific law** (summarizing reproducible patterns) from a **hypothesis** (testable tentative explanation) and a **scientific theory** (unifying mechanistic model).",
          "Apply falsifiability and reproducibility criteria to evaluate competing chemical models (e.g., phlogiston vs. Lavoisier's oxygen conservation theory).",
          "1. Observations, Controlled Variables, and Scientific Laws",
          "2. Hypotheses, Theories (Models), and Empirical Falsification",
          "Structure of a Physical Measurement",
          "Laws vs. Theories in Lavoisier’s Combustion Experiments",
          "Isolating Variables in a Catalytic Yield Study"
        ]
      },
      {
        "id": "chem-1-2",
        "chapterNumber": 1,
        "sectionCode": "1.2",
        "title": "States of Matter and Physical, Chemical, Intensive, and Extensive Properties",
        "status": "published",
        "estimatedMinutes": 25,
        "prerequisites": [
          "chem-1-1"
        ],
        "searchTerms": [
          "Contrast the microscopic particle spacing, intermolecular freedom, and macroscopic compressibility of **solids**, **liquids**, and **gases**.",
          "Distinguish **physical properties/changes** (identity of substance conserved) from **chemical properties/changes** (new chemical species formed via bond reorganization).",
          "Classify **extensive** ($X \\propto n$) vs. **intensive** ($Y$ invariant under scaling) properties, and prove mathematically why any ratio of extensive quantities is intensive.",
          "1. Microscopic Structure of Solids, Liquids, and Gases",
          "2. Physical vs. Chemical Properties and Transformations",
          "3. Scaling Law for Extensive and Intensive Properties",
          "Intensive Quotient Principle",
          "Classifying Properties and Changes of Metallic Sodium",
          "Scaling Test on Electrical Resistance vs. Resistivity"
        ]
      },
      {
        "id": "chem-1-3",
        "chapterNumber": 1,
        "sectionCode": "1.3",
        "title": "Classification of Matter and Physical Separation of Mixtures",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-1-2"
        ],
        "toolConnections": [
          {
            "pageId": "distillation-lab",
            "label": "Fractional & Vacuum Distillation",
            "context": "Separate miscible liquid mixtures by exploiting boiling-point and vapor-pressure contrasts."
          },
          {
            "pageId": "chromatography-lab",
            "label": "Column Chromatography & $R_f$ Separation",
            "context": "Separate components via differential partitioning between stationary and mobile phases."
          }
        ],
        "searchTerms": [
          "Classify any sample along the hierarchy: **pure substances** (**elements** vs. **compounds**) vs. **mixtures** (**homogeneous solutions** vs. **heterogeneous mixtures**).",
          "Distinguish allotropes of an element (e.g., $\\ce{O2}$ vs. $\\ce{O3}$, graphite vs. diamond) from compounds containing multiple elements.",
          "Design multi-step physical separation schemes (**filtration**, **distillation**, **recrystallization**, **extraction**, **chromatography**) using quantitative phase and property differences.",
          "1. Pure Substances (Elements & Compounds) vs. Mixtures",
          "2. Physical Separation Methods & Partition Metrics",
          "TLC Retention Factor",
          "N-Pass Liquid Extraction Remaining Fraction",
          "Designing a Quantitative Separation Flowsheet for a 4-Component Mixture",
          "TLC Retention Factor and Single-Stage Extraction Partitioning",
          "Fractional & Vacuum Distillation",
          "Column Chromatography & $R_f$ Separation"
        ]
      },
      {
        "id": "chem-1-4",
        "chapterNumber": 1,
        "sectionCode": "1.4",
        "title": "Measurement of Matter: The SI System, Derived Units, and Dimensional Analysis",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-1-3"
        ],
        "searchTerms": [
          "List the seven **SI base units** and convert fluently across metric prefixes spanning femto ($10^{-15}$) to tera ($10^{12}$).",
          "Construct derived chemical units for **volume** ($\\mathrm{m^3, L, mL}$), **force** ($\\mathrm{N}$), **pressure** ($\\mathrm{Pa, bar, atm, mmHg}$), and **energy** ($\\mathrm{J, kJ, cal, eV}$).",
          "Execute multi-step **dimensional analysis (factor-label conversions)**, including squared/cubed geometric powers and equation dimensional checks.",
          "1. The Seven SI Base Units and Metric Prefixes",
          "2. Derived Units, Non-SI Equivalents, and Dimensional Analysis",
          "Exact Volume Equivalences",
          "Pressure & Energy Benchmarks",
          "Multi-Step Cubic Unit Conversion for Crystal Unit-Cell Volume",
          "Dimensional Analysis of Surface Adsorption Coverage & Pressure Units",
          "Checking Dimensional Homogeneity of Gas-Law Constants"
        ]
      },
      {
        "id": "chem-1-5",
        "chapterNumber": 1,
        "sectionCode": "1.5",
        "title": "Density, Solution Mass Percent Composition, and Temperature Scales",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-1-4"
        ],
        "searchTerms": [
          "Apply density $\\rho = \\dfrac{m}{V}$ as an intensive identifier and algebraic conversion factor for pure solids, liquids, and irregular displaced volumes.",
          "Combine solution density $\\rho_{\\mathrm{sol}}$ with mass percent $w\\%$ to compute pure solute mass or required solution volume, and analyze two-component alloy/mixture densities.",
          "Convert temperatures and temperature intervals seamlessly across Kelvin ($T_{\\mathrm{K}}$), Celsius ($t_{^\\circ\\mathrm{C}}$), and Fahrenheit ($t_{^\\circ\\mathrm{F}}$).",
          "1. Density, Buoyancy, and Thermal Expansion",
          "2. Mass Percent Composition and Mixture Density Algebra",
          "3. Absolute Kelvin, Celsius, and Fahrenheit Scales (Points vs. Intervals)",
          "Solution Solute Mass from Density & w%",
          "Ideal Additive-Volume Mixture Density",
          "Temperature Scale Conversions",
          "Pycnometer Density & Gold-Silver Alloy Composition",
          "Dispensing Pure $\\ce{H2SO4}$ from Concentrated Aqueous Reagent",
          "Temperature Points vs. Temperature Intervals Across K, °C, and °F"
        ]
      },
      {
        "id": "chem-1-6",
        "chapterNumber": 1,
        "sectionCode": "1.6",
        "title": "Uncertainties in Measurement, Significant Figures, and Error Propagation",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-1-5"
        ],
        "mathConnections": [
          {
            "sectionId": "16-4",
            "sectionCode": "16.4",
            "label": "Error Propagation & Least Squares",
            "context": "Quadrature propagation of random instrument errors via partial derivatives."
          },
          {
            "sectionId": "16-2",
            "sectionCode": "16.2",
            "label": "Sample Moments & Standard Deviation",
            "context": "Define sample mean and standard deviation across replicate measurements."
          }
        ],
        "searchTerms": [
          "Separate **random error** (precision, measured by standard deviation $s$) from **systematic error** (accuracy bias against a certified reference $\\mu_{\\mathrm{true}}$).",
          "Count significant figures unambiguously (exact numbers, leading/captive/trailing zeros, scientific notation) and propagate them through addition/subtraction, multiplication/division, multi-step guard digits, and $\\log_{10}$/antilogarithms.",
          "Compute exact **quadrature uncertainty propagation** $\\sigma_f = \\sqrt{\\sum_i \\left(\\dfrac{\\partial f}{\\partial x_i}\\sigma_{x_i}\\right)^2}$ for sums, products, powers, and densities.",
          "1. Systematic vs. Random Errors, Precision, and Accuracy",
          "2. Significant Figures and Logarithmic Rounding Rules",
          "3. Rigorous Quadrature Error Propagation",
          "Sample Mean & Standard Deviation",
          "General Quadrature Propagation",
          "Logarithmic / pH Uncertainty",
          "Statistical Mean, Standard Deviation, Accuracy, and Precision",
          "Mixed Arithmetic, Logarithms, and Guard Digits",
          "Cylinder Density & Propagated Uncertainty (Squaring Variable Errors)",
          "Error Propagation & Least Squares",
          "Sample Moments & Standard Deviation"
        ]
      }
    ]
  },
  {
    "number": 2,
    "title": "Atoms and the Atomic Theory",
    "subtitle": "Conservation of mass, definite and multiple proportions, electrons and Millikan charge quantization, Rutherford nuclear scattering, atomic number and isotopes, average atomic masses, the periodic table, and the mole.",
    "sections": [
      {
        "id": "chem-2-1",
        "chapterNumber": 2,
        "sectionCode": "2.1",
        "title": "Early Chemical Discoveries and the Atomic Theory",
        "status": "published",
        "estimatedMinutes": 25,
        "prerequisites": [
          "chem-1-3",
          "chem-1-4"
        ],
        "searchTerms": [
          "Apply Lavoisier's **Law of Conservation of Mass** and Proust's **Law of Constant Composition** to predict product masses and excess unreacted reagent.",
          "Verify Dalton's **Law of Multiple Proportions** by comparing small-integer ratios of element $B$ per unit mass of element $A$ across distinct binary compounds.",
          "State Dalton's original atomic postulates and explain which postulates required revision after the discovery of isotopes and subatomic particles.",
          "1. Conservation of Mass and Constant Composition",
          "2. Multiple Proportions and Dalton’s Atomic Postulates",
          "Mass Fraction (Constant Composition)",
          "Multiple Proportions Ratio",
          "Mass Conservation and Constant Composition in Iron Sulfide Synthesis",
          "Verifying Multiple Proportions Across Nitrogen Oxides"
        ]
      },
      {
        "id": "chem-2-2",
        "chapterNumber": 2,
        "sectionCode": "2.2",
        "title": "Electrons and Other Discoveries in Atomic Physics",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-2-1"
        ],
        "toolConnections": [
          {
            "pageId": "cathode-ray",
            "label": "Cathode Ray Experiment",
            "context": "Deflect electron beams with crossed E and B fields to extract e/m_e."
          },
          {
            "pageId": "oil-drop",
            "label": "Millikan Oil Drop Experiment",
            "context": "Balance charged droplets against gravity to extract elementary charge e."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "9-1",
            "sectionCode": "9.1",
            "label": "Stokes Drag & Lorentz ODEs",
            "context": "Balancing electric, magnetic, and viscous forces in classic subatomic experiments."
          }
        ],
        "searchTerms": [
          "Derive J. J. Thomson's electron charge-to-mass ratio $\\dfrac{e}{m_e} = \\dfrac{E}{B^2 r}$ from crossed electric and magnetic deflection measurements.",
          "Explain how Robert Millikan combined Stokes gravitational settling with electrostatic suspension to prove charge quantization ($q = n e$) and determine $e$ and $m_e$.",
          "Distinguish cathode rays ($\\beta^-$, electrons), X-rays (high-energy photons), $\\alpha$ particles ($\\ce{^{4}_{2}He^{2+}}$), and $\\gamma$ rays by charge, mass, and field deflection.",
          "1. Cathode Rays and Thomson’s Velocity-Selector Measurement",
          "2. Millikan Oil-Drop Quantization and Natural Radioactivity",
          "Thomson Specific Charge",
          "Millikan Quantized Droplet Balance",
          "Crossed-Field Electron Velocity, Cyclotron Radius, and Energy",
          "Millikan Droplet Balance & Greatest-Common-Divisor Extraction of e",
          "Cathode Ray Experiment",
          "Millikan Oil Drop Experiment",
          "Stokes Drag & Lorentz ODEs"
        ]
      },
      {
        "id": "chem-2-3",
        "chapterNumber": 2,
        "sectionCode": "2.3",
        "title": "The Nuclear Atom",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-2-2"
        ],
        "toolConnections": [
          {
            "pageId": "gold-foil",
            "label": "Gold Foil Experiment",
            "context": "Compare Thomson plum-pudding vs. Rutherford nuclear Coulomb α-backscattering."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "6-3",
            "sectionCode": "6.3",
            "label": "Spherical Cross-Sections",
            "context": "Solid-angle Rutherford scattering differential distribution."
          }
        ],
        "searchTerms": [
          "Contrast J. J. Thomson's diffuse \"plum-pudding\" model against Ernest Rutherford's nuclear model using the Geiger–Marsden $\\alpha$-scattering experiment.",
          "Use Rutherford's scattering law ($N(\\theta) \\propto \\sin^{-4}(\\theta/2)$) and head-on Coulomb energy conservation to bound nuclear radius ($r_{\\mathrm{nuc}} \\sim 10^{-15}\\;\\mathrm{m}$ vs. $r_{\\mathrm{atom}} \\sim 10^{-10}\\;\\mathrm{m}$).",
          "Explain how Rutherford identified the **proton** and how James Chadwick ($1932$) discovered the **neutron** using elastic recoil kinematics.",
          "1. Rutherford–Geiger–Marsden Alpha Scattering and Nuclear Scale",
          "2. Discovery of Protons and Neutrons",
          "Rutherford Differential Scattering Scaling",
          "Empirical Nuclear Radius Scaling",
          "Nuclear Volume Fraction and Nuclear Density of Gold-197",
          "Head-On Alpha Distance of Closest Approach to a Gold Nucleus",
          "Gold Foil Experiment",
          "Spherical Cross-Sections"
        ]
      },
      {
        "id": "chem-2-4",
        "chapterNumber": 2,
        "sectionCode": "2.4",
        "title": "Chemical Elements, Atomic Number, Mass Number, and Isotopes",
        "status": "published",
        "estimatedMinutes": 25,
        "prerequisites": [
          "chem-2-3"
        ],
        "searchTerms": [
          "Interpret standard nuclide notation $\\ce{^{A}_{Z}X^{q}}$ to extract proton count ($Z$), neutron count ($N = A - Z$), and electron count ($Z - q$).",
          "Distinguish **isotopes** (same $Z$, different $N$), **isobars** (same $A$, different $Z$), **isotones** (same $N$), and **isoelectronic** species (identical $n_{e^-}$).",
          "Apply magnetic-sector mass spectrometry optics ($r = \\dfrac{1}{B}\\sqrt{\\dfrac{2 m V}{q}}$) to explain how isotopes are separated by mass-to-charge ratio.",
          "1. Nuclide Notation, Ions, and Nuclear Families",
          "2. Mass Spectrometry and Isotope Separation Optics",
          "Nuclide Subatomic Accounting",
          "Magnetic-Sector Mass Spectrometer Radius",
          "Subatomic Census and Classification Across Nuclides and Ions",
          "Mass-Spectrometric Resolution of Neon-20 and Neon-22 Ions"
        ]
      },
      {
        "id": "chem-2-5",
        "chapterNumber": 2,
        "sectionCode": "2.5",
        "title": "Atomic Masses and Isotopic Abundance Analysis",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-2-4"
        ],
        "mathConnections": [
          {
            "sectionId": "16-2",
            "sectionCode": "16.2",
            "label": "Weighted Expectation Values",
            "context": "Average atomic weight as an abundance-weighted discrete probability mean."
          }
        ],
        "searchTerms": [
          "Define the **unified atomic mass unit** ($\\mathrm{u}$ or $\\mathrm{Da}$) using $\\ce{^{12}C} \\equiv 12\\;\\mathrm{u}$ exactly and explain why nuclidic masses differ slightly from mass numbers $A$.",
          "Compute standard atomic weight $A_r = \\sum_i f_i m_i$ from multi-isotope data and invert $A_r$ for two-isotope fractional abundances.",
          "Predict relative **molecular mass-spectrum** isotopologue intensities (such as $\\ce{Cl2}$ or $\\ce{CH2Br2}$) via binomial expansion.",
          "1. The Carbon-12 Scale and Abundance-Weighted Atomic Weights",
          "2. Molecular Isotopologue Envelope Statistics",
          "Average Atomic Weight",
          "Two-Isotope Inversion Formula",
          "Extracting Natural Isotope Abundances of Boron and Bromine",
          "Three-Isotope Magnesium Average Mass & Cl2 Peak Intensities",
          "Weighted Expectation Values"
        ]
      },
      {
        "id": "chem-2-6",
        "chapterNumber": 2,
        "sectionCode": "2.6",
        "title": "Introduction to the Periodic Table",
        "status": "published",
        "estimatedMinutes": 25,
        "prerequisites": [
          "chem-2-4"
        ],
        "toolConnections": [
          {
            "pageId": "periodic-table",
            "label": "Periodic Table of the Elements",
            "context": "Inspect group families, periods, electron shells, and physical states across 118 elements."
          }
        ],
        "searchTerms": [
          "Explain how Dmitri Mendeleev ($1869$) arranged elements by chemical periodicity and how Henry Moseley ($1913$) proved **atomic number $Z$** ($\\sqrt{\\nu} \\propto Z - \\sigma$) is the true periodic ordering parameter.",
          "Locate **periods** ($1\\text{–}7$), **groups** ($1\\text{–}18$), **main-group** vs. **transition** vs. **inner-transition (lanthanide/actinide)** blocks, and **metals, metalloids, and nonmetals**.",
          "Predict common monatomic ionic charges of main-group metals and nonmetals from proximity to Group $18$ noble gases.",
          "1. From Mendeleev’s Periodic Law to Moseley’s Atomic-Number Proof",
          "2. Blocks, Metals vs. Nonmetals, and Main-Group Ion Charges",
          "Moseley X-Ray Periodic Law",
          "Moseley X-Ray Spectroscopy Identification of an Unknown Element",
          "Predicting Monatomic Ions and Binary Ionic Formulas from Group Placement",
          "Periodic Table of the Elements"
        ]
      },
      {
        "id": "chem-2-7",
        "chapterNumber": 2,
        "sectionCode": "2.7",
        "title": "The Concept of the Mole and the Avogadro Constant",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-1-5",
          "chem-2-5"
        ],
        "searchTerms": [
          "State the exact $2019$ SI definition of the **mole** ($N_A = 6.02214076 \\times 10^{23}\\;\\mathrm{mol^{-1}}$) and convert fluently across mass ($m$), moles ($n$), and particle counts ($N$).",
          "Connect elemental molar mass $M$ and macroscopic density $\\rho$ to compute **molar volume** $V_m = \\dfrac{M}{\\rho}$ and effective single-atom spacing.",
          "Execute trace impurity ($\\mathrm{ppm}/\\mathrm{ppb}$) atomic census calculations in condensed phases.",
          "1. Exact Avogadro Constant and Mass–Mole–Entity Chains",
          "2. Molar Volume, Density, and Atomic-Scale Estimates",
          "Mole–Mass–Entity Bridge",
          "Molar Volume & Atomic Volume",
          "Copper Coin Census: Moles, Atoms, Molar Volume, and Total Electrons",
          "Trace Dopant Atom Concentration in Electronic-Grade Silicon"
        ]
      }
    ]
  },
  {
    "number": 3,
    "title": "Chemical Compounds",
    "subtitle": "Molecular vs. ionic formulas, structural motifs and isomers, the mole within compounds, mass percent composition, empirical and molecular formulas, combustion analysis, oxidation states, and systematic inorganic and organic nomenclature.",
    "sections": [
      {
        "id": "chem-3-1",
        "chapterNumber": 3,
        "sectionCode": "3.1",
        "title": "Types of Chemical Compounds and Their Formulas",
        "status": "published",
        "estimatedMinutes": 25,
        "prerequisites": [
          "chem-2-5",
          "chem-2-6",
          "chem-2-7"
        ],
        "searchTerms": [
          "Contrast discrete covalent **molecules** (true molecular formulas) against extended 3D **ionic crystal lattices** (empirical formula units).",
          "Interpret **empirical**, **molecular**, **structural**, **condensed structural**, and **skeletal line-angle** chemical formulas accurately.",
          "Recognize **constitutional isomers** and basic organic functional groups ($-\\ce{OH}$, $-\\ce{COOH}$, $-\\ce{NH2}$) from structural formulas.",
          "1. Molecular Compounds, Ionic Lattices, and Formula Hierarchy",
          "2. Constitutional Isomers, Skeletal Formulas, and Hydrates",
          "Bulk Electroneutrality Condition",
          "Subscript Accounting in Complex Salts, Hydrates, and Empirical Reductions",
          "Translating Condensed Formulas, Skeletal Structures, and Isomers"
        ]
      },
      {
        "id": "chem-3-2",
        "chapterNumber": 3,
        "sectionCode": "3.2",
        "title": "The Mole Concept and Chemical Compounds",
        "status": "published",
        "estimatedMinutes": 25,
        "prerequisites": [
          "chem-2-7",
          "chem-3-1"
        ],
        "searchTerms": [
          "Calculate **molecular mass** (discrete covalent molecules) and **formula mass** (ionic lattices) in $\\mathrm{u}$ and **molar mass** $M$ in $\\mathrm{g\\cdot mol^{-1}}$.",
          "Convert seamlessly among compound mass ($m$), compound moles ($n$), number of formula units ($N$), and moles or counts of constituent atoms and ions.",
          "Compute the mass of a single molecule or formula unit using $m_1 = \\dfrac{M}{N_A}$.",
          "1. Formula Mass, Molecular Mass, and Molar Mass",
          "2. Internal Stoichiometry: From Compound Moles to Atom & Ion Moles",
          "Molar Formula Mass",
          "Internal Mole & Entity Conversion",
          "Counting Ions and Oxygen Atoms in Aluminum Sulfate",
          "Molecular Mass, Nitrogen Atom Count, and Single-Molecule Mass of Caffeine"
        ]
      },
      {
        "id": "chem-3-3",
        "chapterNumber": 3,
        "sectionCode": "3.3",
        "title": "Composition of Chemical Compounds",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-3-2"
        ],
        "searchTerms": [
          "Calculate elemental **mass percent composition** directly from any chemical formula and use gravimetric factors to convert between compound mass and element mass.",
          "Convert experimental mass-percent composition data into the simplest whole-number **empirical formula**.",
          "Determine the true **molecular formula** by pairing an empirical formula with an independently measured molar mass.",
          "1. Elemental Mass Percent and Gravimetric Mass Factors",
          "2. Inverting Mass Percentages to Empirical and Molecular Formulas",
          "Mass Percent Composition",
          "Empirical-to-Molecular Integer Scaling",
          "Mass Percent Composition and Gravimetric Supply of Potassium Dichromate",
          "Empirical and Molecular Formula of Adipic Acid (Nylon Precursor)"
        ]
      },
      {
        "id": "chem-3-4",
        "chapterNumber": 3,
        "sectionCode": "3.4",
        "title": "Combustion Analysis, Hydrates, and Degree of Unsaturation",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-3-3"
        ],
        "searchTerms": [
          "Convert $\\ce{CO2}$ and $\\ce{H2O}$ masses captured in a combustion train into carbon and hydrogen masses and determine sample oxygen **by difference**.",
          "Combine combustion data with independent heteroatom assays (e.g., $\\ce{N}$ via Kjeldahl/Dumas or halogens via $\\ce{AgX}$) to solve quaternary $\\ce{C_x H_y N_z O_w}$ formulas.",
          "Determine hydration stoichiometry $x$ in $\\ce{Salt\\cdot x H2O}$ and verify molecular formula validity using the **Index of Hydrogen Deficiency ($\\mathrm{IHD}$)**.",
          "1. Combustion-Train Conservation for Carbon, Hydrogen, and Oxygen",
          "2. Hydrate Gravimetry and the Index of Hydrogen Deficiency",
          "Combustion Analysis Atom Recovery",
          "Index of Hydrogen Deficiency (IHD)",
          "Empirical and Molecular Formula of Ascorbic Acid via Combustion",
          "Quaternary CHNO Analysis of Acetaminophen Using Two Analytical Runs"
        ]
      },
      {
        "id": "chem-3-5",
        "chapterNumber": 3,
        "sectionCode": "3.5",
        "title": "Oxidation States: Electronic Bookkeeping in Compounds and Ions",
        "status": "published",
        "estimatedMinutes": 25,
        "prerequisites": [
          "chem-2-6",
          "chem-3-1"
        ],
        "searchTerms": [
          "Apply the hierarchical **oxidation-state rules** consistently across neutral molecules, polyatomic ions, metal hydrides, peroxides, and superoxides.",
          "Distinguish **formal average oxidation states** from inequivalent **structural oxidation states** inside mixed-valence or catenated ions ($\\ce{S2O3^{2-}}, \\ce{S4O6^{2-}}, \\ce{NH4NO3}, \\ce{Fe3O4}$).",
          "Recognize why oxidation states reflect covalent bond polarity bookkeeping rather than literal full ionic charges.",
          "1. Charge Conservation and the IUPAC Assignment Priority Rules",
          "2. Average vs. Site-Specific Structural Oxidation States",
          "Oxidation State Sum Rule",
          "Assigning Oxidation States Across Ions, Superoxides, and Hydrides",
          "Resolving Structural Oxidation States in Peroxides and Mixed-Valence Species"
        ]
      },
      {
        "id": "chem-3-6",
        "chapterNumber": 3,
        "sectionCode": "3.6",
        "title": "Naming Inorganic Compounds: Ionic Salts, Molecular Binaries, and Hydrates",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-3-5"
        ],
        "searchTerms": [
          "Name binary and polyatomic **ionic compounds** using Stock Roman numerals ONLY when the cation exhibits multiple oxidation states.",
          "Master names, formulas, and charges of core **polyatomic ions** ($\\ce{NH4^+, OH^-, CN^-, CO3^{2-}, NO3^-, SO4^{2-}, PO4^{3-}, MnO4^-, Cr2O7^{2-}}$).",
          "Name **binary molecular compounds** with Greek numerical prefixes and **hydrates** with fractional/integer water prefixes.",
          "1. Ionic Nomenclature, Fixed vs. Variable Cations, and Polyatomic Ions",
          "2. Binary Molecular Compounds and Crystalline Hydrates",
          "Binary Ionic vs. Binary Molecular Naming Rule",
          "Distinguishing Ionic Stock Naming vs. Binary Molecular Naming",
          "Writing Neutral Chemical Formulas from Systematic Names"
        ]
      },
      {
        "id": "chem-3-7",
        "chapterNumber": 3,
        "sectionCode": "3.7",
        "title": "Acids, Bases, Oxoacids, Acid Salts, and Introductory Organic Nomenclature",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-3-6"
        ],
        "searchTerms": [
          "Name **binary acids** (*hydro-...-ic acid*), **oxoacids** and **oxoanions** across four-member oxidation ladders (*per-/-ate*, *-ate*, *-ite*, *hypo-/-ite*), and **acid salts** (*hydrogen...* / *dihydrogen...*).",
          "Identify and name basic **bases** (hydroxide salts and ammonia/amines).",
          "Apply introductory IUPAC **organic nomenclature** to straight-chain and simply branched alkanes ($\\mathrm{C_1\\text{–}C_{10}}$), primary alcohols (*-ol*), and carboxylic acids (*-oic acid*).",
          "1. Binary Acids, Oxoacid Ladders, and Acid Salts",
          "2. Introductory Organic Stems and Functional-Group Suffixes",
          "Oxoacid–Oxoanion Suffix Correspondence",
          "Navigating Oxoacid Ladders and Polyprotic Acid Salts",
          "Introductory IUPAC Naming of Organic Molecules"
        ]
      }
    ]
  },
  {
    "number": 4,
    "title": "Chemical Reactions",
    "subtitle": "Balancing chemical equations via linear algebra, reaction stoichiometry, solution molarity and dilutions, limiting reactants and ICE tables, multi-step and parallel yields, atom economy, solution reaction stoichiometry, and simultaneous mixtures.",
    "sections": [
      {
        "id": "chem-4-1",
        "chapterNumber": 4,
        "sectionCode": "4.1",
        "title": "Chemical Equations, Reaction Classification, and Null-Space Matrix Balancing",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-3-2",
          "chem-3-6"
        ],
        "toolConnections": [
          {
            "pageId": "equation-balancer",
            "label": "Chemical Equation Balancer",
            "context": "Row-reduce atom and charge conservation matrices to exact rational RREF coefficients."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "3-2",
            "sectionCode": "3.2",
            "label": "Linear Systems & RREF",
            "context": "Solving homogeneous stoichiometric null-space systems A c = 0."
          }
        ],
        "searchTerms": [
          "Stoichiometric conservation matrix A c = 0 and Rank-Nullity Theorem",
          "Physical state notation (s), (l), (g), (aq) and charge conservation",
          "Synthesis, decomposition, combustion, single and double displacement reactions",
          "Null-Space Conservation Matrix",
          "Multi-dimensional null space incomplete combustion",
          "Balancing Ammonia Catalytic Oxidation by Inspection and Algebra",
          "Chemical Equation Balancer",
          "Linear Systems & RREF"
        ]
      },
      {
        "id": "chem-4-2",
        "chapterNumber": 4,
        "sectionCode": "4.2",
        "title": "Reaction Stoichiometry, Solution Molarity, and Quantitative Dilutions",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-4-1",
          "chem-1-5"
        ],
        "searchTerms": [
          "Extent of reaction invariant and mass-mole-mass stoichiometry",
          "Solution molarity M and commercial mass-percent density conversions",
          "Dilution conservation M1 V1 = M2 V2 and multi-step serial dilutions",
          "Electrolyte ion molarities upon aqueous salt mixing",
          "Mass Percent & Density to Molarity"
        ]
      },
      {
        "id": "chem-4-3",
        "chapterNumber": 4,
        "sectionCode": "4.3",
        "title": "Limiting Reactants, ICE Extent Tables, and Excess Reagent Accounting",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-4-2"
        ],
        "visualId": "chem-stoichiometry-yield",
        "searchTerms": [
          "Maximum reaction extent criterion xi_max = min(n_i,0 / |nu_i|)",
          "Stoichiometric ICE (Initial, Change, Final) accounting tables and mass conservation audit",
          "Thermite limiting reactant, excess remaining aluminum, and Andrussow three-reactant process",
          "Haber-Bosch ammonia synthesis excess gas"
        ]
      },
      {
        "id": "chem-4-4",
        "chapterNumber": 4,
        "sectionCode": "4.4",
        "title": "Theoretical & Percent Yield, Consecutive/Parallel Reactions, and Atom Economy",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-4-3"
        ],
        "searchTerms": [
          "Theoretical, actual, and percent yield with backward feedstock scaling",
          "Consecutive multi-step synthesis yield Y_overall = prod Y_j and net overall equations",
          "Parallel competing reactions: conversion X, selectivity S, and yield Y = X S",
          "Green chemistry Atom Economy and environmental E-factor"
        ]
      },
      {
        "id": "chem-4-5",
        "chapterNumber": 4,
        "sectionCode": "4.5",
        "title": "Solution-Phase Reaction Stoichiometry, Gravimetric Analysis, and Simultaneous Mixtures",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-4-2",
          "chem-4-3"
        ],
        "mathConnections": [
          {
            "sectionId": "3-1",
            "sectionCode": "3.1",
            "label": "Gaussian Elimination & Linear Systems",
            "context": "Solving 2 x 2 conservation systems for binary alloy and mixture compositions."
          }
        ],
        "searchTerms": [
          "Solution-phase limiting reactants in millimoles and post-reaction ion census",
          "Gravimetric precipitation analysis and gravimetric factor (BaSO4, AgCl)",
          "Simultaneous mixture stoichiometry (2 x 2 linear systems for Mg/Al alloys and CaCO3/MgCO3 blends)",
          "Post-precipitation mass and spectator ion molarities"
        ]
      }
    ]
  },
  {
    "number": 5,
    "title": "Introduction to Reactions in Aqueous Solutions",
    "subtitle": "Aqueous electrolytes, ionic strength, solubility rules, and net ionic equations; acid-base neutralization, gas-forming metathesis, back-titration, and double-indicator titrations; oxidation numbers and half-reaction balancing; metal and halogen activity series with oxidizing acids; and quantitative redox titrations including iodometry.",
    "sections": [
      {
        "id": "chem-5-1",
        "chapterNumber": 5,
        "sectionCode": "5.1",
        "title": "Aqueous Electrolytes, Ionic Strength, Solubility Rules, and Net Ionic Equations",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-4-2",
          "chem-4-5"
        ],
        "searchTerms": [
          "Strong electrolytes, weak electrolytes, degree of ionization alpha, and nonelectrolytes",
          "Mixed-electrolyte ion molarities, total particle molarity, and ionic strength I = 1/2 sum c_i z_i^2",
          "Aqueous solubility rules, halide/sulfate exceptions, and mercury(I) vs mercury(II)",
          "Complete ionic and spectator-free net ionic equations with post-precipitation ion census"
        ]
      },
      {
        "id": "chem-5-2",
        "chapterNumber": 5,
        "sectionCode": "5.2",
        "title": "Acid-Base Neutralization, Gas-Forming Metathesis, and Volumetric Titration Stoichiometry",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-5-1"
        ],
        "toolConnections": [
          {
            "pageId": "titration",
            "label": "Titration Tools & Burette Workbench",
            "context": "Dispense titrant with live equivalence indicators and volumetric stoichiometry."
          }
        ],
        "searchTerms": [
          "Arrhenius vs Bronsted-Lowry proton transfer, amphiprotic ions, and oxide anhydrides",
          "Gas-forming metathesis liberating CO2, SO2, H2S, and NH3",
          "Primary standards KHP and Na2CO3, equivalence point vs endpoint, and polyprotic stoichiometry",
          "Back-titration of antacid CaCO3, Kjeldahl nitrogen assay, and Warder double-indicator NaOH/Na2CO3/NaHCO3 titrations",
          "Titration Tools & Burette Workbench"
        ]
      },
      {
        "id": "chem-5-3",
        "chapterNumber": 5,
        "sectionCode": "5.3",
        "title": "Oxidation-Reduction Reactions, Oxidation Numbers, and Half-Reaction Balancing",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-3-5",
          "chem-5-1"
        ],
        "toolConnections": [
          {
            "pageId": "galvanic-cell",
            "label": "Galvanic Cell & Redox Explorer",
            "context": "Separate oxidation and reduction half-cells to watch electron flow across an external wire."
          }
        ],
        "searchTerms": [
          "IUPAC oxidation number rules, peroxides, metal hydrides, CrO5, K2FeO4, and organic carbon oxidation state",
          "Ion-electron half-reaction balancing in acidic H+/H2O and basic OH-/H2O media",
          "Disproportionation (P4, Cl2, S8), comproportionation, and multi-atom sulfide oxidation (As2S3)",
          "Galvanic Cell & Redox Explorer"
        ]
      },
      {
        "id": "chem-5-4",
        "chapterNumber": 5,
        "sectionCode": "5.4",
        "title": "Metal and Halogen Activity Series, Single-Displacement, and Oxidizing Acids",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-5-1",
          "chem-5-2",
          "chem-5-3"
        ],
        "searchTerms": [
          "Metal activity series with cold water, steam, and non-oxidizing acids",
          "Halogen oxidizing series F2 > Cl2 > Br2 > I2",
          "Amphoteric Al and Zn dissolution in NaOH, passivation, aqua regia, and oxidizing HNO3 / hot H2SO4",
          "Quantitative cementation strip mass change delta m and copper-silver alloy dissolution"
        ]
      },
      {
        "id": "chem-5-5",
        "chapterNumber": 5,
        "sectionCode": "5.5",
        "title": "Quantitative Redox Titrations, Iodometry, and Multi-Component Solution Analysis",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-5-2",
          "chem-5-3"
        ],
        "searchTerms": [
          "Permanganometry, dichromatometry, cerimetry, and H2SO4 vs HCl acid selection",
          "Direct iodimetry vs indirect iodometry with thiosulfate S2O3^2- and starch-triiodide endpoint",
          "Winkler dissolved oxygen assay, hypochlorite bleach titration, and copper(II) ore iodometry",
          "Orthogonal dual-titration analysis of H2C2O4/KHC2O4 and FeC2O4/Fe2(C2O4)3 mixtures"
        ]
      }
    ]
  },
  {
    "number": 6,
    "title": "Gases",
    "subtitle": "Hydrostatic pressure, barometry and manometry, empirical gas laws, the ideal gas equation, molar volume and vapor density, gas-phase stoichiometry, Dalton's law and wet-gas collection, kinetic molecular theory, Maxwell-Boltzmann speed distributions, Graham effusion, collision dynamics, and real-gas equations of state.",
    "sections": [
      {
        "id": "chem-6-1",
        "chapterNumber": 6,
        "sectionCode": "6.1",
        "title": "Properties of Gases, Pressure Measurement, and Simple Gas Laws",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-1-5",
          "chem-4-2"
        ],
        "toolConnections": [
          {
            "pageId": "gas-laws",
            "label": "Gas Laws & Piston Compression Lab",
            "context": "Vary piston volume, temperature, and moles to compare isothermal $P$-$V$ hyperbolas and isobaric $V$-$T$ lines."
          }
        ],
        "searchTerms": [
          "Define gas pressure as normal force per unit area $P = \\dfrac{F}{A}$ and convert accurately among $\\mathrm{Pa}$, $\\mathrm{kPa}$, $\\mathrm{bar}$, $\\mathrm{atm}$, $\\mathrm{Torr}$, and $\\mathrm{mmHg}$.",
          "Derive hydrostatic fluid pressure $P = \\rho g h$ and analyze mercury barometers, alternative-liquid columns ($\\rho_1 h_1 = \\rho_2 h_2$), and closed- or open-end manometers.",
          "Apply Boyle's law ($PV = k_1$), Charles's law ($\\dfrac{V}{T} = k_2$), Amontons's law ($\\dfrac{P}{T} = k_3$), and Avogadro's law ($\\dfrac{V}{n} = k_4$) using strictly absolute Kelvin temperatures.",
          "Combine the empirical gas laws into $\\dfrac{P_1 V_1}{T_1} = \\dfrac{P_2 V_2}{T_2}$ to solve multi-variable state changes and capillary hydrostatic equilibrium problems.",
          "1. Macroscopic Properties of Gases and Pressure Units",
          "2. Hydrostatic Pressure, Barometers, and Manometers",
          "3. Empirical Simple Gas Laws: Boyle, Charles, Amontons, and Avogadro",
          "4. The Combined Gas Law and Response Coefficients",
          "Hydrostatic Fluid Pressure",
          "Open-End Manometer Relation",
          "Boyle’s & Charles’s Laws",
          "Amontons’s & Avogadro’s Laws",
          "Combined Gas Law",
          "Multi-Fluid Barometer Column and Open-End Manometer Reading",
          "Boyle’s Law with a Mercury-Trapped Capillary Column",
          "Combined Gas Law Expansion of a Stratospheric Weather Balloon",
          "Gas Laws & Piston Compression Lab"
        ]
      },
      {
        "id": "chem-6-2",
        "chapterNumber": 6,
        "sectionCode": "6.2",
        "title": "The Ideal Gas Equation, Molar Volume, Gas Density, and Vapor Molar Mass",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-6-1"
        ],
        "toolConnections": [
          {
            "pageId": "gas-laws",
            "label": "Ideal Gas State-Space Explorer",
            "context": "Inspect how $PV = nRT$ links pressure, molar volume, and density across STP and SATP conditions."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-1",
            "sectionCode": "5.1",
            "label": "Equation-of-State Differentials",
            "context": "Partial derivatives of $P(V, T, n)$ along isothermal, isobaric, and isochoric paths."
          }
        ],
        "searchTerms": [
          "Synthesize Boyle's, Charles's, and Avogadro's laws into the ideal gas equation $PV = nRT$ and select the exact unit-matched value of the universal gas constant $R$.",
          "Distinguish IUPAC STP ($273.15\\;\\mathrm{K}$, $1\\;\\mathrm{bar}$, $V_m^\\circ = 22.711\\;\\mathrm{L\\cdot mol^{-1}}$), traditional STP ($1\\;\\mathrm{atm}$, $V_m = 22.414\\;\\mathrm{L\\cdot mol^{-1}}$), and SATP ($298.15\\;\\mathrm{K}$, $1\\;\\mathrm{bar}$, $V_m = 24.790\\;\\mathrm{L\\cdot mol^{-1}}$).",
          "Compute gas density $\\rho = \\dfrac{PM}{RT}$, determine unknown vapor molar masses $M = \\dfrac{\\rho RT}{P}$ via Dumas experiments, and evaluate Archimedes gas buoyancy.",
          "Relate apparent vapor molar mass $M_{\\mathrm{app}}$ to the degree of thermal dissociation $\\alpha$ for gas-phase equilibria such as $\\ce{N2O4(g) <=> 2 NO2(g)}$ and $\\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$.",
          "1. Synthesis of the Ideal Gas Equation and the Universal Gas Constant",
          "2. Standard Reference States: IUPAC STP, Traditional STP, and SATP",
          "3. Gas Density, Dumas Molar Mass Determination, and Buoyancy",
          "4. Apparent Molar Mass of Thermally Dissociating Vapors",
          "Ideal Gas Equation of State",
          "Universal Gas Constant",
          "Ideal Gas Density",
          "Dumas Vapor Molar Mass",
          "Net Buoyant Lift Mass",
          "Degree of Thermal Dissociation from Vapor Density",
          "Dumas Bulb Vapor Density and Molecular Formula Determination",
          "Comparing Buoyant Lift of a Helium Airship and a Hot-Air Balloon",
          "Degree of Dissociation of Dinitrogen Tetroxide from Vapor Density",
          "Ideal Gas State-Space Explorer",
          "Equation-of-State Differentials"
        ]
      },
      {
        "id": "chem-6-3",
        "chapterNumber": 6,
        "sectionCode": "6.3",
        "title": "Gases in Chemical Reactions and Gas-Phase Stoichiometry",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-6-2",
          "chem-4-2"
        ],
        "searchTerms": [
          "Couple the ideal gas equation $n = \\dfrac{PV}{RT}$ directly to balanced chemical equations for gas-evolving and gas-consuming reactions, including percent yield and purity.",
          "Apply Gay-Lussac's law of combining volumes ($\\dfrac{V_A}{V_B} = \\dfrac{\\nu_A}{\\nu_B}$) to gas reactions conducted at identical temperature and pressure.",
          "Determine limiting reagents, final partial pressures, and total pressure changes $\\Delta P = \\Delta n_{\\mathrm{gas}} \\dfrac{RT}{V}$ inside rigid constant-volume reactors.",
          "Deduce unknown molecular formulas of combustible gases from eudiometric volume contractions and selective chemical absorption (such as $\\ce{KOH(aq)}$ absorbing $\\ce{CO2}$).",
          "1. Coupling Ideal Gas State Variables to Reaction Stoichiometry",
          "2. Gay-Lussac’s Law of Combining Volumes",
          "3. Rigid Constant-Volume Reactors and Eudiometric Gas Analysis",
          "Gas-to-Mole Stoichiometry Bridge",
          "Gay-Lussac’s Law of Combining Volumes",
          "Constant-Volume Reactor Pressure Change",
          "Eudiometric Hydrocarbon Relations",
          "Manometric Conversion Formula",
          "Automotive Airbag Inflation from Sodium Azide",
          "Limiting-Reagent Oxidation of Nitric Oxide in a Rigid Vessel",
          "Eudiometric Combustion and Selective Absorption of an Unknown Hydrocarbon"
        ]
      },
      {
        "id": "chem-6-4",
        "chapterNumber": 6,
        "sectionCode": "6.4",
        "title": "Mixtures of Gases, Dalton’s Law of Partial Pressures, and Wet-Gas Collection",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-6-2",
          "chem-6-3"
        ],
        "searchTerms": [
          "Compute partial pressures $P_i = x_i P_{\\mathrm{tot}}$, mole fractions $x_i = \\dfrac{n_i}{n_{\\mathrm{tot}}}$, average molar mass $\\overline{M} = \\sum_i x_i M_i$, and mixture density using Dalton's law.",
          "Solve connected multi-bulb gas-mixing problems under both isothermal ($P_f = \\dfrac{\\sum P_i V_i}{\\sum V_i}$) and two-temperature ($T_1 \\neq T_2$) mechanical equilibrium.",
          "Correct gas samples collected over water using tabulated aqueous vapor pressures $P_{\\ce{H2O}}(T)$ and hydrostatic water-column offsets $\\rho_{\\ce{H2O}} g \\Delta h$.",
          "Analyze relative humidity, dew point, and isothermal compression of moist air beyond the saturation vapor pressure where liquid water condenses.",
          "1. Dalton’s Law, Mole Fractions, Average Molar Mass, and Amagat’s Law",
          "2. Connected Multi-Bulb Mixing: Isothermal and Two-Temperature Systems",
          "3. Collection of Gases Over Water and Hydrostatic Level Correction",
          "4. Relative Humidity, Dew Point, and Condensation Under Compression",
          "Dalton’s Law of Partial Pressures",
          "Average Molar Mass & Mixture Density",
          "Isothermal Multi-Bulb Mixing",
          "Non-Isothermal Two-Bulb Equilibrium",
          "Wet-Gas Collection Pressure Correction",
          "Relative Humidity",
          "Three-Bulb Isothermal Gas Mixing and Average Molar Mass",
          "Hydrogen Collected Over Water with Non-Leveled Hydrostatic Correction",
          "Isothermal Compression of Moist Air Beyond Water Saturation"
        ]
      },
      {
        "id": "chem-6-5",
        "chapterNumber": 6,
        "sectionCode": "6.5",
        "title": "Kinetic Molecular Theory, Maxwell-Boltzmann Distributions, Effusion, and Collision Dynamics",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-6-2",
          "chem-6-4"
        ],
        "toolConnections": [
          {
            "pageId": "gas-laws",
            "label": "Maxwell-Boltzmann & Kinetic Theory Simulator",
            "context": "Explore how temperature and molar mass reshape $f(u)$, $u_{\\mathrm{mp}}$, $\\overline{u}$, and $u_{\\mathrm{rms}}$."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "12-3",
            "sectionCode": "12.3",
            "label": "Gaussian Tail Integrals",
            "context": "Integrating the high-speed tail of the Maxwell-Boltzmann distribution above an energy threshold."
          },
          {
            "sectionId": "16-2",
            "sectionCode": "16.2",
            "label": "Moments & Speeds",
            "context": "Deriving $u_{\\mathrm{mp}}$, $\\overline{u}$, and $u_{\\mathrm{rms}}$ directly from continuous probability moments."
          }
        ],
        "searchTerms": [
          "Derive $PV = \\dfrac{1}{3} N m \\overline{u^2}$ from the five postulates of Kinetic Molecular Theory and prove that average translational kinetic energy $\\overline{E}_{k,\\mathrm{mol}} = \\dfrac{3}{2} RT$ depends solely on $T$.",
          "Analyze the Maxwell-Boltzmann speed distribution $f(u)$ and compute the most probable ($u_{\\mathrm{mp}}$), mean ($\\overline{u}$), and root-mean-square ($u_{\\mathrm{rms}}$) speeds in SI units.",
          "Derive Graham's law of effusion $\\dfrac{r_A}{r_B} = \\sqrt{\\dfrac{M_B}{M_A}}$ from wall collision flux $Z_W$ and solve unequal-pressure effusion and multi-stage isotope enrichment ($\\ce{^{235}UF6}/\\ce{^{238}UF6}$) problems.",
          "Calculate molecular collision cross-section $\\sigma = \\pi d^2$, collision frequency $z$, and mean free path $\\lambda = \\dfrac{k_B T}{\\sqrt{2}\\pi d^2 P}$ across atmospheric and ultra-high-vacuum regimes.",
          "1. Postulates of Kinetic Molecular Theory and Microscopic Pressure Derivation",
          "2. The Maxwell-Boltzmann Speed Distribution and Characteristic Speeds",
          "3. Wall Collision Flux, Graham’s Law of Effusion, and Isotope Enrichment",
          "4. Intermolecular Collision Frequency and Mean Free Path",
          "Microscopic Kinetic Pressure & Translational Energy",
          "Maxwell-Boltzmann Speed Distribution",
          "Characteristic Molecular Speeds",
          "Graham’s Law of Effusion (Generalized)",
          "Multi-Stage Isotope Enrichment",
          "Collision Frequency & Mean Free Path",
          "Characteristic Speeds and Kinetic Energy of Nitrogen vs. Helium",
          "Unknown Molar Mass by Graham Effusion and Multi-Stage $\\ce{UF6}$ Enrichment",
          "Mean Free Path and Collision Frequency of Nitrogen Across Pressure Regimes",
          "Maxwell-Boltzmann & Kinetic Theory Simulator",
          "Gaussian Tail Integrals",
          "Moments & Speeds"
        ]
      },
      {
        "id": "chem-6-6",
        "chapterNumber": 6,
        "sectionCode": "6.6",
        "title": "Real Gases, Compressibility Factor, Virial Expansion, and the van der Waals Equation",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-6-2",
          "chem-6-5"
        ],
        "toolConnections": [
          {
            "pageId": "gas-laws",
            "label": "Ideal vs. van der Waals Simulator",
            "context": "Compare ideal isotherms against van der Waals compressibility curves $Z(P)$ and critical behavior."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "1-4",
            "sectionCode": "1.4",
            "label": "Power Series & Virial Expansions",
            "context": "Expanding the van der Waals excluded-volume denominator into a virial power series in $\\dfrac{1}{V_m}$."
          },
          {
            "sectionId": "5-2",
            "sectionCode": "5.2",
            "label": "Implicit Differentiation & Critical Inflection",
            "context": "Solving $\\left(\\dfrac{\\partial P}{\\partial V_m}\\right)_{T_c} = 0$ and $\\left(\\dfrac{\\partial^2 P}{\\partial V_m^2}\\right)_{T_c} = 0$ for critical constants."
          }
        ],
        "searchTerms": [
          "Quantify non-ideal gas behavior via the compressibility factor $Z = \\dfrac{P V_m}{R T}$ and diagnose attractive ($Z < 1$) versus repulsive/excluded-volume ($Z > 1$) dominance.",
          "Relate the virial equation of state $Z = 1 + \\dfrac{B(T)}{V_m} + \\dfrac{C(T)}{V_m^2} + \\cdots$ to pairwise intermolecular forces and define the Boyle temperature $T_B$ where $B(T_B) = 0$.",
          "Apply the van der Waals equation $\\left(P + \\dfrac{n^2 a}{V^2}\\right)(V - nb) = nRT$, interpret the microscopic origins of $a$ and $b = 4 N_A V_{\\mathrm{mol}}$, and derive $B(T) = b - \\dfrac{a}{RT}$ and $T_B = \\dfrac{a}{Rb}$.",
          "Derive the van der Waals critical constants ($V_c = 3b$, $P_c = \\dfrac{a}{27b^2}$, $T_c = \\dfrac{8a}{27Rb}$, $Z_c = \\dfrac{3}{8}$) and apply the Law of Corresponding States using reduced coordinates $(P_r, V_r, T_r)$.",
          "1. Deviations from Ideality and the Compressibility Factor",
          "2. The Virial Equation of State and the Boyle Temperature",
          "3. The van der Waals Equation: Microscopic Origin and Virial Expansion",
          "4. Critical Phenomena and the Law of Corresponding States",
          "Compressibility Factor",
          "Virial Equation of State",
          "van der Waals Equation of State",
          "van der Waals Second Virial Coefficient & Boyle Temperature",
          "van der Waals Critical Constants",
          "Reduced van der Waals Equation (Corresponding States)",
          "Ideal vs. van der Waals Pressure on a Supercritical $\\ce{CO2}$ Isotherm",
          "Boyle Temperature, Second Virial Coefficient, and Molecular Radius of $\\ce{N2}$",
          "Critical Constants of Methane and Corresponding States Scaling",
          "Ideal vs. van der Waals Simulator",
          "Power Series & Virial Expansions",
          "Implicit Differentiation & Critical Inflection"
        ]
      }
    ]
  },
  {
    "number": 7,
    "title": "Thermochemistry",
    "subtitle": "Energy and heat transfer, specific and molar heat capacities, phase-transition heating curves, mechanical P-V work, the First Law of Thermodynamics, adiabatic processes, enthalpy, coffee-cup and bomb calorimetry, Hess's law, standard enthalpies of formation, Kirchhoff's law, bond enthalpies, fuel energetics, and adiabatic flame temperature.",
    "sections": [
      {
        "id": "chem-7-1",
        "chapterNumber": 7,
        "sectionCode": "7.1",
        "title": "Energy, Heat, Specific Heat Capacity, and Thermal Equilibrium",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-6-2"
        ],
        "searchTerms": [
          "Classify thermodynamic systems (open, closed, isolated) and apply the IUPAC sign convention ($q > 0$ and $w > 0$ into the system) along with exact energy unit conversions ($1\\;\\mathrm{cal} = 4.184\\;\\mathrm{J}$).",
          "Distinguish heat capacity $C$, specific heat capacity $c_s = \\dfrac{C}{m}$, and molar heat capacity $C_m = \\dfrac{C}{n}$, and relate solid metallic heat capacities to the Dulong-Petit law ($C_m \\approx 3R$).",
          "Construct complete multi-segment heating curves combining sensible heat ($q = m c_s \\Delta T$) and latent heats of fusion ($\\Delta_{\\mathrm{fus}} H$) and vaporization ($\\Delta_{\\mathrm{vap}} H$), and solve adiabatic thermal-equilibrium problems including partial vs. complete phase melting.",
          "Integrate temperature-dependent molar heat capacities $C_{p,m}(T) = a + bT + \\dfrac{c}{T^2}$ across wide temperature intervals to evaluate exact constant-pressure heat transfers.",
          "1. Thermodynamic Systems, Internal Energy, and Sign Conventions",
          "2. Heat Capacity, Specific Heat, and the Dulong-Petit Relation",
          "3. Adiabatic Thermal Equilibrium and Phase-Transition Heating Curves",
          "4. Temperature-Dependent Heat Capacity and Integral Heat Transfer",
          "Sensible Heat Transfer",
          "Dulong-Petit Law for Solid Metals",
          "Adiabatic Thermal Equilibrium",
          "Latent Heat of Phase Change",
          "Temperature-Dependent Heat Integral",
          "Specific Heat Capacity and Dulong-Petit Identification of a Metal",
          "Five-Stage Heating Curve from Subzero Ice to Superheated Steam",
          "Complete vs. Partial Melting in Ice-Water Thermal Equilibrium"
        ]
      },
      {
        "id": "chem-7-2",
        "chapterNumber": 7,
        "sectionCode": "7.2",
        "title": "Mechanical P-V Work, State Functions, and the First Law of Thermodynamics",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-7-1"
        ],
        "mathConnections": [
          {
            "sectionId": "5-1",
            "sectionCode": "5.1",
            "label": "Exact Differentials",
            "context": "Contrasting the exact state differential $dU$ against path-dependent inexact differentials $\\delta q$ and $\\delta w$."
          },
          {
            "sectionId": "4-2",
            "sectionCode": "4.2",
            "label": "Definite Integrals & Work Areas",
            "context": "Computing mechanical work $w = -\\int_{V_1}^{V_2} P_{\\mathrm{ext}}\\,dV$ as the signed area beneath a $P$-$V$ trajectory."
          }
        ],
        "searchTerms": [
          "Derive mechanical pressure-volume work $w = -\\int_{V_1}^{V_2} P_{\\mathrm{ext}}\\,dV$ and evaluate free expansion, constant-pressure irreversible steps, multi-step expansions, and reversible isothermal ideal-gas work $w_{\\mathrm{rev}} = -nRT\\ln\\!\\left(\\dfrac{V_2}{V_1}\\right)$.",
          "State the First Law of Thermodynamics ($\\Delta U = q + w$) and distinguish path-independent **state functions** ($U, H, P, V, T$) from path-dependent **process quantities** ($q, w$).",
          "Apply $\\Delta U = n C_{V,m}\\Delta T$ and equipartition heat capacities ($C_{V,m} = \\dfrac{3}{2}R$ monatomic, $\\dfrac{5}{2}R$ rigid diatomic) to closed thermodynamic cycles.",
          "Derive and apply the reversible adiabatic ideal-gas relations ($T V^{\\gamma - 1} = \\text{const.}$, $P V^\\gamma = \\text{const.}$, $w_{\\mathrm{ad}} = n C_{V,m}\\Delta T$) and compare adiabatic versus isothermal expansions.",
          "1. Mechanical Pressure-Volume Work and Unit Conversions",
          "2. Reversible Isothermal Expansion and Maximum Work",
          "3. The First Law of Thermodynamics: State vs. Path Functions",
          "4. Constant-Volume Heat Capacity and Reversible Adiabatic Processes",
          "First Law of Thermodynamics",
          "Mechanical P-V Work (General & Isobaric)",
          "Reversible Isothermal Ideal-Gas Work",
          "Internal Energy Change of an Ideal Gas",
          "Poisson Reversible Adiabatic Laws",
          "Adiabatic Work",
          "One-Step, Two-Step, and Reversible Isothermal Expansion Work",
          "First Law Ledger for a Three-Step Closed Thermodynamic Cycle",
          "Reversible Adiabatic vs. Isothermal Expansion of Argon",
          "Exact Differentials",
          "Definite Integrals & Work Areas"
        ]
      },
      {
        "id": "chem-7-3",
        "chapterNumber": 7,
        "sectionCode": "7.3",
        "title": "Enthalpy, Heat Capacities at Constant Pressure, and Calorimetry",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-7-2"
        ],
        "toolConnections": [
          {
            "pageId": "calorimetry",
            "label": "Calorimetry & Enthalpy Workbench",
            "context": "Measure temperature rises in insulated coffee-cup and bomb calorimeters to extract molar $\\Delta_{\\mathrm{r}} H$ and $\\Delta_c U$."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-3",
            "sectionCode": "5.3",
            "label": "Thermodynamic Derivatives",
            "context": "Connecting constant-volume $C_V$ and constant-pressure $C_p$ heat capacities via Legendre transformation $H = U + PV$."
          }
        ],
        "searchTerms": [
          "Define enthalpy $H \\equiv U + PV$ and prove rigorously that constant-pressure heat transfer equals the enthalpy change ($q_P = \\Delta H$) when only $P$-$V$ work occurs.",
          "Convert between internal energy change $\\Delta U$ and enthalpy change $\\Delta H$ via $\\Delta H = \\Delta U + \\Delta n_{\\mathrm{gas}} R T$, and derive Mayer's relation $C_{p,m} - C_{V,m} = R$ for an ideal gas.",
          "Analyze constant-pressure **coffee-cup calorimetry** for aqueous neutralizations, precipitations, and salt dissolutions, accounting for limiting reagents and vessel heat capacity.",
          "Calibrate a constant-volume **bomb calorimeter** using benzoic acid and convert experimental $\\Delta_c U$ values accurately to constant-pressure $\\Delta_c H$.",
          "1. Definition of Enthalpy and Constant-Pressure Heat Flow",
          "2. Exact Relation Between $\\Delta H$ and $\\Delta U$, and Mayer’s Relation",
          "3. Constant-Pressure (Coffee-Cup) Solution Calorimetry",
          "4. Constant-Volume (Bomb) Calorimetry and Calibration",
          "Definition of Enthalpy & Constant-P Heat",
          "Enthalpy-Internal Energy Conversion",
          "Mayer’s Relation",
          "Coffee-Cup Calorimetry (Constant P)",
          "Bomb Calorimetry (Constant V)",
          "Benzoic Acid Bomb Standard",
          "Benzoic Acid Calibration and Bomb Calorimetry of Naphthalene",
          "Coffee-Cup Calorimetry of Acid-Base Neutralization with Limiting Reagent",
          "Endothermic Dissolution Enthalpy of an Ammonium Nitrate Cold Pack",
          "Calorimetry & Enthalpy Workbench",
          "Thermodynamic Derivatives"
        ]
      },
      {
        "id": "chem-7-4",
        "chapterNumber": 7,
        "sectionCode": "7.4",
        "title": "Hess’s Law and Algebraic Manipulation of Thermochemical Equations",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-7-3"
        ],
        "searchTerms": [
          "State **Hess's law of constant heat summation** as a direct consequence of enthalpy being a state function and apply its three algebraic operations (scaling, reversal, summation).",
          "Construct systematic multi-step linear combinations of thermochemical equations to solve for inaccessible reaction enthalpies, verifying cancellation of every intermediate species and physical state.",
          "Determine enthalpies of reactions impossible to measure directly in a calorimeter, including incomplete combustion ($\\ce{CO}$), allotropic transitions ($\\ce{C(gr) -> C(diamond)}$), and salt hydration ($\\ce{CuSO4 -> CuSO4\\cdot 5 H2O}$).",
          "Derive and apply the combustion-based Hess's law formula $\\Delta_{\\mathrm{r}} H^\\circ = \\sum \\nu_R \\Delta_c H^\\circ(\\text{react}) - \\sum \\nu_P \\Delta_c H^\\circ(\\text{prod})$ and contrast its sign convention with enthalpies of formation.",
          "1. Path Independence and the Three Algebraic Rules of Hess’s Law",
          "2. The Anchor-Species Strategy for Multi-Step Cycles",
          "3. Indirect Calorimetry: Allotropes, Combustion Cycles, and Salt Hydration",
          "Hess’s Law of Constant Heat Summation",
          "Combustion-Cycle Reaction Enthalpy",
          "Allotropic Transition Enthalpy",
          "Salt Hydration via Solution Calorimetry",
          "Indirect Determination of the Formation Enthalpy of Methane",
          "Four-Step Hess’s Law Synthesis of Diborane",
          "Enthalpy of Hydration of Anhydrous Copper(II) Sulfate"
        ]
      },
      {
        "id": "chem-7-5",
        "chapterNumber": 7,
        "sectionCode": "7.5",
        "title": "Standard Enthalpies of Formation, Ionic Solutions, and Kirchhoff’s Law",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-7-4"
        ],
        "mathConnections": [
          {
            "sectionId": "4-2",
            "sectionCode": "4.2",
            "label": "Definite Integrals & Kirchhoff Integration",
            "context": "Integrating $\\Delta_{\\mathrm{r}} C_p^\\circ(T)$ between $T_1$ and $T_2$ to shift standard reaction enthalpies across temperature."
          }
        ],
        "searchTerms": [
          "Define IUPAC standard states ($P^\\circ = 1\\;\\mathrm{bar}$, $c^\\circ = 1\\;\\mathrm{mol\\cdot L^{-1}}$) and write exact formation reactions for $1\\;\\mathrm{mol}$ of any compound from elements in their reference states ($\\Delta_f H^\\circ \\equiv 0$).",
          "Compute standard reaction enthalpies $\\Delta_{\\mathrm{r}} H^\\circ = \\sum \\nu_P \\Delta_f H^\\circ(\\text{prod}) - \\sum \\nu_R \\Delta_f H^\\circ(\\text{react})$ and invert the relation to extract unknown $\\Delta_f H^\\circ$ values from calorimetry.",
          "Apply the aqueous ion reference convention ($\\Delta_f H^\\circ(\\ce{H+(aq)}) \\equiv 0$) to evaluate ionic formation enthalpies and net ionic reaction enthalpies.",
          "Derive and apply **Kirchhoff's law** $\\Delta_{\\mathrm{r}} H^\\circ(T_2) = \\Delta_{\\mathrm{r}} H^\\circ(T_1) + \\int_{T_1}^{T_2} \\Delta_{\\mathrm{r}} C_p^\\circ\\,dT$, including latent heat corrections across phase transitions.",
          "1. Standard States and Standard Enthalpies of Formation",
          "2. Computing Standard Reaction Enthalpies via Hess’s Law",
          "3. Standard Enthalpies of Formation of Aqueous Ions",
          "4. Kirchhoff’s Law: Temperature Dependence of Reaction Enthalpy",
          "Standard Reaction Enthalpy from Formation Values",
          "Aqueous Proton Reference Convention",
          "Kirchhoff’s Law (Integral & Constant-$C_p$ Forms)",
          "Reaction Heat Capacity Change",
          "Strong Acid-Strong Base Neutralization Benchmark",
          "Extracting Standard Enthalpy of Formation of Ethanol from Combustion Data",
          "Aqueous Ion Formation Enthalpies and Silver Chloride Precipitation",
          "Kirchhoff’s Law for Haber-Bosch Ammonia Synthesis at 700 K",
          "Definite Integrals & Kirchhoff Integration"
        ]
      },
      {
        "id": "chem-7-6",
        "chapterNumber": 7,
        "sectionCode": "7.6",
        "title": "Bond Enthalpies, Fuel Energy Density, and Adiabatic Flame Temperature",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-7-5"
        ],
        "searchTerms": [
          "Distinguish exact homolytic bond dissociation enthalpies from average bond enthalpies and estimate gas-phase reaction enthalpies via $\\Delta_{\\mathrm{r}} H^\\circ \\approx \\sum D(\\text{bonds broken}) - \\sum D(\\text{bonds formed})$.",
          "Diagnose why bond-enthalpy estimates deviate from exact $\\Delta_f H^\\circ$ calculations for resonance-stabilized molecules (such as benzene) or condensed-phase reactions.",
          "Evaluate and compare fuels by gravimetric specific energy ($\\mathrm{kJ\\cdot g^{-1}}$), volumetric energy density ($\\mathrm{MJ\\cdot L^{-1}}$), and carbon intensity ($\\mathrm{g}\\;\\ce{CO2}\\cdot\\mathrm{MJ}^{-1}$).",
          "Calculate the **adiabatic flame temperature** $T_{\\mathrm{ad}}$ for constant-pressure combustion in pure $\\ce{O2}$ versus stoichiometric air, explaining the thermal ballast effect of atmospheric $\\ce{N2}$.",
          "1. Bond Dissociation Enthalpies and Gas-Phase Reaction Estimates",
          "2. Fuel Energy Density, Carbon Intensity, and Food Calorimetry",
          "3. Adiabatic Flame Temperature",
          "Bond-Enthalpy Reaction Estimate",
          "Gravimetric & Volumetric Fuel Density",
          "Carbon Emission Intensity",
          "Adiabatic Flame Temperature (Constant-P)",
          "Linear-$C_p$ Quadratic Flame Temperature",
          "Bond-Enthalpy Estimate vs. Exact Formation Enthalpy for Ethyne Hydrogenation",
          "Specific Energy and Carbon Intensity of Hydrogen, Methane, and Isooctane",
          "Adiabatic Flame Temperature of Methane in Pure Oxygen vs. Stoichiometric Air"
        ]
      }
    ]
  },
  {
    "number": 8,
    "title": "Electrons in Atoms",
    "subtitle": "Electromagnetic radiation, blackbody quantization, the photoelectric effect, Compton scattering, atomic line spectra, the Bohr-Rydberg hydrogenic model and isotope shifts, de Broglie matter waves, the Heisenberg uncertainty principle, the Schrodinger wave equation, particle-in-a-box and tunneling models, hydrogenic orbitals and radial distribution functions, electron spin, shielding and penetration, and ground-state multielectron configurations.",
    "sections": [
      {
        "id": "chem-8-1",
        "chapterNumber": 8,
        "sectionCode": "8.1",
        "title": "Electromagnetic Radiation, Blackbody Quantization, and the Photoelectric Effect",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-2-2",
          "chem-2-3"
        ],
        "toolConnections": [
          {
            "pageId": "flame-test",
            "label": "Flame Test & Emission Spectroscope",
            "context": "Inspect discrete visible atomic line emissions across wavelengths and frequencies."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "8-4",
            "sectionCode": "8.4",
            "label": "Spectral Decomposition",
            "context": "Frequency-wavelength duality and harmonic wave superposition."
          }
        ],
        "searchTerms": [
          "Relate wavelength $\\lambda$, frequency $\\nu$, wavenumber $\\tilde{\\nu} = \\dfrac{1}{\\lambda}$, and speed of light $c = \\lambda\\nu$ across all regions of the electromagnetic spectrum.",
          "Apply Wien's displacement law ($\\lambda_{\\max} T = b$), the Stefan-Boltzmann law ($I = \\sigma T^4$), and Planck's energy quantization ($E = n h\\nu$) to explain why classical physics failed on blackbody radiation.",
          "Use Einstein's photoelectric equation $K_{\\max} = e V_{\\mathrm{stop}} = h\\nu - \\Phi$ to compute stopping potentials, maximum photoelectron speeds, threshold frequencies $\\nu_0$, and threshold wavelengths $\\lambda_0$.",
          "Calculate single-photon energies, molar photon energies ($E_m = N_A h\\nu$) for photochemical bond cleavage, laser photon fluxes, and Compton wavelength shifts $\\Delta\\lambda = \\lambda_C (1 - \\cos\\theta)$.",
          "1. Wave Properties of Electromagnetic Radiation and the Spectrum",
          "2. Blackbody Radiation and Planck’s Quantum Hypothesis",
          "3. Einstein’s Photons, the Photoelectric Effect, and Photochemical Energies",
          "4. Photon Momentum and Compton Scattering",
          "Wave Speed and Wavenumber",
          "Wien Displacement and Stefan-Boltzmann Laws",
          "Photon and Molar Photon Energy",
          "Einstein Photoelectric Equation",
          "Photon Momentum and Compton Shift",
          "Blackbody Peak Emission and Laser Photon Flux",
          "Photoelectric Effect on Cesium: Stopping Potential, Speed, and Threshold",
          "Photochemical Bond Cleavage of $\\ce{Cl2}$ and Compton Backscattering",
          "Flame Test & Emission Spectroscope",
          "Spectral Decomposition"
        ]
      },
      {
        "id": "chem-8-2",
        "chapterNumber": 8,
        "sectionCode": "8.2",
        "title": "Atomic Line Spectra and the Bohr-Rydberg Model of Hydrogenic Atoms",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-8-1"
        ],
        "toolConnections": [
          {
            "pageId": "rydberg-spectroscopy",
            "label": "Prism Goniometer & Rydberg Lab",
            "context": "Measure hydrogen and deuterium Balmer emission lines and extract the Rydberg constant."
          },
          {
            "pageId": "flame-test",
            "label": "Flame Test & Emission Spectroscope",
            "context": "Compare discrete atomic emission lines across excited elements."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "8-4",
            "sectionCode": "8.4",
            "label": "Spectral Decomposition",
            "context": "Discrete spectral series, Ritz combination sums, and convergence limits."
          }
        ],
        "searchTerms": [
          "Distinguish continuous spectra from discrete atomic emission and absorption line spectra, and identify the Lyman, Balmer, Paschen, Brackett, and Pfund series of hydrogen.",
          "Derive Bohr's quantized radii $r_n = \\dfrac{n^2 a_0}{Z}$, orbital speeds $v_n = \\dfrac{Z\\alpha c}{n}$, and energies $E_n = -\\dfrac{Z^2 R_H}{n^2}$ for one-electron (hydrogenic) species using Coulomb mechanics, quantized angular momentum, and the virial theorem.",
          "Apply the reduced-mass correction $\\mu = \\dfrac{m_e M_{\\mathrm{nuc}}}{m_e + M_{\\mathrm{nuc}}}$ to calculate spectroscopic isotope shifts between hydrogen ($\\ce{^1H}$) and deuterium ($\\ce{^2D}$) as well as exotic atoms like positronium.",
          "Predict series convergence limits, ionization energies from ground or excited states, and total emission line counts $\\binom{n}{2} = \\dfrac{n(n-1)}{2}$, while identifying the exact physical failures of Bohr's model.",
          "1. Atomic Line Spectra and the Empirical Balmer-Rydberg Equation",
          "2. Derivation of Bohr’s Quantized Orbits and Hydrogenic Energy Levels",
          "3. Reduced Mass, Deuterium Isotope Shifts, and Ionization",
          "4. Successes and Fundamental Failures of the Bohr Model",
          "Hydrogenic Bohr Radii and Speeds",
          "Hydrogenic Energy Levels and Virial Theorem",
          "Generalized Rydberg Wavenumber Equation",
          "Two-Body Reduced Mass",
          "Cascade Emission Line Count",
          "Hydrogen vs. Deuterium Balmer-$\\alpha$ Isotope Shift and Series Limits",
          "Bohr Mechanics and Ultraviolet Emission of Hydrogenic $\\ce{Li^{2+}}$",
          "Photoionization from Excited Hydrogen and Cascade Line Counting",
          "Prism Goniometer & Rydberg Lab",
          "Flame Test & Emission Spectroscope",
          "Spectral Decomposition"
        ]
      },
      {
        "id": "chem-8-3",
        "chapterNumber": 8,
        "sectionCode": "8.3",
        "title": "Wave-Particle Duality, de Broglie Matter Waves, and the Heisenberg Uncertainty Principle",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-8-2"
        ],
        "mathConnections": [
          {
            "sectionId": "8-4",
            "sectionCode": "8.4",
            "label": "Spectral Decomposition",
            "context": "Fourier transform reciprocity between spatial localization and wavevector bandwidth."
          }
        ],
        "searchTerms": [
          "Compute **de Broglie wavelengths** $\\lambda = \\dfrac{h}{p}$ for electrons accelerated across voltages ($p = \\sqrt{2 m_e e \\Delta V}$), thermal neutrons, and macroscopic objects, and explain Bragg crystal diffraction ($n\\lambda = 2 d \\sin\\theta$).",
          "Derive Bohr's angular momentum quantization ($L = n\\hbar$) directly from de Broglie's circular standing-wave closure condition $2\\pi r = n\\lambda$.",
          "Apply Heisenberg's **position-momentum uncertainty principle** ($\\Delta x\\,\\Delta p_x \\ge \\dfrac{\\hbar}{2}$) to prove that confined particles possess nonzero kinetic energy and that electrons cannot reside permanently inside atomic nuclei.",
          "Apply the **energy-time uncertainty relation** ($\\Delta E\\,\\Delta t \\ge \\dfrac{\\hbar}{2}$) to estimate natural spectral linewidths ($\\Delta\\nu \\ge \\dfrac{1}{4\\pi\\tau}$) of excited atomic states and ultrashort laser pulses.",
          "1. de Broglie Matter Waves and Electron Diffraction",
          "2. Circular Standing Waves and Quantization of Angular Momentum",
          "3. The Heisenberg Uncertainty Principle and Confinement Energy",
          "4. Energy-Time Uncertainty and Natural Spectral Line Broadening",
          "de Broglie Matter-Wave Relation",
          "Thermal de Broglie Wavelength",
          "Bragg Diffraction and Circular Standing-Wave Closure",
          "Heisenberg Uncertainty Relations",
          "de Broglie Wavelengths Across Scales and Bragg Electron Diffraction",
          "Heisenberg Confinement Energy: Atom vs. Atomic Nucleus",
          "Natural Linewidth of Sodium $3p$ Emission vs. a Femtosecond Laser Pulse",
          "Spectral Decomposition"
        ]
      },
      {
        "id": "chem-8-4",
        "chapterNumber": 8,
        "sectionCode": "8.4",
        "title": "Wave Mechanics, the Schrödinger Equation, and Particle-in-a-Box Models",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-8-3"
        ],
        "toolConnections": [
          {
            "pageId": "particle-box",
            "label": "Particle in a Box & Polyene FEMO",
            "context": "Inspect quantized eigenstates, probability densities, zero-point energy, tunneling, and conjugated dye gaps."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "9-2",
            "sectionCode": "9.2",
            "label": "Second-Order Boundary ODEs",
            "context": "Solving the 1D time-independent Schrodinger boundary-value problem."
          },
          {
            "sectionId": "14-1",
            "sectionCode": "14.1",
            "label": "Standing Wave Eigenmodes",
            "context": "Nodal counting, orthogonality, and degeneracies in 1D, 2D, and 3D boxes."
          }
        ],
        "searchTerms": [
          "State the **Born probability interpretation** of $\\psi(x)$ ($|\\psi(x)|^2 dx$), enforce normalization ($\\int |\\psi|^2 dx = 1$) and orthogonality, and evaluate expectation values $\\langle A \\rangle = \\int \\psi^* \\hat{A} \\psi\\,dx$.",
          "Solve the 1D **time-independent Schrödinger equation** for an infinite square well of length $L$, deriving $\\psi_n(x) = \\sqrt{\\dfrac{2}{L}}\\sin\\!\\left(\\dfrac{n\\pi x}{L}\\right)$, $E_n = \\dfrac{n^2 h^2}{8 m L^2}$, zero-point energy, subinterval probabilities, and nodal counts.",
          "Apply the **Free-Electron Molecular Orbital (FEMO)** particle-in-a-box model to predict $\\mathrm{HOMO \\to LUMO}$ electronic absorption wavelengths in conjugated polyenes and symmetric cyanine dyes.",
          "Extend confinement to 2D/3D boxes (distinguishing symmetry vs. accidental **degeneracy**) and quantify exponential **quantum tunneling** ($T \\approx e^{-2\\kappa a}$) in scanning tunneling microscopy and proton transfer.",
          "1. The Schrödinger Equation, Operators, and Born’s Probability Rule",
          "2. Exact Solution of the 1D Infinite Square Well (Particle in a Box)",
          "3. Free-Electron Molecular Orbital (FEMO) Model for Conjugated Dyes",
          "4. Multidimensional Boxes, Degeneracy, and Quantum Tunneling",
          "1D Time-Independent Schrödinger Equation",
          "1D Infinite Box Wavefunctions and Energies",
          "1D Box Subinterval Probability",
          "Conjugated Polyene / Cyanine FEMO Optical Gap",
          "3D Rectangular Box Energies",
          "Wide-Barrier Quantum Tunneling Probability",
          "Subinterval Probabilities in the 1D Box for $n = 1$ and $n = 2$",
          "FEMO Optical Gap Across a Homologous Series of Symmetric Cyanine Dyes",
          "Exponential Height Sensitivity of a Scanning Tunneling Microscope (STM)",
          "Particle in a Box & Polyene FEMO",
          "Second-Order Boundary ODEs",
          "Standing Wave Eigenmodes"
        ]
      },
      {
        "id": "chem-8-5",
        "chapterNumber": 8,
        "sectionCode": "8.5",
        "title": "Quantum Numbers, Hydrogenic Orbitals, Radial Distribution Functions, and Nodal Geometry",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-8-4"
        ],
        "toolConnections": [
          {
            "pageId": "atomic-orbitals",
            "label": "Hydrogenic Atomic Orbitals 3D",
            "context": "Visualize 3D orbital isosurfaces, phase signs, angular planes, and radial nodal shells."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "13-3",
            "sectionCode": "13.3",
            "label": "Spherical Harmonics",
            "context": "Angular eigenfunctions, Legendre lobes, and angular nodal surfaces."
          },
          {
            "sectionId": "13-4",
            "sectionCode": "13.4",
            "label": "Associated Laguerre States",
            "context": "Exact radial wavefunctions and polynomial roots locating radial nodes."
          }
        ],
        "searchTerms": [
          "Explain how separating the 3D hydrogenic Schrödinger equation in spherical coordinates $(r, \\theta, \\phi)$ yields quantized spatial numbers $(n, l, m_l)$, angular momentum magnitudes $|\\mathbf{L}| = \\sqrt{l(l+1)}\\,\\hbar$, and $z$-projections $L_z = m_l \\hbar$.",
          "Apply exact quantum number rules ($n \\ge 1$, $0 \\le l \\le n - 1$, $-l \\le m_l \\le +l$) to classify $s, p, d, f$ subshells and count spatial orbitals per subshell ($2l + 1$) and per shell ($n^2$).",
          "Distinguish 3D electron density $|\\psi(r,\\theta,\\phi)|^2$ from the spherical-shell **radial distribution function** $P_{nl}(r) = r^2 |R_{nl}(r)|^2$, and locate exact radial nodes ($n - l - 1$), angular nodes ($l$), most probable radii $r_{\\mathrm{mp}}$, and expectation radii $\\langle r \\rangle_{nl}$.",
          "Sketch and recognize the shapes, algebraic symmetries, phase signs, and nodal planes or cones of $s$, $p_x$, $p_y$, $p_z$, and the five real $d$ orbitals ($d_{xy}, d_{xz}, d_{yz}, d_{x^2-y^2}, d_{z^2}$).",
          "1. Separation of Variables and the Three Spatial Quantum Numbers",
          "2. Explicit Hydrogenic Radial Wavefunctions and Radial Distribution $P_{nl}(r)$",
          "3. Nodal Counting and Real Angular Shapes ($s, p, d, f$ Orbitals)",
          "Spatial Quantum Number Constraints",
          "Orbital Angular Momentum Quantization",
          "Orbital Nodal Topology",
          "Radial Distribution Function",
          "Hydrogenic Expectation Radius",
          "Radial Nodes of $2s$ and $3s$ and Dual Peaks of $P_{2s}(r)$",
          "Exact Cumulative Probability Within Spheres for a Hydrogen $1s$ Electron",
          "Comparing Size, Nodes, and Angular Momentum Across $3s$, $3p$, and $3d$",
          "Hydrogenic Atomic Orbitals 3D",
          "Spherical Harmonics",
          "Associated Laguerre States"
        ]
      },
      {
        "id": "chem-8-6",
        "chapterNumber": 8,
        "sectionCode": "8.6",
        "title": "Electron Spin, Multielectron Shielding and Penetration, and Ground-State Electron Configurations",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-8-5"
        ],
        "toolConnections": [
          {
            "pageId": "periodic-table",
            "label": "Periodic Table of the Elements",
            "context": "Inspect ground-state electron configurations, orbital blocks, and unpaired spins across 118 elements."
          },
          {
            "pageId": "atomic-orbitals",
            "label": "Hydrogenic Atomic Orbitals 3D",
            "context": "Compare inner radial penetration lobes of s, p, and d orbitals."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "13-4",
            "sectionCode": "13.4",
            "label": "Associated Laguerre States",
            "context": "How inner radial lobes lift hydrogenic l-degeneracy via core penetration."
          }
        ],
        "searchTerms": [
          "Explain the **Stern-Gerlach experiment**, intrinsic electron spin ($s = \\dfrac{1}{2}$, $|\\mathbf{S}| = \\dfrac{\\sqrt{3}}{2}\\hbar$, $m_s = \\pm\\dfrac{1}{2}$), and compute spin-only magnetic moments $\\mu_{\\mathrm{so}} = \\sqrt{n(n+2)}\\,\\mu_B$ to classify diamagnetic vs. paramagnetic species.",
          "Apply the **Pauli exclusion principle** and explain how inner-core **shielding** ($Z_{\\mathrm{eff}} = Z - \\sigma$) and **orbital penetration** ($ns > np > nd > nf$) lift hydrogenic $l$-degeneracy in multielectron atoms ($E_{ns} < E_{np} < E_{nd} < E_{nf}$).",
          "Construct complete and condensed noble-gas **ground-state electron configurations** and orbital box diagrams using the Aufbau/Madelung $(n + l)$ rule and **Hund's rule of maximum multiplicity**, including classic $d$-block anomalies ($\\ce{Cr}, \\ce{Cu}, \\ce{Mo}, \\ce{Ag}, \\ce{Pd}$) and cation ionization ($ns$ removed before $(n-1)d$).",
          "Apply electric-dipole **selection rules** ($\\Delta l = \\pm 1$, $\\Delta m_l = 0, \\pm 1$, $\\Delta s = 0$) to identify optically allowed vs. forbidden atomic transitions.",
          "1. The Stern-Gerlach Experiment, Intrinsic Electron Spin, and Magnetism",
          "2. Pauli Exclusion, Core Shielding, and Orbital Penetration",
          "3. Aufbau Principle, Hund’s Rule, Exceptions, and Ion Configurations",
          "4. Electric-Dipole Selection Rules in Atomic Spectroscopy",
          "Intrinsic Electron Spin Quantization",
          "Spin-Only Magnetic Moment",
          "Effective Nuclear Charge and Multielectron Penetration",
          "Madelung Subshell Filling Rule",
          "Electric-Dipole Selection Rules",
          "Configurations, Unpaired Spins, and Spin-Only Magnetic Moments",
          "Extracting Effective Nuclear Charge $Z_{\\mathrm{eff}}$ from Alkali Ionization Energies",
          "Exchange Stabilization in $d^5$ vs. $d^4$ and Electric-Dipole Selection Rules",
          "Periodic Table of the Elements",
          "Hydrogenic Atomic Orbitals 3D",
          "Associated Laguerre States"
        ]
      }
    ]
  },
  {
    "number": 9,
    "title": "The Periodic Table and Some Atomic Properties",
    "subtitle": "Mendeleev, Meyer, and Moseley's periodic law, orbital block architecture and ion configurations, Slater shielding rules and effective nuclear charge, covalent/metallic/van der Waals and ionic radii, isoelectronic series, scandide and lanthanide contractions, ionization energies and photoelectron spectra, electron affinity, Mulliken and Allred-Rochow electronegativity, polarizability, oxide acid-base trends, diagonal relationships, and relativistic inert-pair effects.",
    "sections": [
      {
        "id": "chem-9-1",
        "chapterNumber": 9,
        "sectionCode": "9.1",
        "title": "Classifying the Elements: The Periodic Law, Atomic Blocks, and Valence Architecture",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-8-5",
          "chem-8-6"
        ],
        "toolConnections": [
          {
            "pageId": "periodic-table",
            "label": "Periodic Table of the Elements",
            "context": "Inspect ground-state configurations, blocks, molar volumes, and shell filling across all 118 elements."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "13-4",
            "sectionCode": "13.4",
            "label": "Associated Laguerre States",
            "context": "Subshell filling, radial screening, and periodic shell closure."
          }
        ],
        "searchTerms": [
          "Connect Dmitri Mendeleev's periodic predictions and Lothar Meyer's atomic-volume curve ($V_m = \\dfrac{M}{\\rho}$) to Henry Moseley's X-ray proof of atomic number ordering ($\\tilde{\\nu}_{K_\\alpha} \\approx \\dfrac{3}{4} R_\\infty (Z - 1)^2$).",
          "Map the four orbital blocks ($s$, $p$, $d$, $f$) of the periodic table directly to valence subshell occupancy and distinguish **noble-gas**, **pseudo-noble-gas** ($(n-1)d^{10}$), and **$(18+2)$** ion configurations.",
          "Construct ground-state electron configurations and spin-only magnetic moments ($\\mu_{\\mathrm{so}} = \\sqrt{n_{\\mathrm{unp}}(n_{\\mathrm{unp}}+2)}\\,\\mu_B$) for main-group, $d$-block, and $f$-block neutral atoms and ions.",
          "Explain why $d$-block cations always ionize outermost $ns$ electrons before $(n-1)d$ electrons and why lanthanides primarily adopt the $+3$ oxidation state.",
          "1. From Mendeleev and Meyer to Moseley’s X-Ray Periodic Law",
          "2. Orbital Blocks, Shell Capacities, and Valence Electron Architecture",
          "3. Ion Electronic Configurations: Noble-Gas, Pseudo-Noble-Gas, and $(18+2)$ Cores",
          "Moseley’s $K_\\alpha$ X-Ray Law",
          "Molar Atomic Volume (Meyer Curve)",
          "Spin-Only Magnetic Moment",
          "Moseley’s $K_\\alpha$ X-Ray Law: Predicting $\\ce{Cu}$ and Identifying an Unknown Metal",
          "Configurations, Core Types, and Magnetism of $\\ce{Cr}$, $\\ce{Fe^{3+}}$, $\\ce{Pd}$, $\\ce{Pb^{2+}}$, and $\\ce{Gd^{3+}}$",
          "Lothar Meyer’s Molar Volume Curve Across Period 3 and Heavy Metals",
          "Periodic Table of the Elements",
          "Associated Laguerre States"
        ]
      },
      {
        "id": "chem-9-2",
        "chapterNumber": 9,
        "sectionCode": "9.2",
        "title": "Effective Nuclear Charge, Slater’s Screening Rules, and Radial Penetration",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-9-1"
        ],
        "toolConnections": [
          {
            "pageId": "slater-shielding",
            "label": "Slater’s Rules & $Z_{\\mathrm{eff}}$ Explorer",
            "context": "Compute shielding constants, effective nuclear charge, and orbital screening profiles across the periodic table."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "1-2",
            "sectionCode": "1.2",
            "label": "Asymptotic Screening",
            "context": "Exponential decay of Slater-type radial orbital envelopes."
          }
        ],
        "searchTerms": [
          "Define **effective nuclear charge** $Z_{\\mathrm{eff}} = Z - \\sigma$ and explain quantitatively why $Z_{\\mathrm{eff}}$ climbs rapidly across a period ($\\Delta Z_{\\mathrm{eff}} \\approx +0.65$ per step) while changing gradually down a group.",
          "Apply **Slater's empirical shielding rules** cleanly to any $(1s)$, $(ns, np)$, $(nd)$, or $(nf)$ target electron, computing $\\sigma$, $Z_{\\mathrm{eff}}$, Slater orbital energies $E \\approx -\\dfrac{Z_{\\mathrm{eff}}^2 R_H}{(n^*)^2}$, and approximate radii $r \\approx \\dfrac{(n^*)^2 a_0}{Z_{\\mathrm{eff}}}$.",
          "Explain why Slater's rules separate $(ns, np)$ from $(nd)$ and $(nf)$ brackets and why Clementi-Raimondi self-consistent field (SCF) calculations further differentiate $Z_{\\mathrm{eff}}(ns) > Z_{\\mathrm{eff}}(np)$ via core penetration.",
          "Quantify the screening deficit of $3d^{10}$ and $4f^{14}$ subshells to explain the **$d$-block (scandide) contraction** ($\\ce{Al \\to Ga}$) and **lanthanide ($4f$) contraction**.",
          "1. Effective Nuclear Charge $Z_{\\mathrm{eff}}$ and Radial Penetration",
          "2. Slater’s Empirical Shielding Rules and Orbital Scaling",
          "3. Slater vs. Clementi-Raimondi SCF Values and the $d$-/$f$-Block Screening Deficit",
          "Effective Nuclear Charge",
          "Slater Shielding Weights for $(ns, np)$",
          "Slater Shielding Weights for $(nd)$ and $(nf)$",
          "Slater Orbital Energy and Radius Estimates",
          "Slater Screening $Z_{\\mathrm{eff}}$ for Oxygen $2p$, Zinc $4s$ vs. $3d$, and the $\\ce{Al}$/$\\ce{Ga}$ Jump",
          "Why Iron Ionizes $4s$ Before $3d$: Slater Energies of $\\ce{Fe}$",
          "Period 2 Linear Contraction via Slater Radius Scaling",
          "Slater’s Rules & $Z_{\\mathrm{eff}}$ Explorer",
          "Asymptotic Screening"
        ]
      },
      {
        "id": "chem-9-3",
        "chapterNumber": 9,
        "sectionCode": "9.3",
        "title": "Atomic Radii, Ionic Radii, Isoelectronic Series, and Contraction Effects",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-9-2"
        ],
        "toolConnections": [
          {
            "pageId": "periodic-table",
            "label": "Periodic Table of the Elements",
            "context": "Compare covalent, metallic, and van der Waals radii across periods and groups."
          },
          {
            "pageId": "slater-shielding",
            "label": "Slater’s Rules & $Z_{\\mathrm{eff}}$ Explorer",
            "context": "Link atomic size contractions directly to rising effective nuclear charge."
          }
        ],
        "searchTerms": [
          "Distinguish **covalent radius**, **metallic radius**, and **van der Waals radius** ($r_{\\mathrm{cov}} < r_{\\mathrm{met}} < r_{\\mathrm{vdW}}$) and predict heteronuclear bond lengths using covalent additivity and the Schomaker-Stevenson polarity correction.",
          "Explain periodic trends in atomic radius across main-group periods, down groups, and across transition series, including the quantitative impact of the **scandide ($3d$)** and **lanthanide ($4f$)** contractions on atomic radii and metallic densities.",
          "Explain why cations shrink ($r_{\\mathrm{cat}} < r_{\\mathrm{atom}}$) and anions expand ($r_{\\mathrm{an}} > r_{\\mathrm{atom}}$) relative to neutral parents, and how **coordination number** affects crystal ionic radii.",
          "Rank any **isoelectronic series** of atoms and ions monotonically by nuclear charge $Z$.",
          "1. Operational Definitions: Covalent, Metallic, and van der Waals Radii",
          "2. Periodic Trends and the Scandide ($3d$) and Lanthanide ($4f$) Contractions",
          "3. Ionic Radii, Coordination Number, and Isoelectronic Series",
          "Covalent Radius and Schomaker-Stevenson Correction",
          "Radii Hierarchy for a Neutral Element",
          "Isoelectronic Radius Trend",
          "Isostructural Metallic Density Scaling",
          "Predicting Covalent Bond Lengths with the Schomaker-Stevenson Polarity Correction",
          "Predicting the Density of Hafnium from Zirconium via the Lanthanide Contraction",
          "Ordering Mixed Isoelectronic and Non-Isoelectronic Species",
          "Periodic Table of the Elements",
          "Slater’s Rules & $Z_{\\mathrm{eff}}$ Explorer"
        ]
      },
      {
        "id": "chem-9-4",
        "chapterNumber": 9,
        "sectionCode": "9.4",
        "title": "Ionization Energies, Subshell Anomalies, and Successive Core-Shell Jumps",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-9-3"
        ],
        "searchTerms": [
          "Define first and successive gas-phase **ionization energies** ($I_1, I_2, \\dots > 0$) and relate orbital binding energies measured by **photoelectron spectroscopy (PES)** directly to Koopmans' theorem ($I_k \\approx -\\varepsilon_k$).",
          "Explain both the global periodic rise of $I_1$ (tracking $\\dfrac{Z_{\\mathrm{eff}}^2}{(n^*)^2}$) and the exact quantum mechanisms behind the recurring **Group $2 \\to 13$** ($\\ce{Be > B}$, $\\ce{Mg > Al}$) and **Group $15 \\to 16$** ($\\ce{N > O}$, $\\ce{P > S}$) dips.",
          "Explain heavy-element $I_1$ inversions ($\\ce{Ga > Al}$, $\\ce{Tl > In}$, $\\ce{Au > Ag}$) using the $d$-block contraction, lanthanide contraction, and relativistic $6s$ stabilization.",
          "Diagnose valence electron counts and identify unknown elements from order-of-magnitude core-shell discontinuities in **successive ionization energies** ($I_1 < I_2 < \\dots < I_v \\ll I_{v+1}$).",
          "1. Gas-Phase Ionization Energies and Photoelectron Spectroscopy (PES)",
          "2. Periodic Trends and Subshell Anomalies in First Ionization Energy",
          "3. Successive Ionization Energies and Core-Shell Discontinuities",
          "Gas-Phase Ionization Steps",
          "Photoelectron Spectroscopy and Koopmans’ Theorem",
          "Ionization Energy Scaling and Unit Conversion",
          "Identifying an Unknown Main-Group Element from Successive Ionization Energies",
          "Photoelectron Spectroscopy (PES) of Atomic Oxygen: Valence and Core Peaks",
          "Predicting Second Ionization Energy ($I_2$) Ordering Across Period 2"
        ]
      },
      {
        "id": "chem-9-5",
        "chapterNumber": 9,
        "sectionCode": "9.5",
        "title": "Electron Affinity, Electronegativity Scales, and Atomic Polarizability",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-9-4"
        ],
        "searchTerms": [
          "Define **electron affinity** ($A = -\\Delta_{\\mathrm{ea}} H^\\circ$ for $\\ce{X(g) + e^- -> X^-(g)}$) unambiguously across both thermodynamic and spectroscopic sign conventions, and explain why Group 2, Group 18, and nitrogen resist electron capture while halogens release the most energy.",
          "Explain why Period 3 nonmetals ($\\ce{Cl}, \\ce{S}, \\ce{P}, \\ce{Si}$) exhibit more exothermic electron affinities than their Period 2 congeners ($\\ce{F}, \\ce{O}, \\ce{N}, \\ce{C}$), and why every **second electron affinity** ($\\ce{O^-(g) + e^- -> O^{2-}(g)}$) is strongly endothermic in the gas phase.",
          "Calculate **Mulliken absolute electronegativity** ($\\chi_M = \\dfrac{I_1 + A}{2}$), **Parr-Pearson chemical hardness** ($\\eta = \\dfrac{I_1 - A}{2}$), and **Allred-Rochow electrostatic electronegativity** ($\\chi_{\\mathrm{AR}} = \\dfrac{0.359\\,Z_{\\mathrm{eff}}}{r_{\\mathrm{cov}}^2} + 0.744$).",
          "Relate **electric dipole polarizability** ($\\alpha \\propto r^3$) to atomic volume, periodic position, and soft vs. hard ion behavior.",
          "1. Electron Affinity, Sign Conventions, and Period 2 vs. Period 3 Crowding",
          "2. Quantitative Electronegativity Scales and Chemical Hardness",
          "3. Atomic Electric Dipole Polarizability",
          "Electron Affinity vs. Electron-Gain Enthalpy",
          "Mulliken Electronegativity and Chemical Hardness",
          "Allred-Rochow Electrostatic Electronegativity",
          "Electric Dipole Polarizability",
          "Mulliken Electronegativity and Chemical Hardness of $\\ce{F}$, $\\ce{Cl}$, and $\\ce{Na}$",
          "Allred-Rochow Electronegativity: Reproducing the $\\ce{Ga} > \\ce{Al}$ Inversion",
          "Gas-Phase Thermochemistry of $\\ce{O^{2-}(g)}$ and $\\ce{Na^+(g) + Cl^-(g)}$ Formation"
        ]
      },
      {
        "id": "chem-9-6",
        "chapterNumber": 9,
        "sectionCode": "9.6",
        "title": "Periodic Chemical Trends: Metallic Character, Acid-Base Oxides, Diagonal Relationships, and Relativistic Effects",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-9-5"
        ],
        "toolConnections": [
          {
            "pageId": "periodic-table",
            "label": "Periodic Table of the Elements",
            "context": "Trace the metal-metalloid-nonmetal boundary, diagonal pairs, and Period 6 heavy-element anomalies."
          },
          {
            "pageId": "slater-shielding",
            "label": "Slater’s Rules & $Z_{\\mathrm{eff}}$ Explorer",
            "context": "Link low ionization energy and screening trends directly to metallic and oxide reactivity."
          }
        ],
        "searchTerms": [
          "Relate **metallic vs. nonmetallic character** quantitatively to atomic radius, $I_1$, and $\\chi$, predicting periodic trends in alkali-metal reducing strength and halogen oxidizing strength.",
          "Predict whether an elemental oxide or hydroxide is **basic**, **amphoteric**, or **acidic** across a period and across oxidation states of a single element using the **ionic potential** $\\phi = \\dfrac{z}{r}$.",
          "Explain **diagonal relationships** ($\\ce{Li \\sim Mg}$, $\\ce{Be \\sim Al}$, $\\ce{B \\sim Si}$) via matching ionic potentials and electronegativities, alongside **Period 2 uniqueness** ($p\\pi$-$p\\pi$ multiple bonding and the $4$-orbital octet ceiling).",
          "Quantify **relativistic $1s$/$6s$ orbital contraction** ($\\gamma = \\dfrac{1}{\\sqrt{1 - (Z\\alpha)^2}}$) to explain the **inert-pair effect** ($\\ce{Tl^+}, \\ce{Pb^{2+}}, \\ce{Bi^{3+}}$), the golden color of $\\ce{Au}$, and the liquid state of $\\ce{Hg}$ at room temperature.",
          "1. Metallic Character, Reducing/Oxidizing Strength, and Oxide Acid-Base Trends",
          "2. Diagonal Relationships and Period 2 Uniqueness",
          "3. Relativistic Orbital Contraction and the Period 6 Inert-Pair Effect",
          "Cation Ionic Potential (Oxide Acid-Base Predictor)",
          "Relativistic Lorentz Contraction Factor",
          "Diagonal Relationship Principle",
          "Using Ionic Potential $\\phi = \\dfrac{z}{r}$ to Predict Oxide Acidity and Diagonal Match",
          "Quantifying Relativistic $1s$ Contraction in Silver ($Z = 47$) vs. Gold ($Z = 79$) and Lead ($Z = 82$)",
          "Balanced Acid-Base Reactions Across Period 3 Oxides",
          "Periodic Table of the Elements",
          "Slater’s Rules & $Z_{\\mathrm{eff}}$ Explorer"
        ]
      }
    ]
  },
  {
    "number": 10,
    "title": "Chemical Bonding I: Basic Concepts",
    "subtitle": "Lewis valence theory, ionic bonding, Born-Lande and Kapustinskii lattice energies, Born-Haber cycles and Fajans polarization rules, covalent bond polarity, Pauling electronegativity and dipole moments, systematic Lewis structures, formal charge and resonance delocalization, octet exceptions and 3c-4e hypercoordination, VSEPR 3D geometry and Bent’s rule, and Morse potential curves with bond-enthalpy thermochemistry.",
    "sections": [
      {
        "id": "chem-10-1",
        "chapterNumber": 10,
        "sectionCode": "10.1",
        "title": "Lewis Theory, Ionic Bonding, Lattice Energy, and the Born-Haber Cycle",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-7-4",
          "chem-7-5",
          "chem-9-4",
          "chem-9-5"
        ],
        "searchTerms": [
          "Represent main-group valence electrons with Lewis symbols and explain why isolated gas-phase electron transfer ($\\ce{Na(g) + Cl(g) -> Na^+(g) + Cl^-(g)}$) is endothermic, whereas 3D crystal **lattice energy** $U_L$ makes ionic solids strongly exothermic.",
          "Compute theoretical ionic lattice energies with the **Born-Landé** equation $U_L = -\\dfrac{N_A M |z_+ z_-| e^2}{4\\pi\\varepsilon_0 r_0}\\left(1 - \\dfrac{1}{n}\\right)$ and the **Kapustinskii** equation, relating $|U_L|$ directly to melting points and hardness.",
          "Construct complete **Born-Haber thermochemical cycles** via Hess's law for $\\ce{MX}$, $\\ce{MX2}$, and $\\ce{M2O}$ solids to extract experimental lattice energies or endothermic second electron affinities.",
          "Apply **Fajans' polarization rules** to explain why experimental Born-Haber lattice energies exceed purely ionic predictions in covalent-leaning salts such as $\\ce{AgI}$ and $\\ce{LiI}$.",
          "1. Lewis Symbols, Octet Transfer, and Ion-Pair vs. Crystal Thermodynamics",
          "2. Born-Landé and Kapustinskii Electrostatic Lattice Energy Models",
          "3. The Born-Haber Cycle and Fajans’ Polarization Rules",
          "Born-Haber Energy Conservation",
          "Born-Landé Lattice Energy Equation",
          "Kapustinskii Lattice Energy Equation",
          "Born-Haber Cycles for $\\ce{NaCl(s)}$ and $\\ce{MgCl2(s)}$",
          "Born-Landé Calculation for Rock-Salt $\\ce{NaCl}$ vs. $\\ce{MgO}$",
          "Diagnosing Covalent Stabilization in $\\ce{AgI}$ via Kapustinskii and Fajans’ Rules"
        ]
      },
      {
        "id": "chem-10-2",
        "chapterNumber": 10,
        "sectionCode": "10.2",
        "title": "Covalent Bonding, Electronegativity, Bond Polarity, and Partial Ionic Character",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-10-1"
        ],
        "searchTerms": [
          "Describe covalent bonding as shared electron pairs (single, double, triple, and **coordinate covalent** bonds) and relate **bond order** qualitatively to bond length and strength.",
          "Calculate **Pauling electronegativity** differences $|\\chi_A - \\chi_B| = 0.102\\sqrt{\\Delta}$ directly from thermochemical bond dissociation energies.",
          "Quantify diatomic **bond polarity** from experimental electric dipole moments $\\mu = q d$, partial charges $\\delta = \\dfrac{\\mu}{e d}$, and **percent ionic character** $\\%\\,\\mathrm{IC} = 100 \\times \\dfrac{\\mu_{\\mathrm{obs}}}{\\mu_{\\mathrm{ionic}}}$.",
          "Classify bonding across the continuous covalent-polar-ionic-metallic spectrum using Pauling's $\\%\\,\\mathrm{IC}$ curve and the **van Arkel-Ketelaar bond triangle**.",
          "1. Shared-Pair Covalent Bonds, Bond Order, and Coordinate Covalent Bonds",
          "2. Pauling Electronegativity and the Bond-Polarity Continuum",
          "3. Electric Dipole Moments, Percent Ionic Character, and Bond Triangles",
          "Pauling Electronegativity Difference",
          "Electric Dipole Moment and Partial Charge",
          "Experimental and Pauling Percent Ionic Character",
          "Calculating Pauling Electronegativity of Chlorine from Bond Energies",
          "Partial Charges and Percent Ionic Character Across the Hydrogen Halides",
          "Why Even Gas-Phase $\\ce{KCl(g)}$ Is Not $100\\%$ Ionic"
        ]
      },
      {
        "id": "chem-10-3",
        "chapterNumber": 10,
        "sectionCode": "10.3",
        "title": "Systematic Lewis Structures, Formal Charge Optimization, and Resonance Delocalization",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-10-2"
        ],
        "searchTerms": [
          "Apply a fail-safe electron-accounting algorithm to construct valid Lewis structures for neutral molecules, polyatomic ions, oxoacids, and organic skeletons.",
          "Calculate **formal charge** $\\mathrm{FC} = V - N_{\\mathrm{lp}} - \\dfrac{1}{2}N_{\\mathrm{b}}$ on every atom, contrast formal charge against **oxidation state**, and select preferred skeletal connectivity and Lewis structures.",
          "Identify **resonance** situations, weight non-equivalent resonance contributors systematically, and explain why the true electronic state is a single lower-energy **resonance hybrid** rather than rapidly interconverting structures.",
          "Compute fractional **average bond orders** and fractional **formal charges** for equivalent resonance hybrids ($\\ce{CO3^{2-}}$, $\\ce{NO3^-}$, $\\ce{O3}$, $\\ce{C6H6}$) and quantify **resonance stabilization energy**.",
          "1. Systematic Algorithm for Constructing Valid Lewis Structures",
          "2. Formal Charge vs. Oxidation State and Skeletal Isomer Selection",
          "3. Resonance Hybrids, Fractional Bond Orders, and Delocalization Energy",
          "Formal Charge and Sum Rule",
          "Average Resonance Bond Order",
          "Resonance Stabilization Energy",
          "Dominant Resonance Contributors of Thiocyanate ($\\ce{SCN^-}$) and Nitrous Oxide ($\\ce{N2O}$)",
          "Equivalent Resonance Hybrid of Nitrate ($\\ce{NO3^-}$)",
          "Contrasting Formal Charge vs. Oxidation State in $\\ce{CO2}$, $\\ce{NH4^+}$, and $\\ce{ClO4^-}$"
        ]
      },
      {
        "id": "chem-10-4",
        "chapterNumber": 10,
        "sectionCode": "10.4",
        "title": "Exceptions to the Octet Rule: Electron-Deficient, Odd-Electron, and Hypercoordinate Species",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-10-3"
        ],
        "searchTerms": [
          "Recognize **electron-deficient** molecules ($\\ce{BeCl2}$, $\\ce{BF3}$, $\\ce{AlCl3}$) and explain how they relieve electron deficiency via Lewis acid-base adduct formation, dimerization, or partial $\\pi$ back-donation.",
          "Construct Lewis structures for **odd-electron free radicals** ($\\ce{NO}$, $\\ce{NO2}$, $\\ce{ClO2}$, $\\ce{OH}$), identify where the unpaired electron resides via formal charge, and explain radical paramagnetism and dimerization ($2\\ce{NO2 <=> N2O4}$).",
          "Draw and interpret **hypercoordinate (expanded-valence)** Period 3+ molecules and oxoanions ($\\ce{PCl5}$, $\\ce{SF6}$, $\\ce{XeF4}$, $\\ce{I3^-}$, $\\ce{SO4^{2-}}$, $\\ce{PO4^{3-}}$).",
          "Explain the modern quantum resolution of hypercoordination: why $3d$ orbital participation is minimal and how **three-center four-electron ($3\\mathrm{c}\\text{-}4\\mathrm{e}$)** ionic resonance satisfies the octet rule while explaining why $\\ce{SF6}$ exists whereas $\\ce{SH6}$ and $\\ce{NF5}$ do not.",
          "1. Electron-Deficient Molecules, Adducts, and Partial $\\pi$ Back-Donation",
          "2. Odd-Electron Free Radicals, Paramagnetism, and Dimerization",
          "3. Hypercoordinate Species: Expanded Octets vs. $3\\mathrm{c}\\text{-}4\\mathrm{e}$ Ionic Resonance",
          "Three-Center Four-Electron ($3\\mathrm{c}\\text{-}4\\mathrm{e}$) Bond Order",
          "Period 2 Strict Octet Ceiling",
          "Electron-Deficient Adduct Stabilization",
          "Incomplete Octet vs. $\\pi$ Back-Donation in $\\ce{BF3}$ and Adduct Formation",
          "Lewis Structure, Formal Charges, and Dimerization of $\\ce{NO2}$",
          "Octet-Compliant Ionic Resonance vs. Minimized-FC Structures of $\\ce{SO4^{2-}}$ and $\\ce{SF6}$"
        ]
      },
      {
        "id": "chem-10-5",
        "chapterNumber": 10,
        "sectionCode": "10.5",
        "title": "VSEPR Theory, Three-Dimensional Molecular Geometry, Bent’s Rule, and Dipole Moments",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-10-4"
        ],
        "toolConnections": [
          {
            "pageId": "molecular-geometry",
            "label": "Molecular Geometry & Dipole Explorer",
            "context": "Manipulate 3D AX_mE_n VSEPR shapes, dipole vectors, and point-group symmetry."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "11-3",
            "sectionCode": "11.3",
            "label": "Metric & Bond Vectors",
            "context": "Vector dipole summation and 3D valence angle geometry."
          }
        ],
        "searchTerms": [
          "Determine the **steric number** ($\\mathrm{SN} = m + n$), **electron-domain geometry**, and **molecular geometry** across all $\\mathrm{AX}_m\\mathrm{E}_n$ families from $\\mathrm{SN} = 2$ through $\\mathrm{SN} = 6$, including multi-center organic molecules.",
          "Predict quantitative bond-angle distortions using the domain repulsion hierarchy ($\\mathrm{LP\\text{-}LP} > \\mathrm{LP\\text{-}BP} > \\mathrm{BP\\text{-}BP}$ and multiple bond $>$ single bond) and **Bent's rule** in trigonal bipyramidal frameworks.",
          "Perform 3D **vector addition of bond and lone-pair dipoles** ($\\vec{\\mu}_{\\mathrm{net}} = \\sum_i \\vec{\\mu}_i$) to distinguish polar vs. nonpolar molecules, *cis*/*trans* isomers, and the classic $\\ce{NH3}$ vs. $\\ce{NF3}$ dipole inversion.",
          "1. Steric Numbers $\\mathrm{SN} = 2$ to $6$: Electron-Domain vs. Molecular Geometries",
          "2. Repulsion Hierarchy, Angle Compression, and Bent’s Rule",
          "3. Vector Addition of Bond and Lone-Pair Dipoles in 3D",
          "VSEPR Steric Number",
          "VSEPR Repulsion Hierarchy",
          "Polyatomic Vector Dipole and Bent Resultant",
          "VSEPR Geometry, Bent’s Rule, and Polarity of $\\ce{SF4}$, $\\ce{ClF3}$, $\\ce{XeF4}$, and $\\ce{PCl3F2}$",
          "Why $\\ce{NH3}$ ($1.47\\;\\mathrm{D}$) Is Six Times More Polar Than $\\ce{NF3}$ ($0.24\\;\\mathrm{D}$)",
          "Multi-Center Local VSEPR Geometries in Acetic Acid ($\\ce{CH3COOH}$)",
          "Molecular Geometry & Dipole Explorer",
          "Metric & Bond Vectors"
        ]
      },
      {
        "id": "chem-10-6",
        "chapterNumber": 10,
        "sectionCode": "10.6",
        "title": "Bond Lengths, Bond Dissociation Enthalpies, Morse Potential Curves, and Reaction Thermochemistry",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-10-5"
        ],
        "toolConnections": [
          {
            "pageId": "morse-oscillator",
            "label": "Morse Potential & Bond Energy",
            "context": "Connect covalent potential-well depth D_e to bond enthalpy and anharmonic vibration."
          }
        ],
        "searchTerms": [
          "Interpret covalent potential-energy curves via the **Morse potential** $V(r) = D_e\\left(1 - e^{-a(r - r_e)}\\right)^2$, distinguishing equilibrium well depth $D_e$ from $0\\;\\mathrm{K}$ dissociation energy $D_0 = D_e - \\dfrac{1}{2}h\\nu_0$ and explaining zero-point isotope effects ($\\ce{D2}$ vs. $\\ce{H2}$).",
          "Relate **bond order** and atomic radii to systematic trends in **bond length** and **bond dissociation enthalpy**, explaining why $\\ce{N#N}$ is exceptionally strong while $\\ce{F-F}$ and $\\ce{O-O}$ are anomalously weak.",
          "Distinguish **stepwise bond dissociation enthalpies** from **mean bond enthalpies** and extract mean bond enthalpies from gas-phase atomization cycles.",
          "Estimate gas-phase reaction enthalpies using $\\Delta_{\\mathrm{r}} H^\\circ \\approx \\sum D(\\text{broken}) - \\sum D(\\text{formed})$ and diagnose sources of error (phase changes, resonance, and ring strain).",
          "1. Covalent Potential Energy Wells and the Morse Oscillator",
          "2. Bond Order, Bond Length, Anomalies, and Mean vs. Stepwise Bond Enthalpies",
          "3. Estimating Gas-Phase Reaction Enthalpies from Mean Bond Enthalpies",
          "Morse Potential and Harmonic Curvature",
          "Zero-Point Energy Correction ($D_0$ vs. $D_e$)",
          "Bond-Enthalpy Reaction Estimator",
          "Morse Zero-Point Energy and Why $\\ce{D2}$ Has a Stronger Bond Than $\\ce{H2}$",
          "Bond-Enthalpy Estimates vs. Exact $\\Delta_f H^\\circ$: Ethylene Hydrogenation and Methane Combustion",
          "Extracting Mean $\\ce{O-H}$ and $\\ce{C-H}$ Bond Enthalpies from Atomization Cycles",
          "Morse Potential & Bond Energy"
        ]
      }
    ]
  },
  {
    "number": 11,
    "title": "Chemical Bonding II: Valence Bond and Molecular Orbital Theories",
    "subtitle": "Valence bond spin pairing, orthonormal sp/sp2/sp3 hybridization, Coulson’s theorem and Bent’s rule, sigma/pi/delta multiple bonding and rotational barriers, LCAO-MO secular equations, Period 1 and Period 2 homonuclear diatomics with 2s-2p mixing, heteronuclear MO polarity, polyatomic SALCs and 3c-2e/3c-4e delocalized bonding, and Hückel pi molecular orbitals extending to solid-state energy bands.",
    "sections": [
      {
        "id": "chem-11-1",
        "chapterNumber": 11,
        "sectionCode": "11.1",
        "title": "Valence Bond Theory, Heitler-London Spin Pairing, and Hybridization of Atomic Orbitals",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-8-5",
          "chem-10-5"
        ],
        "toolConnections": [
          {
            "pageId": "molecular-geometry",
            "label": "Molecular Geometry & Dipole Explorer",
            "context": "Relate VSEPR steric electron domains directly to $sp$, $sp^2$, and $sp^3$ hybridization angles and Bent's rule distortions."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "3-3",
            "sectionCode": "3.3",
            "label": "Determinants, Vector Spaces, and Inner Products",
            "context": "Construct orthonormal $sp^{\\lambda}$ hybrid orbitals as orthogonal linear combinations of $s$ and $p$ basis functions."
          }
        ],
        "searchTerms": [
          "Valence Bond theory, Heitler-London singlet/triplet wavefunction, exchange integral K, overlap S",
          "Orthonormal sp, sp2, and sp3 hybrid orbitals and s-character conservation",
          "Coulson's theorem, Bent's rule, H2O, NH3, CH2F2, and cyclopropane bent banana bonds",
          "Hybridization electronegativity, C-H acidity, and sp3d/sp3d2 vs modern 3c-4e bonding",
          "Molecular Geometry & Dipole Explorer",
          "Determinants, Vector Spaces, and Inner Products"
        ]
      },
      {
        "id": "chem-11-2",
        "chapterNumber": 11,
        "sectionCode": "11.2",
        "title": "Multiple Covalent Bonds: Sigma ($\\sigma$), Pi ($\\pi$), and Delta ($\\delta$) Frameworks, Conjugation, and Rotational Barriers",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-11-1"
        ],
        "toolConnections": [
          {
            "pageId": "molecular-geometry",
            "label": "Molecular Geometry & Dipole Explorer",
            "context": "Visualize planar alkene $sp^2$ frameworks, linear alkyne $sp$ geometry, and restricted cis/trans arrangements."
          }
        ],
        "searchTerms": [
          "Sigma, pi, and delta covalent overlaps, Re2Cl8^2- quadruple bond, and double-bond rule (CO2 vs SiO2, N2 vs P4)",
          "Restricted alkene rotation, cis/trans E/Z isomerism, allene perpendicular pi planes, and butatriene",
          "Resonance-enforced rehybridization in amides, peptide bond barrier, pyridine vs pyrrole lone pairs",
          "Acrylonitrile and formamide sigma/pi counting",
          "Molecular Geometry & Dipole Explorer"
        ]
      },
      {
        "id": "chem-11-3",
        "chapterNumber": 11,
        "sectionCode": "11.3",
        "title": "Molecular Orbital Theory Foundations: LCAO Secular Equations, Overlap, and First-Period Diatomics",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-8-4",
          "chem-8-5",
          "chem-11-1"
        ],
        "toolConnections": [
          {
            "pageId": "molecular-orbitals",
            "label": "Diatomic Molecular Orbitals",
            "context": "Explore bonding and antibonding LCAO splitting, overlap $S$, and Period $1$ to $2$ diatomic configurations."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "3-4",
            "sectionCode": "3.4",
            "label": "Eigenvalues, Eigenvectors, and Similarity Diagonalization",
            "context": "Solve the generalized $2 \\times 2$ secular determinant $\\det(\\mathbf{H} - E\\mathbf{S}) = 0$ for MO energies and coefficients."
          }
        ],
        "searchTerms": [
          "Rayleigh-Ritz LCAO variational principle, 2x2 secular determinant, Coulomb alpha, resonance beta, overlap S",
          "Antibonding vs bonding asymmetry (1+S)/(1-S) and Pauli closed-shell repulsion in He2",
          "Gerade (g) and ungerade (u) inversion symmetry, sigma_g, sigma_u*, pi_u, pi_g*",
          "MO bond order, spin-only magnetic moment, H2+, H2, He2+, He2",
          "Diatomic Molecular Orbitals",
          "Eigenvalues, Eigenvectors, and Similarity Diagonalization"
        ]
      },
      {
        "id": "chem-11-4",
        "chapterNumber": 11,
        "sectionCode": "11.4",
        "title": "Period 2 Homonuclear Diatomics, $2s$-$2p$ Orbital Mixing, and Heteronuclear MO Diagrams",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-11-3"
        ],
        "toolConnections": [
          {
            "pageId": "molecular-orbitals",
            "label": "Diatomic Molecular Orbitals",
            "context": "Inspect $2s$-$2p$ orbital crossover from $\\ce{Li2}$ through $\\ce{Ne2}$, heteronuclear $\\ce{CO}$, $\\ce{NO}$, and $\\ce{HF}$, and dioxygen redox bond orders."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "3-4",
            "sectionCode": "3.4",
            "label": "Eigenvalues, Eigenvectors, and Similarity Diagonalization",
            "context": "Diagonalize asymmetric $2 \\times 2$ heteronuclear Hamiltonians to extract MO polarization weights $c_A^2$ and $c_B^2$."
          }
        ],
        "searchTerms": [
          "Period 2 homonuclear diatomics Li2 to Ne2, 2s-2p orbital mixing crossover between N2 and O2",
          "Paramagnetic B2 and O2, pure pi double bond C2, dioxygen redox series O2+, O2, O2-, O2^2-",
          "Heteronuclear 2x2 secular determinant, orbital polarization weights, HF nonbonding lone pairs",
          "Carbon monoxide CO carbon-localized HOMO, anomalous dipole, pi* backbonding, NO, CN-",
          "Diatomic Molecular Orbitals",
          "Eigenvalues, Eigenvectors, and Similarity Diagonalization"
        ]
      },
      {
        "id": "chem-11-5",
        "chapterNumber": 11,
        "sectionCode": "11.5",
        "title": "Polyatomic Molecular Orbitals, Symmetry-Adapted Linear Combinations (SALCs), and Multi-Center Bonding",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-10-4",
          "chem-11-4"
        ],
        "mathConnections": [
          {
            "sectionId": "3-3",
            "sectionCode": "3.3",
            "label": "Determinants, Vector Spaces, and Inner Products",
            "context": "Project ligand orbitals onto orthogonal symmetry-adapted group orbitals (SALCs) to block-diagonalize polyatomic Hamiltonians."
          }
        ],
        "searchTerms": [
          "Canonical delocalized MOs vs localized VB orbitals and UV photoelectron spectroscopy (PES) of CH4 and H2O",
          "Symmetry-Adapted Linear Combinations (SALCs) for BeH2 and H2O and Walsh bending diagrams",
          "Three-center two-electron (3c-2e) bonding in diborane B2H6 and H3+",
          "Three-center four-electron (3c-4e) hypercoordinate bonding in XeF2, I3-, PF5, and SF6 without 3d orbitals",
          "Determinants, Vector Spaces, and Inner Products"
        ]
      },
      {
        "id": "chem-11-6",
        "chapterNumber": 11,
        "sectionCode": "11.6",
        "title": "Conjugated $\\pi$ Systems, Hückel Molecular Orbital Theory, Aromaticity, and Solid-State Band Theory",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-11-2",
          "chem-11-4"
        ],
        "toolConnections": [
          {
            "pageId": "huckel-mo",
            "label": "Hückel Molecular Orbital Explorer",
            "context": "Diagonalize linear and cyclic conjugated $\\pi$ systems for Frost polygons, bond orders, delocalization energy, and $4n+2$ aromaticity."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "2-2",
            "sectionCode": "2.2",
            "label": "Euler's Formula, De Moivre's Theorem, and Roots of Unity",
            "context": "Derive cyclic polyene eigenvalues $E_k = \\alpha + 2\\beta\\cos\\!\\left(\\dfrac{2\\pi k}{N}\\right)$ directly from complex $N$-th roots of unity."
          }
        ],
        "searchTerms": [
          "Hückel Molecular Orbital (HMO) theory for linear polyenes, 1,3-butadiene mobile pi bond orders, HOMO-LUMO gap",
          "Frost-Hückel cyclic polygon eigenvalues, Hückel 4n+2 aromaticity vs 4n antiaromaticity (C6H6, C5H5-, C4H4)",
          "Tight-binding 1D energy band dispersion E(k) = alpha + 2 beta cos(ka), Fermi energy, metals vs insulators",
          "Intrinsic semiconductors Si band gap, optical absorption edge, n-type and p-type extrinsic doping",
          "Hückel Molecular Orbital Explorer",
          "Euler's Formula, De Moivre's Theorem, and Roots of Unity"
        ]
      }
    ]
  },
  {
    "number": 12,
    "title": "Intermolecular Forces: Liquids and Solids",
    "subtitle": "Van der Waals potentials (Keesom, Debye, London dispersion), polarizability and Lennard-Jones interactions, directional hydrogen bonding and water anomalies, surface tension, capillarity, Young-Laplace pressure and viscosity, Clapeyron/Clausius-Clapeyron vapor pressure and phase diagrams, cubic close packing and interstitial voids, ionic lattices and crystal defects, and Miller indices with Bragg X-ray powder diffraction.",
    "sections": [
      {
        "id": "chem-12-1",
        "chapterNumber": 12,
        "sectionCode": "12.1",
        "title": "Intermolecular Forces: Van der Waals Potentials, Polarizability, Hydrogen Bonding, and Lennard-Jones Interactions",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-10-5",
          "chem-10-6"
        ],
        "searchTerms": [
          "Rank and quantify **ion-dipole**, **Keesom dipole-dipole**, **Debye dipole-induced dipole**, and **London dispersion** interactions by their radial distance laws ($r^{-2}$ vs. $r^{-6}$) and typical molar energies.",
          "Apply London's dispersion formula $V_{\\mathrm{disp}} = -\\dfrac{3}{4}\\dfrac{I_1 \\alpha^2}{(4\\pi\\varepsilon_0)^2 r^6}$ to explain why polarizability $\\alpha$ and molecular surface area frequently outweigh permanent dipole moments in boiling-point trends.",
          "Analyze the **Lennard-Jones 12-6 potential** $V_{\\mathrm{LJ}}(r) = 4\\varepsilon\\left[\\left(\\dfrac{\\sigma}{r}\\right)^{12} - \\left(\\dfrac{\\sigma}{r}\\right)^6\\right]$ to derive the equilibrium separation $r_m = 2^{1/6}\\sigma$ and well depth $-\\varepsilon$.",
          "Explain the directional electrostatic and $n \\to \\sigma^*$ character of **hydrogen bonding** ($\\ce{D-H\\cdots :A}$) and account for the anomalous boiling points of $\\ce{H2O}$, $\\ce{HF}$, and $\\ce{NH3}$, the low density of ice $I_h$, and intramolecular vs. intermolecular H-bonding.",
          "1. Quantitative Hierarchy of Electrostatic and Van der Waals Forces",
          "2. Polarizability, Molecular Shape, and the Lennard-Jones 12-6 Potential",
          "3. Hydrogen Bonding: Directionality, Water Anomalies, and Intramolecular Chelation",
          "London Dispersion Potential",
          "Lennard-Jones 12-6 Potential",
          "Quantitative London Dispersion Ratio: Argon vs. Xenon",
          "Lennard-Jones Equilibrium Separation, Well Depth, and Potential Energy of Argon",
          "Ice Expansion Calculation and Boiling-Point Diagnostics Across $\\ce{H2O}$, $\\ce{HF}$, $\\ce{HCl}$, $\\ce{HBr}$, and $\\ce{HI}$"
        ]
      },
      {
        "id": "chem-12-2",
        "chapterNumber": 12,
        "sectionCode": "12.2",
        "title": "Properties of Liquids: Surface Tension, Wetting, Young-Laplace Pressure, Capillarity, and Viscosity",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-12-1"
        ],
        "searchTerms": [
          "Define liquid **surface tension** $\\gamma = \\left(\\dfrac{\\partial G}{\\partial A}\\right)_{T,P}$ microscopically from unbalanced surface cohesive forces and apply **Young's wetting equation** $\\gamma_{\\mathrm{SV}} = \\gamma_{\\mathrm{SL}} + \\gamma_{\\mathrm{LV}}\\cos\\theta$.",
          "Derive and apply the **Young-Laplace equation** ($\\Delta P = \\dfrac{2\\gamma}{R}$ for droplets; $\\Delta P = \\dfrac{4\\gamma}{R}$ for soap bubbles) and **Jurin's capillary-rise equation** $h = \\dfrac{2\\gamma\\cos\\theta}{\\rho g r}$.",
          "Explain liquid **viscosity** $\\eta$ from intermolecular attraction and chain entanglement, apply **Hagen-Poiseuille** capillary flow $Q = \\dfrac{\\pi r^4 \\Delta P}{8\\eta L}$, and model exponential thermal thinning via $\\eta(T) = A\\exp\\!\\left(\\dfrac{E_{\\mathrm{visc}}}{RT}\\right)$.",
          "1. Surface Tension, Cohesive vs. Adhesive Forces, and Young’s Wetting Equation",
          "2. Curved Interfaces: Young-Laplace Pressure and Jurin’s Capillary Law",
          "3. Liquid Viscosity, Hagen-Poiseuille Flow, and Exponential Thermal Thinning",
          "Young Wetting & Young-Laplace Pressure",
          "Jurin Capillary Rise",
          "Hagen-Poiseuille & Andrade Viscosity",
          "Capillary Rise of Water vs. Capillary Depression of Mercury",
          "Young-Laplace Overpressure in Cloud Droplets vs. Raindrops",
          "Activation Energy of Viscous Flow in Liquid Water"
        ]
      },
      {
        "id": "chem-12-3",
        "chapterNumber": 12,
        "sectionCode": "12.3",
        "title": "Phase Transitions, Vapor Pressure, the Clapeyron and Clausius-Clapeyron Equations, and Phase Diagrams",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-7-1",
          "chem-7-3",
          "chem-12-1"
        ],
        "toolConnections": [
          {
            "pageId": "distillation-lab",
            "label": "Fractional & Vacuum Distillation",
            "context": "Relate Clausius-Clapeyron pure-component vapor pressures to distillation boiling-point reductions under vacuum."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "9-1",
            "sectionCode": "9.1",
            "label": "First-Order Separable, Exact, and Linear Integrating-Factor ODEs",
            "context": "Integrate the separable Clapeyron ODE dP/dT = Δ_vap H° · P / (R T²) to derive the Clausius-Clapeyron equation."
          }
        ],
        "searchTerms": [
          "Explain dynamic vapor-liquid equilibrium, compute total heat across multi-stage **heating curves**, and apply **Trouton's rule** ($\\Delta_{\\mathrm{vap}} S^\\circ \\approx 88\\;\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$) to diagnose liquid-phase ordering or vapor association.",
          "Derive and apply the exact **Clapeyron equation** $\\dfrac{dP}{dT} = \\dfrac{\\Delta H_m}{T\\,\\Delta V_m}$ to quantify pressure shifts of melting points (including water's anomalous negative slope).",
          "Integrate the **Clausius-Clapeyron equation** $\\ln\\!\\left(\\dfrac{P_2}{P_1}\\right) = -\\dfrac{\\Delta_{\\mathrm{vap}} H^\\circ}{R}\\left(\\dfrac{1}{T_2} - \\dfrac{1}{T_1}\\right)$ to calculate vapor pressures, vacuum boiling points, and enthalpies of vaporization or sublimation.",
          "Interpret one-component $P$-$T$ **phase diagrams** using the **Gibbs phase rule** ($F = C - P + 2$), locating triple points, critical points ($T_c, P_c$), and supercritical fluid regimes for $\\ce{H2O}$ and $\\ce{CO2}$.",
          "1. Dynamic Vapor Equilibrium, Heating Curves, and Trouton’s Rule",
          "2. The Clapeyron Equation and Clausius-Clapeyron Integration",
          "3. Phase Diagrams, Gibbs Phase Rule, and Supercritical Fluids",
          "Clapeyron Equation & Gibbs Phase Rule",
          "Clausius-Clapeyron & Trouton Rule",
          "Vacuum Distillation Boiling Point via Clausius-Clapeyron",
          "Clapeyron Fusion Slope of Water and the Ice-Skating Pressure Myth",
          "Locating the Triple Point and $\\Delta_{\\mathrm{fus}} H^\\circ$ from Sublimation and Vaporization Curves",
          "Fractional & Vacuum Distillation",
          "First-Order Separable, Exact, and Linear Integrating-Factor ODEs"
        ]
      },
      {
        "id": "chem-12-4",
        "chapterNumber": 12,
        "sectionCode": "12.4",
        "title": "Crystalline Architecture: Bravais Lattices, Cubic Unit Cells, Close Packing, and Metallic Density",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-12-1"
        ],
        "searchTerms": [
          "Distinguish crystalline long-range order from amorphous solids and count exact unit-cell atom occupancy $Z = N_{\\mathrm{int}} + \\dfrac{1}{2}N_{\\mathrm{face}} + \\dfrac{1}{4}N_{\\mathrm{edge}} + \\dfrac{1}{8}N_{\\mathrm{corner}}$.",
          "Derive edge-radius contact relations and packing efficiencies for **SC** ($Z = 1$, $a = 2r$, $52.36\\%$), **BCC** ($Z = 2$, $a = \\dfrac{4r}{\\sqrt{3}}$, $68.02\\%$), and **FCC/ccp** ($Z = 4$, $a = 2\\sqrt{2}\\,r$, $74.05\\%$).",
          "Contrast **hcp ($ABAB\\dots$)** and **ccp/FCC ($ABCABC\\dots$)** close packing and derive the exact count ($N$ octahedral, $2N$ tetrahedral) and radius limits ($0.414\\,R$ and $0.225\\,R$) of interstitial voids.",
          "Apply $\\rho = \\dfrac{Z M}{N_A a^3}$ to compute atomic radii, crystal densities, Avogadro's constant, and allotropic phase-transition volume changes (such as $\\alpha$-Fe $\\to$ $\\gamma$-Fe).",
          "1. Bravais Lattices, Unit-Cell Occupancy, and Cubic Packing Geometry",
          "2. Close-Packed Layers (hcp vs. ccp) and Interstitial Voids",
          "3. Crystal Density, Allotropic Volume Transitions, and Hume-Rothery Alloys",
          "Unit-Cell Occupancy & Crystal Density",
          "Close-Packed Interstitial Hole Limits",
          "Copper FCC Unit-Cell Edge, Metallic Radius, and Packing Verification",
          "Identifying an Unknown Cubic Lattice from X-Ray Cell Edge and Density",
          "Allotropic Volume Contraction in the $\\alpha$-Fe (BCC) to $\\gamma$-Fe (FCC) Transition"
        ]
      },
      {
        "id": "chem-12-5",
        "chapterNumber": 12,
        "sectionCode": "12.5",
        "title": "Ionic Crystal Structures, Radius-Ratio Rules, Classes of Solids, and Point Defects",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-10-1",
          "chem-12-4"
        ],
        "searchTerms": [
          "Contrast the bonding forces, structural motifs, thermal/electrical conductivities, and melting points across the four classes of crystalline solids: **molecular**, **metallic**, **ionic**, and **covalent network**.",
          "Construct archetypal ionic crystal structures ($\\ce{NaCl}$, $\\ce{CsCl}$, zinc blende $\\ce{ZnS}$, fluorite $\\ce{CaF2}$, antifluorite $\\ce{Na2O}$, and perovskite $\\ce{CaTiO3}$) by filling octahedral or tetrahedral holes in close-packed anion lattices and compute unit-cell stoichiometry and density.",
          "Apply **Pauling's radius-ratio rules** ($\\dfrac{r_+}{r_-}$ thresholds at $0.225$, $0.414$, and $0.732$) to predict cation coordination numbers while recognizing limitations from covalent character and polarization.",
          "Quantify equilibrium **Schottky** and **Frenkel** intrinsic point-defect concentrations using Boltzmann statistics and connect vacancies and $F$-centers to ionic conductivity and crystal coloration.",
          "1. The Four Classes of Crystalline Solids",
          "2. Archetypal Ionic Lattices from Close-Packed Hole Filling",
          "3. Pauling Radius-Ratio Rules and Intrinsic Point Defects",
          "Pauling Radius-Ratio Boundaries",
          "Equilibrium Schottky Defect Fraction",
          "Rock-Salt ($\\ce{NaCl}$) Theoretical Density and Perovskite ($\\ce{CaTiO3}$) Stoichiometry",
          "Predicting Ionic Structures via Pauling Radius Ratios and Testing Their Limits",
          "Temperature Dependence of Schottky Vacancy Concentration in $\\ce{NaCl}$"
        ]
      },
      {
        "id": "chem-12-6",
        "chapterNumber": 12,
        "sectionCode": "12.6",
        "title": "X-Ray Crystallography: Miller Indices, Bragg’s Law, and Systematic Absences in Powder Diffraction",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-8-1",
          "chem-12-4"
        ],
        "mathConnections": [
          {
            "sectionId": "3-3",
            "sectionCode": "3.3",
            "label": "Determinants, Vector Spaces, and Inner Products",
            "context": "Relate crystal lattice vectors, Miller plane normals, and interplanar spacing d_hkl through 3D Euclidean inner products."
          }
        ],
        "searchTerms": [
          "Assign **Miller indices $(hkl)$** to any crystallographic plane from its fractional unit-cell intercepts and compute cubic and orthorhombic interplanar spacings $d_{hkl}$.",
          "Derive and apply **Bragg's law** ($n\\lambda = 2 d_{hkl} \\sin\\theta$) to link X-ray diffraction angles $2\\theta$ to unit-cell dimensions $a$ and atomic radii.",
          "Evaluate the **geometric structure factor** $F_{hkl} = \\sum_j f_j e^{2\\pi i(h x_j + k y_j + l z_j)}$ to derive exact **systematic absence (selection) rules** for SC, BCC, and FCC lattices.",
          "Index an experimental cubic **powder X-ray diffraction (PXRD)** pattern from $\\sin^2\\theta$ ratios to identify the Bravais lattice, calculate $a$, and determine theoretical crystal density.",
          "1. Crystallographic Planes, Miller Indices (hkl), and Interplanar Spacing",
          "2. Bragg’s Law and the Cubic Powder Diffraction Equation",
          "3. Geometric Structure Factor and Systematic Absences",
          "Cubic Interplanar Spacing & Bragg’s Law",
          "Cubic PXRD Master Equation & Structure Factor",
          "Predicting Copper FCC Powder Diffraction Angles for (111) and (200)",
          "Indexing a Complete Cubic Powder XRD Pattern to Identify an Unknown Metal",
          "Assigning Miller Indices from Fractional Intercepts and Comparing $d_{hkl}$",
          "Determinants, Vector Spaces, and Inner Products"
        ]
      }
    ]
  },
  {
    "number": 13,
    "title": "Spontaneous Change: Entropy and Gibbs Energy",
    "subtitle": "Spontaneity and Boltzmann statistical entropy S = k_B ln W, Second and Third Laws of Thermodynamics, Gibbs energy ΔG = ΔH − TΔS, and standard reaction equilibrium Δ_r G° = −RT ln K.",
    "sections": [
      {
        "id": "chem-13-1",
        "chapterNumber": 13,
        "sectionCode": "13.1",
        "title": "Spontaneity, Boltzmann Entropy, and the Second and Third Laws",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-7-2",
          "chem-7-5",
          "chem-12-3"
        ],
        "mathConnections": [
          {
            "sectionId": "12-4",
            "sectionCode": "12.4",
            "label": "Stirling Asymptotics & Microstates",
            "context": "Apply ln N! ≈ N ln N − N to connect Boltzmann multiplicity W to molar entropy."
          },
          {
            "sectionId": "16-3",
            "sectionCode": "16.3",
            "label": "Maximum-Entropy Distributions",
            "context": "Derive the canonical Boltzmann probability distribution and statistical entropy."
          }
        ],
        "searchTerms": [
          "Connect thermodynamic entropy to microscopic multiplicity via **Boltzmann's formula** $S = k_B \\ln W$ and reversible heat transfer $dS = \\dfrac{\\delta q_{\\mathrm{rev}}}{T}$.",
          "Compute isothermal expansion entropy $\\Delta S = nR\\ln\\!\\left(\\dfrac{V_2}{V_1}\\right)$ and phase-change entropy $\\Delta_{\\mathrm{trs}} S = \\dfrac{\\Delta_{\\mathrm{trs}} H}{T_{\\mathrm{trs}}}$.",
          "Apply the **Second Law** ($\\Delta S_{\\mathrm{univ}} = \\Delta S_{\\mathrm{sys}} + \\Delta S_{\\mathrm{surr}} \\ge 0$) and **Third Law** ($S^\\circ \\to 0$ for a pure perfect crystal at $0\\;\\mathrm{K}$) to calculate $\\Delta_{\\mathrm{r}} S^\\circ$.",
          "1. Statistical Microstates, Clausius Heat Integral & Third-Law Entropies",
          "Boltzmann Entropy",
          "Reaction Standard Entropy",
          "Universe Entropy Check for Freezing Supercooled Water",
          "Stirling Asymptotics & Microstates",
          "Maximum-Entropy Distributions"
        ]
      },
      {
        "id": "chem-13-2",
        "chapterNumber": 13,
        "sectionCode": "13.2",
        "title": "Gibbs Energy, Criteria for Spontaneous Change, and Temperature Crossovers",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-13-1"
        ],
        "toolConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Gibbs Free Energy & Equilibrium Well",
            "context": "Visualize G(ξ) reaction-extent curves and temperature-driven ΔG°(T) spontaneity crossovers."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-1",
            "sectionCode": "5.1",
            "label": "Exact Differentials & Maxwell Relations",
            "context": "Use dG = −SdT + VdP to link Gibbs energy directly to temperature and pressure."
          }
        ],
        "searchTerms": [
          "Define **Gibbs energy** $G = H - TS$ so that $-T\\Delta S_{\\mathrm{univ}} = \\Delta G_{T,P}$ turns the universe Second-Law criterion into a pure system criterion ($\\Delta G < 0$).",
          "Equate $-\\Delta G$ to maximum non-expansion (**electrical or chemical**) work $w_{\\max,\\text{non-}PV}$ obtainable at constant $T$ and $P$.",
          "Classify the four $(\\Delta H, \\Delta S)$ sign quadrants and compute crossover temperature $T_{\\mathrm{cross}} = \\dfrac{\\Delta H^\\circ}{\\Delta S^\\circ}$.",
          "1. Four Sign Quadrants & Ellingham Crossover Temperature",
          "Gibbs Energy Definition",
          "Decomposition Temperature of Limestone (CaCO3)",
          "Gibbs Free Energy & Equilibrium Well",
          "Exact Differentials & Maxwell Relations"
        ]
      },
      {
        "id": "chem-13-3",
        "chapterNumber": 13,
        "sectionCode": "13.3",
        "title": "Coupling ΔG to Chemical Equilibrium: ΔrG = ΔrG° + RT ln Q and ΔrG° = −RT ln K",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-13-2"
        ],
        "toolConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Gibbs Free Energy & Equilibrium Well",
            "context": "Locate the exact minimum of G(ξ) where Δ_r G = 0 and Q = K_eq."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-2",
            "sectionCode": "5.2",
            "label": "Gibbs–Helmholtz Derivative",
            "context": "Differentiate ΔG°/T with respect to 1/T to obtain the van’t Hoff equilibrium slope."
          }
        ],
        "searchTerms": [
          "Connect non-standard reaction Gibbs energy to the reaction quotient via $\\Delta_{\\mathrm{r}} G = \\Delta_{\\mathrm{r}} G^\\circ + RT\\ln Q$.",
          "Derive the fundamental thermodynamic bridge to equilibrium: $\\Delta_{\\mathrm{r}} G^\\circ = -RT\\ln K_{\\mathrm{eq}}$.",
          "Interpret how strongly exergonic reactions ($\\Delta_{\\mathrm{r}} G^\\circ \\ll 0$) drive coupled biochemical or industrial pathways ($K_1 K_2 \\iff \\Delta G^\\circ_1 + \\Delta G^\\circ_2$).",
          "1. Chemical Potential, Activity Quotient Q & Equilibrium K",
          "Reaction Gibbs Energy & Equilibrium",
          "Equilibrium Constant & Off-Equilibrium Direction in Haber Synthesis",
          "Gibbs Free Energy & Equilibrium Well",
          "Gibbs–Helmholtz Derivative"
        ]
      }
    ]
  },
  {
    "number": 14,
    "title": "Solutions and Their Physical Properties",
    "subtitle": "Solution concentration scales (molality, mole fraction, molarity) and enthalpy of solution, Henry’s law and Raoult’s law vapor–liquid equilibria, and colligative properties (ΔT_b, ΔT_f, osmotic pressure Π, van ’t Hoff i).",
    "sections": [
      {
        "id": "chem-14-1",
        "chapterNumber": 14,
        "sectionCode": "14.1",
        "title": "Types of Solutions, Concentration Units, and Energetics of Dissolution",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-3-2",
          "chem-12-1",
          "chem-13-2"
        ],
        "searchTerms": [
          "Convert fluidly among **molarity** ($M$), **molality** ($m = \\dfrac{n_{\\mathrm{solute}}}{m_{\\mathrm{solvent,kg}}}$), **mole fraction** ($x_i$), and mass percent using solution density $\\rho$.",
          "Decompose $\\Delta_{\\mathrm{soln}} H$ into lattice/cohesive separation ($\\Delta H_1 + \\Delta H_2 > 0$) plus **solvation/hydration** ($\\Delta H_3 < 0$).",
          "Predict temperature vs. pressure trends in solid and gas solubility via Le Chatelier enthalpy signs.",
          "1. Molality, Mole Fraction & Solution Enthalpy Cycle",
          "Molality & Mole Fraction",
          "Converting Mass Percent & Density to Molarity, Molality, and Mole Fraction"
        ]
      },
      {
        "id": "chem-14-2",
        "chapterNumber": 14,
        "sectionCode": "14.2",
        "title": "Gas Solubility (Henry’s Law) and Vapor–Liquid Equilibria (Raoult’s Law)",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-14-1"
        ],
        "toolConnections": [
          {
            "pageId": "distillation-lab",
            "label": "Fractional & Vacuum Distillation",
            "context": "Explore ideal Raoult VLE bubble/dew curves, theoretical plates, and non-ideal azeotropes."
          },
          {
            "pageId": "chromatography-lab",
            "label": "Column Chromatography & R_f Separation",
            "context": "Connect thermodynamic partition coefficients across phases to column retention."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-3",
            "sectionCode": "5.3",
            "label": "Vapor–Liquid Thermodynamic Derivatives",
            "context": "Derive tie-line vapor composition y_A from Raoult partial pressures and Antoine curves."
          }
        ],
        "searchTerms": [
          "Calculate dissolved gas concentrations as a linear function of partial pressure via **Henry's law** $C_g = k_H P_g$.",
          "Apply **Raoult's law** $P_i = x_i P_i^\\circ$ to find total vapor pressure $P_{\\mathrm{tot}}$ and vapor-phase enrichment $y_i = \\dfrac{P_i}{P_{\\mathrm{tot}}}$ in ideal liquid mixtures.",
          "Predict positive vs. negative deviations from Raoult's law ($\\Delta_{\\mathrm{mix}} H > 0$ vs. $< 0$) and minimum-/maximum-boiling **azeotropes**.",
          "1. Henry’s Law, Ideal Raoult Mixtures & Vapor Enrichment",
          "Henry & Raoult Laws",
          "Ideal Benzene–Toluene Vapor Composition & First Distillate",
          "Fractional & Vacuum Distillation",
          "Column Chromatography & R_f Separation",
          "Vapor–Liquid Thermodynamic Derivatives"
        ]
      },
      {
        "id": "chem-14-3",
        "chapterNumber": 14,
        "sectionCode": "14.3",
        "title": "Colligative Properties, Osmotic Pressure, and Strong-Electrolyte van ’t Hoff Factors",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-14-2"
        ],
        "searchTerms": [
          "Compute vapor-pressure lowering ($\\Delta P = x_{\\mathrm{solute}} P^\\circ$), **boiling-point elevation** ($\\Delta T_b = i K_b m$), **freezing-point depression** ($\\Delta T_f = i K_f m$), and **osmotic pressure** ($\\Pi = i M R T$).",
          "Use cryoscopy and osmometry ($\\Pi$) to extract molar masses of small organics and high-molar-mass proteins/polymers.",
          "Account for incomplete dissociation and **Debye–Hückel ion pairing** via the experimental **van 't Hoff factor** $i \\le \\nu$.",
          "1. Colligative Equations & Electrolyte Ion Pairing (van ’t Hoff Factor)",
          "Colligative Properties Summary",
          "Protein Molar Mass by Osmometry & CaCl2 Freezing-Point Depression"
        ]
      }
    ]
  },
  {
    "number": 15,
    "title": "Principles of Chemical Equilibrium",
    "subtitle": "Dynamic equilibrium, mass-action K_c and K_p = K_c(RT)^Δn, heterogeneous equilibria and reaction quotient Q, RICE equilibrium tables, Le Chatelier’s principle, and the van ’t Hoff temperature equation.",
    "sections": [
      {
        "id": "chem-15-1",
        "chapterNumber": 15,
        "sectionCode": "15.1",
        "title": "Dynamic Equilibrium, Equilibrium Constants Kc and Kp, and Reaction Quotient Q",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-6-2",
          "chem-6-4",
          "chem-13-3"
        ],
        "toolConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Gibbs Free Energy & Equilibrium Well",
            "context": "Track reaction quotient Q approaching K_eq at the minimum of G(ξ)."
          }
        ],
        "searchTerms": [
          "Write $K_c$ and $K_p$ expressions directly from balanced equations, omitting pure solids and pure liquids ($a = 1$).",
          "Convert cleanly between $K_p$ and $K_c$ using $K_p = K_c(RT)^{\\Delta n_{\\mathrm{gas}}}$, and track $K$ transformations upon reversal ($K^{-1}$), scaling ($K^c$), and summing ($K_1 K_2$).",
          "Compare the **reaction quotient** $Q$ against $K$ to predict forward ($Q < K$), equilibrium ($Q = K$), or reverse ($Q > K$) shift.",
          "1. Mass-Action Expressions & Kp–Kc Conversion",
          "Kp–Kc Conversion",
          "Kp–Kc Conversion & Combining Equilibrium Constants",
          "Gibbs Free Energy & Equilibrium Well"
        ]
      },
      {
        "id": "chem-15-2",
        "chapterNumber": 15,
        "sectionCode": "15.2",
        "title": "Quantitative Equilibrium Calculations via RICE Tables",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-15-1"
        ],
        "toolConnections": [
          {
            "pageId": "spectrophotometry",
            "label": "UV-Vis Spectrophotometry",
            "context": "Quantify equilibrium product concentrations such as FeSCN2+ optically via Beer–Lambert."
          }
        ],
        "searchTerms": [
          "Set up systematic **RICE tables** (Reaction, Initial, Change, Equilibrium) parameterized by extent variable $x$.",
          "Solve quadratic equilibrium equations cleanly, use **perfect-square** simplifications, and apply the $5\\%$ **small-$x$ approximation** when $K$ is very small (or invert to reverse completion when $K \\gg 1$).",
          "Verify every equilibrium solution by plugging back into the exact $K$ expression.",
          "1. RICE Algebra, Small-x Check & Large-K Restart Trick",
          "Small-x Validity Threshold",
          "Quadratic RICE Equilibrium for PCl5 Dissociation",
          "UV-Vis Spectrophotometry"
        ]
      },
      {
        "id": "chem-15-3",
        "chapterNumber": 15,
        "sectionCode": "15.3",
        "title": "Le Chatelier’s Principle and the van ’t Hoff Temperature Dependence of K",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-13-3",
          "chem-15-2"
        ],
        "toolConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Gibbs Free Energy & Equilibrium Well",
            "context": "Examine van ’t Hoff slope ln K vs. 1/T across exothermic and endothermic reactions."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-2",
            "sectionCode": "5.2",
            "label": "Gibbs–Helmholtz & van ’t Hoff Slope",
            "context": "Differentiate ln K = −ΔG°/(RT) using Gibbs–Helmholtz to derive d(ln K)/d(1/T) = −ΔH°/R."
          }
        ],
        "searchTerms": [
          "Predict equilibrium shifts via $Q$ vs. $K$ and **Le Chatelier's principle** upon concentration spikes, volume compression, and inert-gas addition (constant $V$ vs. constant $P$).",
          "Distinguish perturbations that shift composition at fixed $K$ (concentration, $V/P$) from temperature changes, which alter $K$ itself.",
          "Use the **van 't Hoff equation** $\\ln\\!\\left(\\dfrac{K_2}{K_1}\\right) = -\\dfrac{\\Delta_{\\mathrm{r}} H^\\circ}{R}\\!\\left(\\dfrac{1}{T_2} - \\dfrac{1}{T_1}\\right)$ to compute $K(T_2)$ or extract $\\Delta_{\\mathrm{r}} H^\\circ$.",
          "1. Perturbation Diagnostics & the van ’t Hoff Equation",
          "van ’t Hoff Equation",
          "Extrapolating N2O4 Dissociation K_p Across Temperature",
          "Gibbs Free Energy & Equilibrium Well",
          "Gibbs–Helmholtz & van ’t Hoff Slope"
        ]
      }
    ]
  },
  {
    "number": 16,
    "title": "Acids and Bases",
    "subtitle": "Arrhenius & Brønsted–Lowry conjugate pairs, water autoionization K_w and pH scale, weak acid/base equilibria (K_a, K_b, percent ionization), polyprotic speciation α_k(pH), salt hydrolysis, and Lewis/HSAB acid–base strength.",
    "sections": [
      {
        "id": "chem-16-1",
        "chapterNumber": 16,
        "sectionCode": "16.1",
        "title": "Brønsted–Lowry Acids and Bases, Autoionization of Water (Kw), and the pH Scale",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-5-2",
          "chem-15-1"
        ],
        "searchTerms": [
          "Identify **Brønsted–Lowry conjugate acid–base pairs** differing by one proton ($\\ce{H+}$) and predict acid–base equilibrium direction from relative conjugate strength.",
          "Use water autoionization $K_w = [\\ce{H3O^+}][\\ce{OH^-}] = 1.00\\times 10^{-14}$ ($25^\\circ\\mathrm{C}$) to convert fluidly among $\\mathrm{pH}$, $\\mathrm{pOH}$, $[\\ce{H3O^+}]$, and $[\\ce{OH^-}]$.",
          "Compute exact $\\mathrm{pH}$ of dilute strong acids/bases including water's $10^{-7}\\;\\mathrm{M}$ contribution via charge balance.",
          "1. Autoionization, Temperature Shift of pKw & Dilute Charge Balance",
          "Water Autoionization & pH",
          "Exact pH of Ultra-Dilute 1.0 × 10−7 M HCl via Charge Balance"
        ]
      },
      {
        "id": "chem-16-2",
        "chapterNumber": 16,
        "sectionCode": "16.2",
        "title": "Weak Acids, Weak Bases, Ka/Kb Equilibria, and Percent Ionization",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-15-2",
          "chem-16-1"
        ],
        "searchTerms": [
          "Calculate $\\mathrm{pH}$ and **percent ionization** ($\\alpha_{\\%} = \\dfrac{[\\ce{A^-}]_{\\mathrm{eq}}}{C_a}\\times 100\\%$) for weak acids ($K_a$) and weak bases ($K_b$).",
          "Show that percent ionization **increases** upon dilution (**Ostwald dilution law**), even as equilibrium $[\\ce{H3O^+}]$ falls.",
          "Interconvert conjugate acid–base constants rigorously via $K_a \\cdot K_b = K_w$ ($\\mathrm{p}K_a + \\mathrm{p}K_b = 14.00$).",
          "1. RICE Ka/Kb Solving & Conjugate Reciprocity",
          "Conjugate Acid–Base Reciprocity",
          "Weak Base pH of 0.15 M Methylamine (CH3NH2)"
        ]
      },
      {
        "id": "chem-16-3",
        "chapterNumber": 16,
        "sectionCode": "16.3",
        "title": "Polyprotic Acids, Salt Hydrolysis, Molecular Acid Trends, and Lewis/HSAB Acids",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-16-2"
        ],
        "toolConnections": [
          {
            "pageId": "speciation-equilibria",
            "label": "Polyprotic Speciation & Bjerrum Diagrams",
            "context": "Trace fractional species α_k(pH) and Sillén log plots for H2CO3, H3PO4, and amino acids."
          },
          {
            "pageId": "hsab",
            "label": "Hard & Soft Acids and Bases (HSAB)",
            "context": "Classify Lewis acid–base preferences via Pearson hardness η and frontier orbitals."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "16-1",
            "sectionCode": "16.1",
            "label": "Normalized Partition Fractions",
            "context": "Normalize protonation microstate denominators D([H+]) to obtain alpha_k(pH)."
          }
        ],
        "searchTerms": [
          "Compute concentrations of all species ($\\ce{H2A}$, $\\ce{HA^-}$, $\\ce{A^{2-}}$) in **polyprotic acids** and use fractional distribution curves $\\alpha_k(\\mathrm{pH})$, including the amphiprotic rule $\\mathrm{pH} \\approx \\dfrac{\\mathrm{p}K_{a1} + \\mathrm{p}K_{a2}}{2}$.",
          "Predict acidic, basic, or neutral $\\mathrm{pH}$ of dissolved **salts** from cation/anion hydrolysis ($K_a$ vs. $K_b$ comparison, plus hydrated acidic metal cations like $[\\ce{Fe(H2O)6}]^{3+}$).",
          "Explain oxoacid strength (Pauling $m$ terminal oxygens & central electronegativity) and generalize proton transfer to **Lewis electron-pair** acids/bases.",
          "1. Polyprotic Alpha Fractions, Amphiprotic pH & Molecular Acid Strength",
          "Amphiprotic Ion pH",
          "Diprotic Speciation Denominator",
          "pH of Sodium Acetate & Salt Hydrolysis Classification",
          "Polyprotic Speciation & Bjerrum Diagrams",
          "Hard & Soft Acids and Bases (HSAB)",
          "Normalized Partition Fractions"
        ]
      }
    ]
  },
  {
    "number": 17,
    "title": "Additional Aspects of Acid–Base Equilibria",
    "subtitle": "Common-ion suppression, Henderson–Hasselbalch buffer equation, van Slyke buffer capacity, quantitative neutralization stoichiometry, and strong/weak acid–base titration curves with indicators.",
    "sections": [
      {
        "id": "chem-17-1",
        "chapterNumber": 17,
        "sectionCode": "17.1",
        "title": "The Common-Ion Effect and Buffer Action",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-15-3",
          "chem-16-2"
        ],
        "toolConnections": [
          {
            "pageId": "speciation-equilibria",
            "label": "Polyprotic Speciation & Bjerrum Diagrams",
            "context": "Inspect the van Slyke buffer capacity β(pH) peaking sharply at pH = pK_a."
          }
        ],
        "searchTerms": [
          "Quantify how adding a **common ion** (e.g., $\\ce{CH3COO^-}$ added to $\\ce{CH3COOH}$) suppresses weak acid/base ionization via Le Chatelier's principle.",
          "Explain molecularly why a conjugate **buffer** ($\\ce{HA} + \\ce{A^-}$) resists large $\\mathrm{pH}$ swings upon small strong-acid ($\\ce{H3O^+}$) or strong-base ($\\ce{OH^-}$) additions.",
          "Analyze **buffer capacity** ($\\beta = \\dfrac{dC_b}{d\\mathrm{pH}}$) and buffer range ($\\mathrm{p}K_a \\pm 1$).",
          "1. Common-Ion Suppression & Buffer Capacity (van Slyke β)",
          "Maximum Buffer Capacity",
          "Common-Ion Suppression of Acetic Acid Ionization",
          "Polyprotic Speciation & Bjerrum Diagrams"
        ]
      },
      {
        "id": "chem-17-2",
        "chapterNumber": 17,
        "sectionCode": "17.2",
        "title": "The Henderson–Hasselbalch Equation and Quantitative Buffer Design",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-17-1"
        ],
        "searchTerms": [
          "Derive and apply the **Henderson–Hasselbalch equation** $\\mathrm{pH} = \\mathrm{p}K_a + \\log_{10}\\!\\left(\\dfrac{[\\ce{A^-}]}{[\\ce{HA}]}\\right)$ (and its mole-ratio shortcut).",
          "Compute exact $\\Delta\\mathrm{pH}$ after adding strong acid or strong base to a buffer via two-step stoichiometry + Henderson–Hasselbalch.",
          "Select an optimal conjugate acid–base pair and prepare a buffer of target $\\mathrm{pH}$ and molarity.",
          "1. Henderson–Hasselbalch & Two-Step Perturbation Workflow",
          "Henderson–Hasselbalch Equation",
          "Designing a pH 7.40 Phosphate Buffer & Adding Strong Acid"
        ]
      },
      {
        "id": "chem-17-3",
        "chapterNumber": 17,
        "sectionCode": "17.3",
        "title": "Acid–Base Titration Curves and Equivalence-Point Indicator Selection",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-16-3",
          "chem-17-2"
        ],
        "toolConnections": [
          {
            "pageId": "titration",
            "label": "Titration Tools (3D Burette)",
            "context": "Run live strong/weak acid–base and polyprotic titrations with inflection curves and indicators."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "4-1",
            "sectionCode": "4.1",
            "label": "Derivatives & Inflection Points",
            "context": "Locate equivalence volume cleanly from the maximum of d(pH)/dV and zero of d²(pH)/dV²."
          }
        ],
        "searchTerms": [
          "Contrast the shape, buffer plateau, half-equivalence point ($\\mathrm{pH} = \\mathrm{p}K_a$), and equivalence $\\mathrm{pH}$ of **strong–strong** vs. **weak acid–strong base** and **weak base–strong acid** titrations.",
          "Calculate exact $\\mathrm{pH}$ across all four titration regimes: (1) initial, (2) buffer region, (3) equivalence point (hydrolysis), and (4) excess titrant.",
          "Select an acid–base **indicator** whose color-change window ($\\mathrm{p}K_{\\mathrm{In}} \\pm 1$) straddles the steep equivalence inflection.",
          "1. Four Titration Regimes & Exact Half-Equivalence Rule",
          "Half-Equivalence Titration Identity",
          "Complete Weak Acid–Strong Base Equivalence pH Calculation",
          "Titration Tools (3D Burette)",
          "Derivatives & Inflection Points"
        ]
      }
    ]
  },
  {
    "number": 18,
    "title": "Solubility and Complex-Ion Equilibria",
    "subtitle": "Solubility product constant K_sp and molar solubility, precipitation criteria (Q_sp vs. K_sp), fractional precipitation, pH-dependent dissolution, and complex-ion formation constants K_f.",
    "sections": [
      {
        "id": "chem-18-1",
        "chapterNumber": 18,
        "sectionCode": "18.1",
        "title": "Solubility Product Constant (Ksp), Molar Solubility, and Precipitation Criteria",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-15-1",
          "chem-16-1"
        ],
        "searchTerms": [
          "Write heterogeneous $K_{\\mathrm{sp}}$ expressions for sparingly soluble salts $\\ce{M_aX_b(s) <=> a M^{z+}(aq) + b X^{y-}(aq)}$.",
          "Convert cleanly between **molar solubility** $s$ ($\\mathrm{mol\\cdot L^{-1}}$) and $K_{\\mathrm{sp}} = (as)^a(bs)^b = a^a b^b s^{a+b}$ across $1:1$, $1:2$, $1:3$, and $2:3$ salts.",
          "Predict precipitate formation upon mixing solutions via the **ion product** $Q_{\\mathrm{sp}}$ vs. $K_{\\mathrm{sp}}$.",
          "1. Stoichiometry of Ksp vs. Molar Solubility s",
          "General K_sp – Solubility Relation",
          "Comparing AgCl vs. Ag2CrO4 Solubilities & Mixing Precipitation Check"
        ]
      },
      {
        "id": "chem-18-2",
        "chapterNumber": 18,
        "sectionCode": "18.2",
        "title": "Common-Ion Suppression, Selective Fractional Precipitation, and pH Effects",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-17-1",
          "chem-18-1"
        ],
        "searchTerms": [
          "Calculate drastically reduced salt solubility $s'$ in the presence of a **common ion** ($[\\ce{X^-}]_0 \\gg s'$).",
          "Design **fractional (selective) precipitation** thresholds ($>99.9\\%$ removal of one cation before a second precipitates).",
          "Predict **pH-dependent solubility** for salts of weak-acid conjugate anions ($\\ce{OH^-}$, $\\ce{F^-}$, $\\ce{CO3^{2-}}$, $\\ce{PO4^{3-}}$, $\\ce{S^{2-}}$) vs. pH-insensitive halides ($\\ce{AgCl}$).",
          "1. Common-Ion Approximation, Fractional Separation & Acid Dissolution",
          "Acid-Assisted Dissolution Constant",
          "Common-Ion Solubility & Selective Separation of I− from Cl−"
        ]
      },
      {
        "id": "chem-18-3",
        "chapterNumber": 18,
        "sectionCode": "18.3",
        "title": "Complex-Ion Equilibria (Kf), Chelation Dissolution, and Amphoterism",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-16-3",
          "chem-18-2"
        ],
        "searchTerms": [
          "Distinguish overall **formation constants** ($\\beta_n$ or $K_f$) from instability/dissociation constants ($K_d = \\dfrac{1}{K_f}$).",
          "Calculate enhanced solubility of metal precipitates upon adding Lewis-base complexing ligands ($\\ce{NH3}$, $\\ce{CN^-}$, $\\ce{S2O3^{2-}}$) using $K_{\\mathrm{net}} = K_{\\mathrm{sp}} K_f$.",
          "Write **amphoteric hydroxide** equilibria dissolving both in strong acid and in excess $\\ce{OH^-}$ ($\\ce{Al(OH)3(s) + OH^-(aq) <=> [Al(OH)4]^-(aq)}$).",
          "1. Coupled Ksp·Kf Dissolution & Amphoterism",
          "Complexation-Coupled Dissolution",
          "Dissolving AgCl vs. AgI in Aqueous Ammonia"
        ]
      }
    ]
  },
  {
    "number": 19,
    "title": "Electrochemistry",
    "subtitle": "Galvanic cells and standard reduction potentials E°, thermodynamic coupling ΔG° = −nFE° and Latimer additivity, Nernst concentration cells and Pourbaix E–pH maps, and Faraday electrolysis with cyclic voltammetry.",
    "sections": [
      {
        "id": "chem-19-1",
        "chapterNumber": 19,
        "sectionCode": "19.1",
        "title": "Galvanic Cells, Standard Electrode Potentials (E°), and ΔG° = −nFE°",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-5-3",
          "chem-13-3"
        ],
        "toolConnections": [
          {
            "pageId": "galvanic-cell",
            "label": "Galvanic Cell & Nernst Potentiometer",
            "context": "Assemble half-cells with a salt bridge to inspect anode/cathode ion migration and cell voltage."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "7-3",
            "sectionCode": "7.3",
            "label": "Scalar Electrostatic Potentials",
            "context": "Connect electromotive force E_cell to reversible electrical work per unit charge."
          }
        ],
        "searchTerms": [
          "Diagram **galvanic (voltaic) cells** using IUPAC line notation ($\\text{Anode}\\;|\\;\\text{anode ions}\\;||\\;\\text{cathode ions}\\;|\\;\\text{Cathode}$), tracking electron flow ($e^-$ external wire) and salt-bridge ion migration.",
          "Compute $E^\\circ_{\\mathrm{cell}} = E^\\circ_{\\mathrm{cathode}} - E^\\circ_{\\mathrm{anode}}$ relative to the Standard Hydrogen Electrode ($\\mathrm{SHE} \\equiv 0.000\\;\\mathrm{V}$).",
          "Couple intensive $E^\\circ$ to extensive $\\Delta_{\\mathrm{r}} G^\\circ = -n F E^\\circ_{\\mathrm{cell}}$, combining non-adjacent half-reactions via **Latimer $\\Delta G^\\circ$ additivity** ($E^\\circ_{\\mathrm{net}} = \\dfrac{\\sum n_i E_i^\\circ}{\\sum n_i}$).",
          "1. Standard Potentials, ΔG° Coupling & Latimer Additivity",
          "Electrochemical Free Energy & Equilibrium",
          "Daniell Cell E°, K_eq, and Latimer Reduction Potential of Fe3+/Fe",
          "Galvanic Cell & Nernst Potentiometer",
          "Scalar Electrostatic Potentials"
        ]
      },
      {
        "id": "chem-19-2",
        "chapterNumber": 19,
        "sectionCode": "19.2",
        "title": "The Nernst Equation, Concentration Cells, and Pourbaix E–pH Diagrams",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-13-3",
          "chem-19-1"
        ],
        "toolConnections": [
          {
            "pageId": "galvanic-cell",
            "label": "Galvanic Cell & Nernst Potentiometer",
            "context": "Vary ion concentrations and observe real-time Nernst voltage shifts."
          },
          {
            "pageId": "pourbaix-diagram",
            "label": "Pourbaix Diagrams & 3D Stability Landscape",
            "context": "Explore E_SHE–pH corrosion, immunity, and passivation regions for Fe, Cu, and Al."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-1",
            "sectionCode": "5.1",
            "label": "Gibbs–Nernst Differentials",
            "context": "Derive the Nernst equation from ΔG = ΔG° + RT ln Q and linear Pourbaix E(pH) slopes."
          }
        ],
        "searchTerms": [
          "Apply the **Nernst equation** $E_{\\mathrm{cell}} = E^\\circ_{\\mathrm{cell}} - \\dfrac{RT}{nF}\\ln Q = E^\\circ_{\\mathrm{cell}} - \\dfrac{0.05916\\;\\mathrm{V}}{n}\\log_{10} Q$ ($298.15\\;\\mathrm{K}$) to non-standard concentrations and **concentration cells**.",
          "Measure $K_{\\mathrm{sp}}$ or unknown $\\mathrm{pH}$ potentiometrically from cell voltages.",
          "Read **Pourbaix ($E_{\\mathrm{SHE}}\\text{–}\\mathrm{pH}$) diagrams**: vertical pH-only boundaries, horizontal redox-only boundaries, and sloped $E = E^\\circ - \\dfrac{0.05916\\,m}{n}\\mathrm{pH}$ lines alongside water's stability window.",
          "1. Nernst Equation, Concentration Cells & Pourbaix Slopes",
          "Nernst Equation (298.15 K)",
          "Nernst Cell Potential & Measuring AgCl K_sp Potentiometrically",
          "Galvanic Cell & Nernst Potentiometer",
          "Pourbaix Diagrams & 3D Stability Landscape",
          "Gibbs–Nernst Differentials"
        ]
      },
      {
        "id": "chem-19-3",
        "chapterNumber": 19,
        "sectionCode": "19.3",
        "title": "Electrolysis, Faraday’s Laws, Batteries, Corrosion, and Cyclic Voltammetry",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-19-2"
        ],
        "toolConnections": [
          {
            "pageId": "electrolysis-lab",
            "label": "Electrolysis & Faraday Apparatus",
            "context": "Quantify metal electroplating mass and gas volumes using Q = It and Faraday’s constant."
          },
          {
            "pageId": "cyclic-voltammetry",
            "label": "3-Electrode Potentiostat & Cyclic Voltammetry",
            "context": "Sweep potential to measure ΔE_p, Randles–Ševčík scan-rate scaling, and electron-transfer kinetics."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "14-4",
            "sectionCode": "14.4",
            "label": "Diffusion Green’s Functions",
            "context": "Derive Cottrell t^(-1/2) and Randles–Ševčík v^(1/2) diffusion peaks from Fick’s second law."
          }
        ],
        "searchTerms": [
          "Apply **Faraday's laws of electrolysis** ($Q = I t$, $n_{e^-} = \\dfrac{Q}{F}$, $m = \\dfrac{I t M}{n F}$) to electroplating, $\\ce{Cl2/NaOH}$ production, and gas generation.",
          "Predict aqueous electrolysis products at inert electrodes considering **overpotential** ($\\ce{O2}$ vs. $\\ce{Cl2}$ evolution in brine).",
          "Understand rechargeable batteries ($\\mathrm{Li}$-ion, lead-acid), cathodic corrosion protection, and reversible **cyclic voltammetry** ($\\Delta E_p = \\dfrac{59\\;\\mathrm{mV}}{n}$, $i_p \\propto \\nu^{1/2}$).",
          "1. Faraday Electrolysis Stoichiometry & Randles–Ševčík CV",
          "Faraday Electrolysis Mass",
          "Randles–Ševčík Reversible CV",
          "Copper Electrorefining & Hydrogen Gas Volume via Faraday’s Law",
          "Electrolysis & Faraday Apparatus",
          "3-Electrode Potentiostat & Cyclic Voltammetry",
          "Diffusion Green’s Functions"
        ]
      }
    ]
  },
  {
    "number": 20,
    "title": "Chemical Kinetics",
    "subtitle": "Reaction rates and Beer–Lambert tracking, differential rate laws via initial rates, integrated 0th/1st/2nd-order kinetics and half-lives, steady-state & consecutive mechanisms, Michaelis–Menten catalysis, and Arrhenius/Eyring temperature laws.",
    "sections": [
      {
        "id": "chem-20-1",
        "chapterNumber": 20,
        "sectionCode": "20.1",
        "title": "Reaction Rates, Differential Rate Laws, and the Method of Initial Rates",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-4-1",
          "chem-15-1"
        ],
        "toolConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics & Iodine Clock",
            "context": "Measure clock-reaction initial rates and extract reaction orders."
          },
          {
            "pageId": "spectrophotometry",
            "label": "UV-Vis Spectrophotometry",
            "context": "Monitor reactant/product concentration optically via Beer–Lambert A = εbc."
          }
        ],
        "searchTerms": [
          "Define the unique stoichiometric **rate of reaction** $r = -\\dfrac{1}{a}\\dfrac{d[\\ce{A}]}{dt} = +\\dfrac{1}{c}\\dfrac{d[\\ce{C}]}{dt}$ and monitor rates optically via **Beer–Lambert** ($A = \\varepsilon b c$).",
          "Extract empirical reaction orders ($m, n$) and rate constant $k$ (with proper units $\\mathrm{M^{1-\\text{order}}\\cdot s^{-1}}$) using the **method of initial rates**.",
          "Recognize why empirical rate orders need NOT match overall balanced stoichiometric coefficients.",
          "1. Stoichiometric Rate Normalization & Initial-Rates Ratio",
          "Beer–Lambert Absorbance",
          "Extracting Rate Orders & k from Initial-Rates Data",
          "Chemical Kinetics & Iodine Clock",
          "UV-Vis Spectrophotometry"
        ]
      },
      {
        "id": "chem-20-2",
        "chapterNumber": 20,
        "sectionCode": "20.2",
        "title": "Integrated Rate Laws (Zero, First, and Second Order) and Half-Lives",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-20-1"
        ],
        "toolConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics & Iodine Clock",
            "context": "Fit concentration-vs-time trajectories to 0th-, 1st-, and 2nd-order linear plots."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "9-1",
            "sectionCode": "9.1",
            "label": "Separable Differential Equations",
            "context": "Integrate d[A]/dt = -k[A]^p directly to obtain linear 0th, 1st, and 2nd-order laws."
          }
        ],
        "searchTerms": [
          "Integrate $-\\dfrac{d[\\ce{A}]}{dt} = k[\\ce{A}]^p$ for $p = 0, 1, 2$ to obtain linearized plots ($[\\ce{A}]$ vs. $t$, $\\ln[\\ce{A}]$ vs. $t$, $\\dfrac{1}{[\\ce{A}]}$ vs. $t$).",
          "Contrast **half-life** dependence on initial concentration: $t_{1/2}^{(0)} = \\dfrac{[\\ce{A}]_0}{2k}$, $t_{1/2}^{(1)} = \\dfrac{\\ln 2}{k}$ (constant), and $t_{1/2}^{(2)} = \\dfrac{1}{k[\\ce{A}]_0}$ (doubles each half-life).",
          "Analyze **pseudo-first-order** isolation ($[\\ce{B}]_0 \\gg [\\ce{A}]_0$) in hydrolysis and solvolysis experiments.",
          "1. Summary of 0th, 1st, and 2nd Order Integrated Laws",
          "First-Order Decay & Half-Life",
          "Diagnosing Order via Successive Half-Lives & Second-Order Decay",
          "Chemical Kinetics & Iodine Clock",
          "Separable Differential Equations"
        ]
      },
      {
        "id": "chem-20-3",
        "chapterNumber": 20,
        "sectionCode": "20.3",
        "title": "Reaction Mechanisms, Steady-State & Enzyme Catalysis, and Arrhenius/Eyring Theory",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-13-2",
          "chem-20-2"
        ],
        "toolConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics & Iodine Clock",
            "context": "Extract Arrhenius activation energy Ea and pre-exponential factor A from ln k vs. 1/T."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "9-5",
            "sectionCode": "9.5",
            "label": "Coupled Linear ODE Systems",
            "context": "Solve consecutive A -> B -> C exponential networks and validate steady-state regimes."
          }
        ],
        "searchTerms": [
          "Connect elementary **molecularity** (unimolecular, bimolecular) to step rate laws and derive overall rate laws using **pre-equilibrium** and the **Steady-State Approximation (SSA)**. Also analyze consecutive $\\ce{A -> B -> C}$ networks.",
          "Derive **Michaelis–Menten enzyme saturation kinetics** $v_0 = \\dfrac{V_{\\max}[\\ce{S}]}{K_M + [\\ce{S}]}$ via SSA.",
          "Relate temperature dependence of $k(T)$ to activation barrier $E_a$ via the **Arrhenius equation** $\\ln\\!\\left(\\dfrac{k_2}{k_1}\\right) = -\\dfrac{E_a}{R}\\!\\left(\\dfrac{1}{T_2} - \\dfrac{1}{T_1}\\right)$ and **Eyring transition-state theory**, plus explain how **catalysts** lower $E_a$.",
          "1. Steady-State Approximation, Michaelis–Menten & Arrhenius/Eyring",
          "Arrhenius Equation",
          "Michaelis–Menten Kinetics",
          "Pre-Equilibrium/SSA Rate Law & Arrhenius Activation Barrier",
          "Chemical Kinetics & Iodine Clock",
          "Coupled Linear ODE Systems"
        ]
      }
    ]
  },
  {
    "number": 21,
    "title": "Chemistry of the Main-Group Elements I: Groups 1, 2, 13, and 14",
    "subtitle": "Alkali and alkaline-earth metallurgy, hydration and diagonal relationships, boron electron-deficient 3c–2e hydrides and Hall–Héroult aluminum extraction, carbon allotropes, silicates/zeolites, and the Group 14 inert-pair effect.",
    "sections": [
      {
        "id": "chem-21-1",
        "chapterNumber": 21,
        "sectionCode": "21.1",
        "title": "Groups 1 and 2: Alkali & Alkaline-Earth Metals, Diagonal Relationships, and Water Hardness",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-9-3",
          "chem-9-6",
          "chem-10-1",
          "chem-19-1"
        ],
        "toolConnections": [
          {
            "pageId": "periodic-table",
            "label": "Periodic Table of the Elements",
            "context": "Trace Group 1 and 2 ionic radii, ionization energies, and diagonal pairings."
          },
          {
            "pageId": "flame-test",
            "label": "Flame Test & Emission Spectroscope",
            "context": "Observe characteristic ns -> np atomic flame emissions of Li, Na, K, Ca, Sr, and Ba."
          }
        ],
        "searchTerms": [
          "Contrast Group 1 ($\\ce{M+}$) vs. Group 2 ($\\ce{M^{2+}}$) reactivity, oxygen products (oxide $\\ce{O^{2-}}$, peroxide $\\ce{O2^{2-}}$, superoxide $\\ce{O2^-}$), and hydration enthalpies.",
          "Explain **diagonal relationships** ($\\ce{Li \\sim Mg}$, $\\ce{Be \\sim Al}$) via matching charge-to-radius ionic potential $\\dfrac{z}{r}$.",
          "Balance Downs-cell electrolysis ($\\ce{Na}$), Solvay soda-ash chemistry, and ion-exchange removal of temporary vs. permanent **water hardness**.",
          "1. Diagonal Charge-to-Radius Ratio, Oxygen Speciation & Solvay Process",
          "Beryllium / Aluminum Diagonal Amphoterism",
          "Temporary Water Hardness Removal & Lithium Diagonal Chemistry",
          "Periodic Table of the Elements",
          "Flame Test & Emission Spectroscope"
        ]
      },
      {
        "id": "chem-21-2",
        "chapterNumber": 21,
        "sectionCode": "21.2",
        "title": "Group 13: Boron Electron-Deficient Hydrides, Borates, and Aluminum Metallurgy",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-10-3",
          "chem-10-4",
          "chem-19-3",
          "chem-21-1"
        ],
        "searchTerms": [
          "Explain **three-center two-electron ($\\mathrm{3c\\text{–}2e}$)** banana bridging bonds in diborane ($\\ce{B2H6}$) and why boron forms covalent network/cluster solids ($\\ce{B12}$ icosahedra) rather than simple $\\ce{B^{3+}}$ salts.",
          "Write acid–base and Lewis-adduct reactions of boric acid ($\\ce{B(OH)3 + 2 H2O <=> [B(OH)4]^- + H3O^+}$) and borax.",
          "Balance the **Bayer purification** and **Hall–Héroult electrolytic smelting** of $\\ce{Al2O3}$ dissolved in molten cryolite ($\\ce{Na3AlF6}$).",
          "1. Diborane 3c–2e Bridging & Hall–Héroult Electrolysis",
          "Hall–Héroult Overall Cell Reaction",
          "Boric Acid Lewis Acidity & Hall–Héroult Energy Stoichiometry"
        ]
      },
      {
        "id": "chem-21-3",
        "chapterNumber": 21,
        "sectionCode": "21.3",
        "title": "Group 14: Carbon Allotropes, Silicates & Zeolites, and the Inert-Pair Effect",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-11-6",
          "chem-12-5",
          "chem-21-2"
        ],
        "searchTerms": [
          "Contrast the bonding, hybridization, and conductivity of **diamond** ($sp^3$ 3D network), **graphite** ($sp^2$ delocalized sheets), **fullerenes ($\\ce{C60}$)**, **carbon nanotubes**, and **graphene**.",
          "Classify **silicate** architectures by corner-shared $\\ce{SiO4^{4-}}$ oxygen vertices (orthosilicates, pyroxene chains, amphibole ribbons, mica sheets, 3D quartz/aluminosilicate **zeolites**).",
          "Explain the **inert-pair effect** ($ns^2$ stabilization due to relativistic contraction and poor $d/f$ shielding) making $+2$ dominate over $+4$ in $\\ce{Pb}$ ($\\ce{PbO2}$ strong oxidant) and $+1$ over $+3$ in $\\ce{Tl}$.",
          "1. Silicate Dimensionality, CO2 vs. SiO2, and the Inert-Pair Effect",
          "Silicate Sharing Stoichiometry",
          "Determining Silicate Formula & Lead-Acid Redox Thermodynamics"
        ]
      }
    ]
  },
  {
    "number": 22,
    "title": "Chemistry of the Main-Group Elements II: Groups 18, 17, 16, 15, and Hydrogen",
    "subtitle": "Hydrogen isotopes and hydrides with Group 18 noble-gas fluorides, halogen redox/interhalogens and oxoacids, oxygen/sulfur allotropes and the Contact process, and nitrogen/phosphorus Haber–Ostwald cycles.",
    "sections": [
      {
        "id": "chem-22-1",
        "chapterNumber": 22,
        "sectionCode": "22.1",
        "title": "Hydrogen, Hydride Classes, and Group 18 Noble-Gas Chemistry",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-10-4",
          "chem-10-5",
          "chem-11-5"
        ],
        "searchTerms": [
          "Classify binary hydrides into **ionic/saline** ($\\ce{NaH, CaH2}$), **covalent molecular** ($\\ce{CH4, NH3, HCl}$), and **metallic/interstitial** ($\\ce{PdH_x}$), plus track kinetic isotope effects ($\\ce{^1H, ^2H\\;(D), ^3H\\;(T)}$).",
          "Compare industrial hydrogen synthesis via steam methane reforming ($\\ce{CH4 + H2O -> CO + 3 H2}$) and water-gas shift.",
          "Predict VSEPR shapes and oxidizing behavior of **noble-gas compounds** ($\\ce{XeF2}$ linear, $\\ce{XeF4}$ square-planar, $\\ce{XeF6}$, $\\ce{XeO3}$ trigonal pyramidal).",
          "1. Hydride Reactivity & Xenon Fluoride/Oxide VSEPR Structures",
          "Saline Hydride Hydrolysis",
          "Xenon Hexafluoride Hydrolysis & Calcium Hydride Gas Yield"
        ]
      },
      {
        "id": "chem-22-2",
        "chapterNumber": 22,
        "sectionCode": "22.2",
        "title": "Group 17 (Halogens): Interhalogens, Redox Disproportionation, and Oxoacids",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-16-3",
          "chem-19-1"
        ],
        "searchTerms": [
          "Explain halogen physical states ($\\ce{F2, Cl2}$ gas; $\\ce{Br2}$ liquid; $\\ce{I2}$ solid), low $\\ce{F-F}$ bond enthalpy (lone-pair repulsion), and oxidizing order $\\ce{F2 > Cl2 > Br2 > I2}$.",
          "Predict disproportionation of $\\ce{Cl2, Br2, I2}$ in cold vs. hot aqueous $\\ce{OH^-}$ ($\\ce{ClO^-}$ bleach vs. $\\ce{ClO3^-}$).",
          "Apply VSEPR to **interhalogens** ($\\ce{ClF3}$, $\\ce{BrF5}$, $\\ce{IF7}$) and explain halogen **oxoacid** trends ($\\ce{HClO < HClO2 < HClO3 < HClO4}$).",
          "1. Halogen Oxidizing Power, Bleach Disproportionation & Interhalogens",
          "Halogen Bleach vs. Acid Hazard",
          "Chlorine Disproportionation Thermodynamics in Acid vs. Base"
        ]
      },
      {
        "id": "chem-22-3",
        "chapterNumber": 22,
        "sectionCode": "22.3",
        "title": "Group 16 (O, S) and Group 15 (N, P): Allotropes, Contact Process, and Nitrogen/Phosphorus Cycles",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-11-4",
          "chem-15-3",
          "chem-19-1"
        ],
        "searchTerms": [
          "Contrast $\\ce{O2}/\\ce{O3}$ photochemistry with sulfur catenation ($\\ce{S8}$ rings, plastic sulfur) and trace the industrial **Contact process** for $\\ce{H2SO4}$ manufacture ($\\ce{SO2 -> SO3 -> H2S2O7 -> H2SO4}$).",
          "Compare $\\ce{N#N}$ triple-bond kinetic inertness against white phosphorus ($\\ce{P4}$, strained $60^\\circ$ tetrahedron) and red/black phosphorus allotropes.",
          "Trace the **Haber–Bosch** ($\\ce{NH3}$) and **Ostwald** ($\\ce{NH3 -> NO -> NO2 -> HNO3}$) nitrogen cycles alongside **phosphoric acid / polyphosphate** chemistry.",
          "1. Contact Sulfuric Acid & Ostwald Nitric Acid Industrial Cycles",
          "Ostwald Ammonia Oxidation",
          "White Phosphorus (P4) Strain & Hypophosphorous Acid Basicity"
        ]
      }
    ]
  },
  {
    "number": 23,
    "title": "The Transition Elements",
    "subtitle": "d-block electron configurations and lanthanide contraction, oxidation-state Frost/Latimer trends, first-row vs. 4d/5d transition-metal metallurgy, paramagnetism, and organometallic 18-electron / Dewar–Chatt–Duncanson bonding.",
    "sections": [
      {
        "id": "chem-23-1",
        "chapterNumber": 23,
        "sectionCode": "23.1",
        "title": "Periodic Properties of Transition Metals, Lanthanide Contraction, and Oxidation States",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-9-1",
          "chem-9-3",
          "chem-9-4"
        ],
        "toolConnections": [
          {
            "pageId": "periodic-table",
            "label": "Periodic Table of the Elements",
            "context": "Inspect 3d/4d/5d electron configurations, atomic radii, and oxidation-state maxima."
          }
        ],
        "searchTerms": [
          "Write neutral and cationic **$d$-block electron configurations** correctly (removing $ns$ electrons BEFORE $(n-1)d$ electrons: $\\ce{Fe^{2+}} = [\\mathrm{Ar}]3d^6$).",
          "Explain why $4d$ and $5d$ metals ($\\ce{Zr/Hf}$, $\\ce{Nb/Ta}$, $\\ce{Mo/W}$) share nearly identical atomic radii and unusually high densities via the **lanthanide contraction**.",
          "Rationalize the rise and fall of maximum oxidation states across the $3d$ series ($\\ce{Sc(+3) -> Mn(+7) -> Zn(+2)}$) and why high oxidation states are more stable in $4d/5d$ congeners ($\\ce{MnO4^-}$ vs. $\\ce{ReO4^-}$).",
          "1. d-Block Ionization Order, Lanthanide Contraction & Spin-Only Magnetism",
          "Spin-Only Magnetic Moment",
          "3d Cation Configurations, Spin-Only Moments & Zr/Hf Twin Behavior",
          "Periodic Table of the Elements"
        ]
      },
      {
        "id": "chem-23-2",
        "chapterNumber": 23,
        "sectionCode": "23.2",
        "title": "First-Row Transition Elements, Metallurgy, and Latimer/Frost Redox Chemistry",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-19-1",
          "chem-23-1"
        ],
        "searchTerms": [
          "Outline **iron/steel metallurgy** (blast-furnace $\\ce{CO}$ reduction of hematite $\\ce{Fe2O3}$, limestone slagging) and **copper/chromium** refining.",
          "Interpret **Frost diagrams** ($nE^\\circ$ vs. oxidation state $N$): identify thermodynamically unstable states prone to **disproportionation** (peaks) vs. favored states (troughs) and strong oxidants (steep positive right slopes).",
          "Write key redox reactions of $\\ce{CrO4^{2-}}/\\ce{Cr2O7^{2-}}$ (pH-dependent dimerization) and $\\ce{MnO4^-}$ across acidic, neutral, and basic media.",
          "1. Blast-Furnace Iron, Chromate/Dichromate & Frost Diagrams",
          "Frost Diagram Slope Identity",
          "pH-Controlled Permanganate Reduction & Frost Slope Analysis"
        ]
      },
      {
        "id": "chem-23-3",
        "chapterNumber": 23,
        "sectionCode": "23.3",
        "title": "Transition-Metal Catalysis and Organometallic Bonding: 18-Electron Rule & Backbonding",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-11-4",
          "chem-23-1"
        ],
        "toolConnections": [
          {
            "pageId": "dewar-chatt-duncanson",
            "label": "Dewar–Chatt–Duncanson (η2-Alkene) Model",
            "context": "Visualize π→dσ donation and dπ→π* alkene backbonding lengthening the C=C bond."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "3-4",
            "sectionCode": "3.4",
            "label": "Two-State Orbital Diagonalization",
            "context": "Model synergistic ligand-to-metal σ-donation and metal-to-ligand π*-backbonding."
          }
        ],
        "searchTerms": [
          "Apply the **18-electron rule** to predict stable organometallic carbonyl/alkene complexes ($\\ce{Ni(CO)4}$, $\\ce{Fe(CO)5}$, $\\ce{Cr(CO)6}$, ferrocene $\\ce{Fe(\\eta^5-C5H5)2}$).",
          "Explain **Dewar–Chatt–Duncanson** $\\pi$-acceptor backbonding ($M\\;d_\\pi \\to \\pi^*_{\\ce{CO}}\\text{ or }\\pi^*_{\\ce{C=C}}$) from $\\mathrm{IR}$ stretching shifts $\\nu(\\ce{CO})$ and $\\ce{C=C}$ bond lengthening.",
          "Trace key steps of homogeneous catalytic cycles (**oxidative addition**, **migratory insertion**, **reductive elimination**).",
          "1. 18-Electron Counting & Dewar–Chatt–Duncanson Synergism",
          "Neutral-Counting 18-Electron Sum",
          "18-Electron Rule & Isoelectronic Metal Carbonyl ν(CO) Trend",
          "Dewar–Chatt–Duncanson (η2-Alkene) Model",
          "Two-State Orbital Diagonalization"
        ]
      }
    ]
  },
  {
    "number": 24,
    "title": "Complex Ions and Coordination Compounds",
    "subtitle": "Werner coordination theory, ligand denticity, chelate effect, and geometric/optical isomerism; Crystal Field Theory (O_h, T_d, D_4h), CFSE, high/low spin states, Jahn–Teller distortions, d–d colors, and HSAB substitution kinetics.",
    "sections": [
      {
        "id": "chem-24-1",
        "chapterNumber": 24,
        "sectionCode": "24.1",
        "title": "Werner’s Coordination Theory, Ligands, Chelate Effect, and Isomerism",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-10-5",
          "chem-18-3",
          "chem-23-1"
        ],
        "searchTerms": [
          "Distinguish primary valence (**oxidation state**) from secondary valence (**coordination number** $\\mathrm{CN}$) and write/name IUPAC coordination formulas.",
          "Classify monodentate, bidentate ($\\ce{en}$, $\\ce{ox^{2-}}$), and hexadentate ($\\ce{EDTA^{4-}}$) ligands, and explain the entropically driven **chelate effect** ($\\Delta_{\\mathrm{r}} S^\\circ > 0$).",
          "Identify **structural isomers** (ionization, hydrate, linkage, coordination) and **stereoisomers** (cis/trans, fac/mer, and chiral $\\Lambda/\\Delta$ optical enantiomers).",
          "1. Coordination Geometry, Chelate Entropy & Stereoisomerism",
          "Chelate Entropy Advantage",
          "Werner Precipitation Titration & Isomer Counting in [Co(en)2Cl2]+"
        ]
      },
      {
        "id": "chem-24-2",
        "chapterNumber": 24,
        "sectionCode": "24.2",
        "title": "Crystal Field Theory: Octahedral/Tetrahedral/Square-Planar Splitting, CFSE, and Spin States",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-8-5",
          "chem-8-6",
          "chem-23-1",
          "chem-24-1"
        ],
        "toolConnections": [
          {
            "pageId": "crystal-field",
            "label": "Crystal Field Splitting & Spin-State Explorer",
            "context": "Inspect d-orbital energy diagrams across Oh, Td, and D4h, spin pairing, and magnetic moments."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "11-2",
            "sectionCode": "11.2",
            "label": "Rotated d-Orbital Tensors",
            "context": "Transform quadratic d-orbital harmonics under octahedral and tetrahedral ligand fields."
          }
        ],
        "searchTerms": [
          "Derive $O_h$ ($t_{2g} = -\\dfrac{2}{5}\\Delta_o$, $e_g = +\\dfrac{3}{5}\\Delta_o$) and inverted $T_d$ ($\\Delta_t \\approx \\dfrac{4}{9}\\Delta_o$) crystal-field splittings from axial vs. diagonal orbital lobes, preserving the **barycenter**.",
          "Compute **Crystal Field Stabilization Energy ($\\mathrm{CFSE}$)** and compare $\\Delta_o$ vs. spin-pairing energy $P$ to predict **high-spin** vs. **low-spin** configurations for $d^4\\text{–}d^7$ octahedral complexes.",
          "Use the **spectrochemical series** ($\\ce{I^- < Br^- < Cl^- < F^- < H2O < NH3 < en < CN^- < CO}$) alongside $4d/5d$ metal trends ($\\Delta_o$ increases $\\sim 50\\%$ down a group) and square-planar $D_{4h}$ splitting.",
          "1. Barycenter Conservation, CFSE & High-Spin vs. Low-Spin Switching",
          "Octahedral CFSE",
          "CFSE, Unpaired Spins, and Spin-Only Moment of [Fe(H2O)6]2+ vs. [Fe(CN)6]4−",
          "Crystal Field Splitting & Spin-State Explorer",
          "Rotated d-Orbital Tensors"
        ]
      },
      {
        "id": "chem-24-3",
        "chapterNumber": 24,
        "sectionCode": "24.3",
        "title": "Color, Jahn–Teller Distortions, HSAB Bonding, and Substitution Reactivity",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-24-2"
        ],
        "toolConnections": [
          {
            "pageId": "crystal-field",
            "label": "Crystal Field Splitting & Spin-State Explorer",
            "context": "Convert λ_max absorption wavelengths directly into Δ_o and complementary observed colors."
          },
          {
            "pageId": "hsab",
            "label": "Hard & Soft Acids and Bases (HSAB)",
            "context": "Quantify metal–ligand hardness matching and frontier-orbital vs. charge control."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "10-4",
            "sectionCode": "10.4",
            "label": "Klopman–Salem Perturbation Bounds",
            "context": "Split Lewis acid–base stabilization into hard electrostatic vs. soft frontier terms."
          }
        ],
        "searchTerms": [
          "Convert $\\mathrm{UV\\text{–}Vis}$ $d\\text{–}d$ absorption peak $\\lambda_{\\max}$ into crystal-field splitting $\\Delta_o = \\dfrac{N_A h c}{\\lambda_{\\max}}$ and predict **complementary color** using the color wheel.",
          "Predict **Jahn–Teller tetragonal elongation** whenever an octahedral $e_g$ level is unequally occupied (especially $d^9$ $\\ce{Cu^{2+}}$, high-spin $d^4$, low-spin $d^7$).",
          "Connect **HSAB** matching and CFSE barriers to kinetic **lability vs. inertness** (e.g., inert $d^3$ $\\ce{Cr^{3+}}$ and low-spin $d^6$ $\\ce{Co^{3+}}$ vs. labile $d^9$ $\\ce{Cu^{2+}}$).",
          "1. Complementary Color Wheel, Jahn–Teller Elongation & Inertness",
          "Spectroscopic Crystal-Field Splitting",
          "Extracting Δ_o from [Ti(H2O)6]3+ Absorption & Jahn–Teller in Cu2+",
          "Crystal Field Splitting & Spin-State Explorer",
          "Hard & Soft Acids and Bases (HSAB)",
          "Klopman–Salem Perturbation Bounds"
        ]
      }
    ]
  },
  {
    "number": 25,
    "title": "Nuclear Chemistry",
    "subtitle": "Radioactive decay modes (α, β−, β+, electron capture, γ) and the N/Z band of stability, first-order radiometric kinetics and carbon-14 dating, mass defect ΔE = Δmc², binding energy per nucleon, nuclear fission, and fusion.",
    "sections": [
      {
        "id": "chem-25-1",
        "chapterNumber": 25,
        "sectionCode": "25.1",
        "title": "Radioactive Decay Modes, Balanced Nuclear Equations, and the Band of Stability",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-2-3",
          "chem-2-4"
        ],
        "searchTerms": [
          "Balance nuclear reactions by conserving **mass number** $A$ (top) and **nuclear charge/atomic number** $Z$ (bottom) across $\\alpha$ ($\\ce{^4_2He}$), $\\beta^-$ ($\\ce{^0_{-1}e}$), $\\beta^+$ ($\\ce{^0_{+1}e}$), electron capture ($\\mathrm{EC}$), and $\\gamma$ emission.",
          "Predict decay mode from the **neutron-to-proton ratio ($N/Z$)** relative to the **belt of stability** (ideal $N/Z \\approx 1.0$ up to $Z=20$, rising smoothly to $N/Z \\approx 1.5$ near $\\ce{^{208}_{82}Pb}$).",
          "Recognize **magic numbers** ($2, 8, 20, 28, 50, 82, 126$) and transmutation reactions.",
          "1. Five Fundamental Decay Modes & Belt of Stability Diagnostics",
          "Conservation in Nuclear Equations",
          "Balancing Uranium-238 Decay Steps & Predicting Nuclides’ Decay Modes"
        ]
      },
      {
        "id": "chem-25-2",
        "chapterNumber": 25,
        "sectionCode": "25.2",
        "title": "Kinetics of Radioactive Decay, Half-Life, and Radiometric Dating",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-20-2",
          "chem-25-1"
        ],
        "mathConnections": [
          {
            "sectionId": "9-1",
            "sectionCode": "9.1",
            "label": "First-Order Exponential Decay ODE",
            "context": "Solve dN/dt = −λN to derive radiometric age equations and activity decay."
          }
        ],
        "searchTerms": [
          "Apply first-order nuclear decay kinetics $N_t = N_0 e^{-\\lambda t}$, **activity** $A_t = \\lambda N_t$ (in $\\mathrm{Bq} = \\mathrm{s^{-1}}$ or $\\mathrm{Ci}$), and $t_{1/2} = \\dfrac{\\ln 2}{\\lambda}$.",
          "Compute archaeological ages using **carbon-$14$ dating** ($t_{1/2} = 5730\\;\\mathrm{yr}$) and geological ages via $\\ce{^{238}U -> ^{206}Pb}$ ($t_{1/2} = 4.47\\times 10^9\\;\\mathrm{yr}$).",
          "Recognize why nuclear decay constants $\\lambda$ are strictly independent of temperature, pressure, and chemical bonding.",
          "1. Activity Equations & Geological U–Pb Age Formula",
          "Radiometric Decay & Age",
          "Carbon-14 Archaeological Age & Zircon U–Pb Rock Dating",
          "First-Order Exponential Decay ODE"
        ]
      },
      {
        "id": "chem-25-3",
        "chapterNumber": 25,
        "sectionCode": "25.3",
        "title": "Nuclear Energetics: Mass Defect, Binding Energy per Nucleon, Fission, and Fusion",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-2-5",
          "chem-25-1"
        ],
        "searchTerms": [
          "Calculate **mass defect** $\\Delta m = Z m_{\\ce{^1H}} + N m_n - m_{\\text{atom}}$ and **nuclear binding energy** $\\Delta E = \\Delta m c^2$ ($1\\;\\mathrm{u} = 931.494\\;\\mathrm{MeV}$).",
          "Explain why **binding energy per nucleon** ($\\mathrm{BE}/A$) peaks near $\\ce{^{56}Fe}$ ($8.79\\;\\mathrm{MeV}$), making both **fission** of heavy nuclei ($A > 200$) and **fusion** of light nuclei ($A < 10$) strongly exothermic.",
          "Understand critical mass, neutron moderation/control rods in fission reactors, and magnetic/inertial confinement challenges in $\\mathrm{D\\text{–}T}$ fusion.",
          "1. Einstein Mass–Energy Equivalence & Binding Energy Curve",
          "Mass–Energy Conversion",
          "Binding Energy per Nucleon of Helium-4 & D–T Fusion Energy Release"
        ]
      }
    ]
  },
  {
    "number": 26,
    "title": "Structure of Organic Compounds",
    "subtitle": "Alkanes, IUPAC nomenclature, and Newman/chair conformational & anomeric stereoelectronics; chirality, CIP (R)/(S) stereocenters, and (E)/(Z) alkenes; unsaturated hydrocarbons, aromaticity, and organic functional groups.",
    "sections": [
      {
        "id": "chem-26-1",
        "chapterNumber": 26,
        "sectionCode": "26.1",
        "title": "Alkanes, IUPAC Nomenclature, and Conformational / Anomeric Analysis",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-10-5",
          "chem-11-1"
        ],
        "searchTerms": [
          "Apply systematic **IUPAC nomenclature** to branched alkanes, cycloalkanes, and haloalkanes.",
          "Analyze torsional/steric strain in **Newman projections** (staggered anti vs. gauche vs. eclipsed butane) and **chair cyclohexanes** (axial vs. equatorial $1,3$-diaxial $A$-values).",
          "Explain the **anomeric effect** ($n_{\\mathrm{O}} \\to \\sigma^*_{\\mathrm{C-X}}$ hyperconjugation) stabilizing axial electronegative substituents adjacent to ring oxygen in pyranose sugars.",
          "1. Newman Gauche Strain, Chair Flip & Stereoelectronic Anomeric Effect",
          "Chair Conformational Equilibrium",
          "Chair Conformational Equilibrium of cis- vs. trans-1-tert-Butyl-4-methylcyclohexane"
        ]
      },
      {
        "id": "chem-26-2",
        "chapterNumber": 26,
        "sectionCode": "26.2",
        "title": "Stereochemistry: Chirality, CIP (R)/(S) Configurations, Meso Compounds, and (E)/(Z) Alkenes",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-10-5",
          "chem-26-1"
        ],
        "toolConnections": [
          {
            "pageId": "molecular-geometry",
            "label": "Molecular Geometry & Dipole Explorer",
            "context": "Verify presence or absence of mirror planes σ and inversion centers i in 3D structures."
          }
        ],
        "searchTerms": [
          "Determine molecular **chirality** by testing for improper symmetry planes/inversion ($S_n, \\sigma, i$) and distinguish **enantiomers**, **diastereomers**, and **meso** isomers.",
          "Assign **Cahn–Ingold–Prelog (CIP) $(R)/(S)$** absolute configurations at chiral tetrahedral centers and **$(E)/(Z)$** across alkenes.",
          "Calculate **optical purity / enantiomeric excess ($\\mathrm{ee}$)** from specific rotations $[\\alpha]$.",
          "1. CIP Priority Rules & Enantiomeric Excess",
          "Enantiomeric Excess (ee)",
          "CIP (R)/(S), Tartaric Acid Meso Symmetry & Optical Purity",
          "Molecular Geometry & Dipole Explorer"
        ]
      },
      {
        "id": "chem-26-3",
        "chapterNumber": 26,
        "sectionCode": "26.3",
        "title": "Alkenes, Alkynes, Aromatic Hydrocarbons, and Organic Functional Groups",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-11-2",
          "chem-11-6",
          "chem-26-2"
        ],
        "toolConnections": [
          {
            "pageId": "huckel-mo",
            "label": "Hückel Molecular Orbital Explorer",
            "context": "Analyze benzene, naphthalene, and heterocyclic aromatic pi systems."
          },
          {
            "pageId": "morse-oscillator",
            "label": "Morse Potential & Anharmonic Oscillator",
            "context": "Connect functional-group C=O, O–H, and C–H bond stiffness to diagnostic IR frequencies."
          }
        ],
        "searchTerms": [
          "Compute **degree of unsaturation ($\\mathrm{DoU}$ / $\\mathrm{IHD}$)** $= C + 1 - \\dfrac{H + X - N}{2}$ to deduce rings + $\\pi$ bonds directly from molecular formula.",
          "Identify and name the major **organic functional groups** (alcohols, ethers, aldehydes, ketones, carboxylic acids, esters, amides, amines, nitriles, arenes).",
          "Connect functional-group $\\mathrm{IR}$ stretching frequencies ($\\tilde{\\nu} = \\dfrac{1}{2\\pi c}\\sqrt{\\dfrac{k}{\\mu}}$) and NMR chemical shifts to structural elucidation.",
          "1. Index of Hydrogen Deficiency (DoU) & Functional-Group IR Benchmarks",
          "Degree of Unsaturation (DoU)",
          "Degree of Unsaturation & Functional Group Identification in Aspirin / Acetaminophen",
          "Hückel Molecular Orbital Explorer",
          "Morse Potential & Anharmonic Oscillator"
        ]
      }
    ]
  },
  {
    "number": 27,
    "title": "Reactions of Organic Compounds",
    "subtitle": "Nucleophilic substitution and elimination (S_N1, S_N2, E1, E2) with Hammett linear free-energy relationships, alkene/aromatic addition and substitution, carbonyl addition/Felkin–Anh stereocontrol, and polymerization.",
    "sections": [
      {
        "id": "chem-27-1",
        "chapterNumber": 27,
        "sectionCode": "27.1",
        "title": "Substitution & Elimination Mechanisms (SN2, SN1, E2, E1) and Hammett LFER",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-20-3",
          "chem-26-2"
        ],
        "mathConnections": [
          {
            "sectionId": "16-4",
            "sectionCode": "16.4",
            "label": "Linear Free-Energy Regression",
            "context": "Extract Hammett reaction susceptibility ρ from linear log(k_X/k_H) vs. σ plots."
          }
        ],
        "searchTerms": [
          "Predict $\\mathrm{S_N2}$ (concerted backside inversion, $r = k[\\ce{RX}][\\ce{Nu}]$, $1^\\circ > 2^\\circ \\gg 3^\\circ$, polar aprotic solvents) vs. $\\mathrm{S_N1}$ (carbocation intermediate, racemization, $3^\\circ > 2^\\circ \\gg 1^\\circ$, polar protic solvents).",
          "Forecast **Zaitsev** vs. **Hofmann** elimination products ($\\mathrm{E2}$ anti-periplanar geometry; $\\mathrm{E1}$ carbocation rearrangement).",
          "Interpret **Hammett linear free-energy relationships** $\\log_{10}\\!\\left(\\dfrac{k_X}{k_H}\\right) = \\rho\\sigma$ to diagnose transition-state charge development.",
          "1. Four-Way SN2/SN1/E2/E1 Matrix & Hammett Electronic Probes",
          "Hammett Linear Free-Energy Equation",
          "Predicting SN2 Stereochemistry & Diagnosing Mechanism via Hammett ρ",
          "Linear Free-Energy Regression"
        ]
      },
      {
        "id": "chem-27-2",
        "chapterNumber": 27,
        "sectionCode": "27.2",
        "title": "Alkene Addition, Electrophilic Aromatic Substitution, and Carbonyl Chemistry (Felkin–Anh)",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-26-3",
          "chem-27-1"
        ],
        "searchTerms": [
          "Predict regio- and stereoselectivity in alkene additions (**Markovnikov** $\\ce{HX}/\\ce{H3O^+}$ via stable carbocations vs. **anti-Markovnikov** hydroboration–oxidation $\\ce{BH3/H2O2, OH^-}$).",
          "Classify **ortho/para-directing** activating/halogen substituents vs. **meta-directing** deactivators in **electrophilic aromatic substitution (EAS)**.",
          "Contrast nucleophilic **addition** to aldehydes/ketones (including **Felkin–Anh** $1,2$-asymmetric induction along the Bürgi–Dunitz trajectory) against nucleophilic **acyl substitution** of esters, acid chlorides, and amides.",
          "1. Markovnikov/EAS Directing Rules & Felkin–Anh Carbonyl Control",
          "Acyl Derivative Reactivity Order",
          "EAS Synthesis Design & Acyl Reactivity Ladder"
        ]
      },
      {
        "id": "chem-27-3",
        "chapterNumber": 27,
        "sectionCode": "27.3",
        "title": "Polymerization Chemistry (Step-Growth vs. Chain-Growth) and Pericyclic Selection Rules",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-11-6",
          "chem-27-2"
        ],
        "toolConnections": [
          {
            "pageId": "huckel-mo",
            "label": "Hückel Molecular Orbital Explorer",
            "context": "Relate conjugated pi HOMO/LUMO nodal phases to thermal vs. photochemical cycloadditions."
          }
        ],
        "searchTerms": [
          "Contrast **step-growth (condensation) polymerization** (nylon-$6,6$, PET polyester, Carothers $\\overline{X}_n = \\dfrac{1}{1-p}$) against **chain-growth (addition) polymerization** (polyethylene, polystyrene, radical/anionic/Ziegler–Natta initiation–propagation–termination).",
          "Predict physical crystallinity and glass-transition behavior ($T_g$, $T_m$) in HDPE vs. LDPE and tacticity (isotactic, syndiotactic, atactic polypropylene).",
          "Apply **Woodward–Hoffmann / Hückel–Möbius** $(4n+2)$ orbital symmetry rules to thermal vs. photochemical electrocyclizations and $[4+2]$ **Diels–Alder** cycloadditions.",
          "1. Carothers Step-Growth Equation & Pericyclic Orbital Rules",
          "Carothers Step-Growth Degree of Polymerization",
          "Nylon-6,6 Carothers Molar Mass & Thermal vs. Photochemical Cyclization",
          "Hückel Molecular Orbital Explorer"
        ]
      }
    ]
  },
  {
    "number": 28,
    "title": "Chemistry of the Living State",
    "subtitle": "Amino acids, zwitterionic isoelectric points pI and peptide bonds, protein secondary/tertiary folding, Michaelis–Menten enzyme catalysis, carbohydrates, DNA/RNA hydrogen-bonded base pairing, lipids, and ATP bioenergetics.",
    "sections": [
      {
        "id": "chem-28-1",
        "chapterNumber": 28,
        "sectionCode": "28.1",
        "title": "Amino Acids, Zwitterions, Isoelectric Point (pI), and Peptide Structure",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-16-3",
          "chem-26-2"
        ],
        "toolConnections": [
          {
            "pageId": "speciation-equilibria",
            "label": "Polyprotic Speciation & Bjerrum Diagrams",
            "context": "Visualize cationic, zwitterionic, and anionic amino acid fractions across pH 1–13."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "16-1",
            "sectionCode": "16.1",
            "label": "Normalized Speciation Fractions",
            "context": "Locate the maximum neutral zwitterion fraction at pI = (pK_a1 + pK_a2)/2."
          }
        ],
        "searchTerms": [
          "Represent $\\alpha$-amino acids ($\\mathrm{L}$-configuration, mostly $(S)$) as dipolar **zwitterions** ($\\ce{H3N^+-CHR-COO^-}$) near neutral $\\mathrm{pH}$ and explain their salt-like high melting points.",
          "Calculate the **isoelectric point ($\\mathrm{p}I$)** for neutral amino acids ($\\mathrm{p}I = \\dfrac{\\mathrm{p}K_{a1} + \\mathrm{p}K_{a2}}{2}$) and acidic/basic side-chain amino acids (averaging the two $\\mathrm{p}K_a$ values flanking the neutral zwitterion).",
          "Draw planar resonance-stabilized **peptide (amide) bonds** ($\\sim 40\\%$ $\\ce{C=N}$ double-bond character) linking N-terminus to C-terminus.",
          "1. Zwitterionic Speciation, pI Selection & Peptide Bond Planarity",
          "Isoelectric Point Formula",
          "Isoelectric Points of Alanine, Glutamic Acid, and Lysine & Electrophoresis Direction",
          "Polyprotic Speciation & Bjerrum Diagrams",
          "Normalized Speciation Fractions"
        ]
      },
      {
        "id": "chem-28-2",
        "chapterNumber": 28,
        "sectionCode": "28.2",
        "title": "Protein Folding, Enzyme Catalysis (Michaelis–Menten), and Carbohydrates",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "chem-20-3",
          "chem-26-1",
          "chem-28-1"
        ],
        "toolConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics & Iodine Clock",
            "context": "Analyze catalytic transition-state lowering and saturation kinetics."
          }
        ],
        "searchTerms": [
          "Distinguish **primary** (sequence), **secondary** ($\\alpha$-helix, $\\beta$-sheet hydrogen bonding), **tertiary** (hydrophobic collapse, disulfide, salt bridges), and **quaternary** (hemoglobin $\\alpha_2\\beta_2$ cooperativity) protein hierarchy.",
          "Quantify enzyme **turnover number** ($k_{\\mathrm{cat}}$), **catalytic efficiency** ($\\dfrac{k_{\\mathrm{cat}}}{K_M}$), and **Lineweaver–Burk** inhibition patterns (competitive vs. uncompetitive vs. noncompetitive).",
          "Classify **monosaccharides** ($\\mathrm{D}$-glucose pyranose $\\alpha/\\beta$ anomers, **mutarotation**) and glycosidic linkages in **starch/glycogen** ($\\alpha$-1,4) vs. **cellulose** ($\\beta$-1,4).",
          "1. Lineweaver–Burk Enzyme Diagnostics & Glycosidic Linkages",
          "Lineweaver–Burk Double Reciprocal",
          "Catalytic Efficiency & Competitive Inhibition of an Enzyme",
          "Chemical Kinetics & Iodine Clock"
        ]
      },
      {
        "id": "chem-28-3",
        "chapterNumber": 28,
        "sectionCode": "28.3",
        "title": "Nucleic Acids (DNA/RNA), Lipids, and ATP-Coupled Bioenergetics",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "chem-13-3",
          "chem-28-2"
        ],
        "mathConnections": [
          {
            "sectionId": "16-3",
            "sectionCode": "16.3",
            "label": "Boltzmann Thermodynamic Coupling",
            "context": "Quantify coupled biochemical equilibrium ratios via ΔG°′ = −RT ln K′."
          }
        ],
        "searchTerms": [
          "Contrast $\\ce{DNA}$ ($2'$-deoxyribose, $\\ce{A=T}$ $2\\;\\mathrm{H}$-bonds, $\\ce{G#C}$ $3\\;\\mathrm{H}$-bonds, antiparallel double helix) with $\\ce{RNA}$ (ribose $2'$-$\\ce{OH}$, uracil $\\ce{U}$) and apply **Chargaff's base-pairing rules**.",
          "Relate **lipid** structure (saturated vs. *cis*-unsaturated triglycerides, amphipathic **phospholipid bilayers**, steroids) to melting point and membrane fluidity.",
          "Quantify how phosphoanhydride $\\ce{ATP}$ hydrolysis ($\\Delta_{\\mathrm{r}} G^{\\circ\\prime} = -30.5\\;\\mathrm{kJ\\cdot mol^{-1}}$) drives thermodynamically uphill metabolism and cellular proton gradients ($\\Delta\\tilde{\\mu}_{\\ce{H^+}}$).",
          "1. Watson–Crick Complementarity, Melting Tm & Bioenergetic ATP Coupling",
          "Chargaff DNA Base Pairing",
          "Cellular Phosphorylation Free Energy",
          "Chargaff Base Composition, Melting Point & Cellular ATP Phosphorylation Potential",
          "Boltzmann Thermodynamic Coupling"
        ]
      }
    ]
  }
];

export const ALL_CHEM_SECTION_SUMMARIES: ChemSectionSummary[] = CHEM_CHAPTER_INDEX.flatMap(
  (chapter) => chapter.sections
);

export function getChemSectionSummaryById(id: string): ChemSectionSummary | undefined {
  return ALL_CHEM_SECTION_SUMMARIES.find((sec) => sec.id === id);
}

export function getChemChapterSummary(chapterNumber: number): ChemChapterSummary | undefined {
  return CHEM_CHAPTER_INDEX.find((ch) => ch.number === chapterNumber);
}

const chapterCache = new Map<number, ChemChapterGroup>();
const inflightLoads = new Map<number, Promise<ChemChapterGroup>>();

async function importChapterModule(chapterNumber: number): Promise<ChemChapterGroup> {
  switch (chapterNumber) {
    case 1:
      return (await import("./chemistryLectures/ch01")).default;
    case 2:
      return (await import("./chemistryLectures/ch02")).default;
    case 3:
      return (await import("./chemistryLectures/ch03")).default;
    case 4:
      return (await import("./chemistryLectures/ch04")).default;
    case 5:
      return (await import("./chemistryLectures/ch05")).default;
    case 6:
      return (await import("./chemistryLectures/ch06")).default;
    case 7:
      return (await import("./chemistryLectures/ch07")).default;
    case 8:
      return (await import("./chemistryLectures/ch08")).default;
    case 9:
      return (await import("./chemistryLectures/ch09")).default;
    case 10:
      return (await import("./chemistryLectures/ch10")).default;
    case 11:
      return (await import("./chemistryLectures/ch11")).default;
    case 12:
      return (await import("./chemistryLectures/ch12")).default;
    case 13:
      return (await import("./chemistryLectures/ch13")).default;
    case 14:
      return (await import("./chemistryLectures/ch14")).default;
    case 15:
      return (await import("./chemistryLectures/ch15")).default;
    case 16:
      return (await import("./chemistryLectures/ch16")).default;
    case 17:
      return (await import("./chemistryLectures/ch17")).default;
    case 18:
      return (await import("./chemistryLectures/ch18")).default;
    case 19:
      return (await import("./chemistryLectures/ch19")).default;
    case 20:
      return (await import("./chemistryLectures/ch20")).default;
    case 21:
      return (await import("./chemistryLectures/ch21")).default;
    case 22:
      return (await import("./chemistryLectures/ch22")).default;
    case 23:
      return (await import("./chemistryLectures/ch23")).default;
    case 24:
      return (await import("./chemistryLectures/ch24")).default;
    case 25:
      return (await import("./chemistryLectures/ch25")).default;
    case 26:
      return (await import("./chemistryLectures/ch26")).default;
    case 27:
      return (await import("./chemistryLectures/ch27")).default;
    case 28:
      return (await import("./chemistryLectures/ch28")).default;
    default:
      throw new Error("Unknown chemistry chapter: " + chapterNumber);
  }
}

export function getCachedChemChapter(chapterNumber: number): ChemChapterGroup | undefined {
  return chapterCache.get(chapterNumber);
}

export async function loadChemChapter(chapterNumber: number): Promise<ChemChapterGroup> {
  const cached = chapterCache.get(chapterNumber);
  if (cached) return cached;

  const existing = inflightLoads.get(chapterNumber);
  if (existing) return existing;

  const promise = importChapterModule(chapterNumber)
    .then((chapter) => {
      chapterCache.set(chapterNumber, chapter);
      inflightLoads.delete(chapterNumber);
      return chapter;
    })
    .catch((err) => {
      inflightLoads.delete(chapterNumber);
      throw err;
    });

  inflightLoads.set(chapterNumber, promise);
  return promise;
}
