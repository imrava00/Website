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
          "Contrast J. J. Thomson's diffuse \"plum-pudding\" model against Ernest Rutherford's nuclear model using the Geiger-Marsden $\\alpha$-scattering experiment.",
          "Use Rutherford's scattering law ($N(\\theta) \\propto \\sin^{-4}(\\theta/2)$) and head-on Coulomb energy conservation to bound nuclear radius ($r_{\\mathrm{nuc}} \\sim 10^{-15}\\;\\mathrm{m}$ vs. $r_{\\mathrm{atom}} \\sim 10^{-10}\\;\\mathrm{m}$).",
          "Explain how Rutherford identified the **proton** and how James Chadwick ($1932$) discovered the **neutron** using elastic recoil kinematics.",
          "1. Rutherford-Geiger-Marsden Alpha Scattering and Nuclear Scale",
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
          "Locate **periods** ($1\\text{-}7$), **groups** ($1\\text{-}18$), **main-group** vs. **transition** vs. **inner-transition (lanthanide/actinide)** blocks, and **metals, metalloids, and nonmetals**.",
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
          "1. Exact Avogadro Constant and Mass-Mole-Entity Chains",
          "2. Molar Volume, Density, and Atomic-Scale Estimates",
          "Mole-Mass-Entity Bridge",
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
          "Name binary and polyatomic **ionic compounds** using Stock Roman numerals only when the cation exhibits multiple oxidation states.",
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
          "Apply introductory IUPAC **organic nomenclature** to straight-chain and simply branched alkanes ($\\mathrm{C_1\\text{-}C_{10}}$), primary alcohols (*-ol*), and carboxylic acids (*-oic acid*).",
          "1. Binary Acids, Oxoacid Ladders, and Acid Salts",
          "2. Introductory Organic Stems and Functional-Group Suffixes",
          "Oxoacid-Oxoanion Suffix Correspondence",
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
    "subtitle": "Statistical and thermodynamic entropy, the Second and Third Laws, Helmholtz and Gibbs energies, chemical potential and reaction equilibrium, Maxwell and Gibbs-Helmholtz relations, fugacity, and statistical partition functions.",
    "sections": [
      {
        "id": "chem-13-1",
        "chapterNumber": 13,
        "sectionCode": "13.1",
        "title": "Spontaneity, Boltzmann Entropy, and the Second Law of Thermodynamics",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-7-2",
          "chem-7-5",
          "chem-12-3"
        ],
        "mathConnections": [
          {
            "sectionId": "12-4",
            "sectionCode": "12.4",
            "label": "Stirling Asymptotics and Microstates",
            "context": "Apply ln N! ≈ N ln N − N to connect Boltzmann multiplicity W to molar entropy of mixing."
          },
          {
            "sectionId": "16-3",
            "sectionCode": "16.3",
            "label": "Maximum-Entropy Distributions",
            "context": "Connect microscopic state multiplicity to macroscopic thermodynamic probability and equilibrium."
          }
        ],
        "searchTerms": [
          "Distinguish **spontaneous** processes from **exothermic** processes and relate microscopic multiplicity $W$ to entropy via **Boltzmann's equation** $S = k_B \\ln W$.",
          "Derive the **Clausius definition** $dS = \\dfrac{\\delta q_{\\mathrm{rev}}}{T}$, Carnot engine efficiency $\\eta = 1 - \\dfrac{T_c}{T_h}$, and the **Clausius inequality** $dS \\ge \\dfrac{\\delta q}{T}$.",
          "Evaluate exact entropy changes $\\Delta S_{\\mathrm{sys}}$, $\\Delta S_{\\mathrm{surr}}$, and $\\Delta S_{\\mathrm{univ}}$ for ideal-gas heating, expansion, mixing, and phase transitions.",
          "Apply **Trouton's rule** and identify molecular causes (hydrogen bonding and vapor-phase association) of systematic deviations.",
          "1. Spontaneous Change and Boltzmann Statistical Entropy",
          "2. Thermodynamic Entropy, Carnot Efficiency, and the Clausius Inequality",
          "3. Calculating $\\Delta S$ for Heating, Expansion, Surroundings, and Phase Transitions",
          "Boltzmann Statistical Entropy",
          "Clausius Definition and Inequality",
          "Ideal-Gas Entropy Change",
          "Ideal Entropy of Mixing",
          "Second Law at Constant $T, P$",
          "Universe Entropy of Freezing Supercooled Water at $-10^\\circ\\mathrm{C}$ via a Reversible Path",
          "Simultaneous Heating and Compression of an Ideal Diatomic Gas ($\\ce{N2}$)",
          "Statistical Entropy of Mixing Ideal Gases via Stirling's Approximation",
          "Stirling Asymptotics and Microstates",
          "Maximum-Entropy Distributions"
        ]
      },
      {
        "id": "chem-13-2",
        "chapterNumber": 13,
        "sectionCode": "13.2",
        "title": "Gibbs and Helmholtz Energies, Maximum Work, and Spontaneity Crossovers",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-13-1"
        ],
        "toolConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Gibbs Free Energy and Equilibrium Well",
            "context": "Visualize G(ξ) reaction-extent curves and temperature-driven ΔG°(T) spontaneity crossovers."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-1",
            "sectionCode": "5.1",
            "label": "Partial Derivatives, Total Differentials, and Maxwell Relations",
            "context": "Relate thermodynamic potentials U, H, A, and G via Legendre transforms and exact differentials."
          }
        ],
        "searchTerms": [
          "Transform the Second Law into pure system potentials: **Helmholtz energy** $A = U - TS$ at constant $(T, V)$ and **Gibbs energy** $G = H - TS$ at constant $(T, P)$.",
          "Prove that $-\\Delta A_{T,V} = w_{\\max,\\mathrm{tot}}$ and $-\\Delta G_{T,P} = w_{\\max,\\text{non-}PV}$ (maximum electrical, chemical, or osmotic work).",
          "Classify the four $(\\Delta H, \\Delta S)$ sign quadrants and calculate spontaneity crossover temperatures $T_{\\mathrm{cross}} = \\dfrac{\\Delta H^\\circ}{\\Delta S^\\circ}$.",
          "Compute standard reaction Gibbs energies $\\Delta_{\\mathrm{r}} G^\\circ$ from both $\\Delta_f G^\\circ$ tables and $\\Delta_{\\mathrm{r}} H^\\circ - T\\Delta_{\\mathrm{r}} S^\\circ$, including biochemical $\\Delta_{\\mathrm{r}} G^{\\circ\\prime}$ conventions.",
          "1. Helmholtz ($A$) and Gibbs ($G$) Energies and Maximum Useful Work",
          "2. Four $(\\Delta H, \\Delta S)$ Sign Quadrants and Spontaneity Crossover Temperatures",
          "3. Standard Gibbs Energies of Formation ($\\Delta_f G^\\circ$) and Biochemical Standard States",
          "Helmholtz and Gibbs Energies",
          "Maximum Useful Work",
          "Crossover Temperature",
          "Standard Reaction Gibbs Energy",
          "Decomposition Temperature of Limestone ($\\ce{CaCO3}$)",
          "Maximum Electrical Work and Efficiency of a Hydrogen-Oxygen Fuel Cell",
          "Cross-Checking $\\Delta_{\\mathrm{r}} G^\\circ$ for Methane Combustion by Two Routes",
          "Gibbs Free Energy and Equilibrium Well",
          "Partial Derivatives, Total Differentials, and Maxwell Relations"
        ]
      },
      {
        "id": "chem-13-3",
        "chapterNumber": 13,
        "sectionCode": "13.3",
        "title": "Chemical Potential, Reaction Extent $\\xi$, and the Equilibrium Bridge $\\Delta_{\\mathrm{r}} G^\\circ = -RT\\ln K$",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-13-2"
        ],
        "toolConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Gibbs Free Energy and Equilibrium Well",
            "context": "Locate the exact minimum of G(ξ) where Δ_r G = 0 and Q = K_eq."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-2",
            "sectionCode": "5.2",
            "label": "Multivariable Chain Rule and Implicit Differentiation",
            "context": "Differentiate total Gibbs energy G(T, P, n_1, ..., n_k) with respect to reaction extent ξ."
          }
        ],
        "searchTerms": [
          "Define **chemical potential** $\\mu_i = \\left(\\dfrac{\\partial G}{\\partial n_i}\\right)_{T,P,n_{j\\ne i}}$ and assign dimensionless **activities** $a_i$ for ideal gases, dilute solutes, and pure condensed phases.",
          "Derive $\\Delta_{\\mathrm{r}} G \\equiv \\left(\\dfrac{\\partial G}{\\partial \\xi}\\right)_{T,P} = \\Delta_{\\mathrm{r}} G^\\circ + RT\\ln Q$ and explain why entropy of mixing places the minimum of $G(\\xi)$ strictly between pure reactants and pure products.",
          "Apply $\\Delta_{\\mathrm{r}} G^\\circ = -RT\\ln K$ to interconvert standard Gibbs energies and thermodynamic equilibrium constants $K$.",
          "Couple endergonic and exergonic reactions quantitatively via $\\Delta_{\\mathrm{r}} G^\\circ_{\\mathrm{net}} = \\Delta_{\\mathrm{r}} G^\\circ_1 + \\Delta_{\\mathrm{r}} G^\\circ_2 \\iff K_{\\mathrm{net}} = K_1 K_2$.",
          "1. Chemical Potential $\\mu_i$ and Standard-State Activity Definitions",
          "2. Reaction Extent $\\xi$, the Gibbs Energy Well $G(\\xi)$, and $\\Delta_{\\mathrm{r}} G^\\circ = -RT\\ln K$",
          "3. Reaction Coupling and Standard-State Conversion Between $K_p$ and $K_c$",
          "Chemical Potential and Activity",
          "Non-Standard Reaction Gibbs Energy",
          "Thermodynamic Equilibrium Constant",
          "Coupled Reactions",
          "Equilibrium Constant and Off-Equilibrium Direction in Haber Synthesis",
          "Locating the Exact Minimum of the Gibbs Curve $G(\\xi)$ for Gas Isomerization",
          "Biochemical Coupling of Glucose Phosphorylation to $\\ce{ATP}$ Hydrolysis",
          "Gibbs Free Energy and Equilibrium Well",
          "Multivariable Chain Rule and Implicit Differentiation"
        ]
      },
      {
        "id": "chem-13-4",
        "chapterNumber": 13,
        "sectionCode": "13.4",
        "title": "The Third Law of Thermodynamics, Absolute Entropies, and Residual Entropy",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-13-1"
        ],
        "mathConnections": [
          {
            "sectionId": "12-4",
            "sectionCode": "12.4",
            "label": "Stirling Asymptotics and Microstates",
            "context": "Quantify frozen orientational multiplicity W_0 in crystals to evaluate residual entropy S_0 = k_B ln W_0."
          }
        ],
        "searchTerms": [
          "State the **Third Law of Thermodynamics** and calculate absolute **Third-Law molar entropies** $S^\\circ(T)$ by summing Debye $T^3$, calorimetric $\\int \\dfrac{C_{P,m}}{T}\\,dT$, and phase-transition integrals.",
          "Predict and explain molecular trends in $S^\\circ$ across phase, molar mass, vibrational complexity, allotropic rigidity, and aqueous ionic **electrostriction**.",
          "Compute **residual entropy** $S_{\\mathrm{res}} = R\\ln\\Omega$ for orientationally disordered crystals ($\\ce{CO}$, $\\ce{N2O}$, $\\ce{CH3D}$) and derive **Pauling's residual entropy of hexagonal ice $I_h$** ($R\\ln\\dfrac{3}{2}$).",
          "1. The Third Law, Calorimetric Integration, and the Debye $T^3$ Extrapolation",
          "2. Molecular Trends in Standard Molar Entropy $S^\\circ$ and Reaction Entropy $\\Delta_{\\mathrm{r}} S^\\circ$",
          "3. Residual Entropy at $0\\;\\mathrm{K}$: Orientational Disorder in $\\ce{CO}$, $\\ce{N2O}$, and Ice $I_h$",
          "Third Law and Debye Extrapolation",
          "Reaction Standard Entropy",
          "Residual Entropy",
          "Third-Law Calorimetric Entropy of Argon at Its Normal Boiling Point ($87.30\\;\\mathrm{K}$)",
          "Pauling's Statistical Derivation of the Residual Entropy of Hexagonal Ice $I_h$",
          "Computing $\\Delta_{\\mathrm{r}} S^\\circ$ for Haber Synthesis and Ionic Hydration",
          "Stirling Asymptotics and Microstates"
        ]
      },
      {
        "id": "chem-13-5",
        "chapterNumber": 13,
        "sectionCode": "13.5",
        "title": "Fundamental Thermodynamic Equations, Maxwell Relations, and the Gibbs-Helmholtz Equation",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-13-2",
          "chem-13-3"
        ],
        "mathConnections": [
          {
            "sectionId": "5-1",
            "sectionCode": "5.1",
            "label": "Partial Derivatives, Total Differentials, and Maxwell Relations",
            "context": "Apply Clairaut mixed-partial symmetry to dU, dH, dA, and dG to generate the four Maxwell relations."
          },
          {
            "sectionId": "5-2",
            "sectionCode": "5.2",
            "label": "Multivariable Chain Rule and Implicit Differentiation",
            "context": "Differentiate Δ_r G°/T with respect to T to derive the Gibbs-Helmholtz and van ’t Hoff equations."
          }
        ],
        "searchTerms": [
          "Derive the four **fundamental thermodynamic equations** ($dU, dH, dA, dG$) and extract first-derivative identities such as $\\left(\\dfrac{\\partial G}{\\partial T}\\right)_P = -S$ and $\\left(\\dfrac{\\partial G}{\\partial P}\\right)_T = V$.",
          "Construct all four **Maxwell relations** from exactness of $U, H, A, G$ and derive the thermodynamic equation of state $\\pi_T = \\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = T\\left(\\dfrac{\\partial P}{\\partial T}\\right)_V - P$.",
          "Integrate $dG_m = V_m\\,dP$ for incompressible condensed phases vs. ideal gases to determine high-pressure phase transitions (such as graphite to diamond).",
          "Derive and apply the **Gibbs-Helmholtz equation** and the **van 't Hoff equation** to compute $\\Delta_{\\mathrm{r}} G^\\circ(T)$ and $K(T)$ across temperature changes.",
          "1. The Four Fundamental Equations and Natural Variables",
          "2. Pressure Dependence of Gibbs Energy in Condensed Phases vs. Gases",
          "3. The Gibbs-Helmholtz Equation and Thermodynamic Derivation of van ’t Hoff",
          "Fundamental Differential of $G$",
          "Gibbs and Helmholtz Maxwell Relations",
          "Gibbs-Helmholtz Equation",
          "van ’t Hoff Equation",
          "Minimum Pressure for Converting Graphite into Diamond at $298.15\\;\\mathrm{K}$",
          "Temperature Scaling of the Water-Gas Shift Reaction via Gibbs-Helmholtz",
          "Deriving the Internal Pressure $\\pi_T = \\left(\\dfrac{\\partial U}{\\partial V}\\right)_T$ from a Maxwell Relation",
          "Partial Derivatives, Total Differentials, and Maxwell Relations",
          "Multivariable Chain Rule and Implicit Differentiation"
        ]
      },
      {
        "id": "chem-13-6",
        "chapterNumber": 13,
        "sectionCode": "13.6",
        "title": "Real Gases, Fugacity, and Statistical Thermodynamics of Partition Functions",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-13-1",
          "chem-13-3",
          "chem-13-5"
        ],
        "mathConnections": [
          {
            "sectionId": "12-4",
            "sectionCode": "12.4",
            "label": "Stirling Asymptotics and Microstates",
            "context": "Apply Stirling’s formula to N! in Q = q^N / N! to derive the Sackur-Tetrode ideal-gas entropy."
          },
          {
            "sectionId": "16-3",
            "sectionCode": "16.3",
            "label": "Maximum-Entropy Distributions",
            "context": "Derive the canonical Boltzmann distribution p_i = g_i e^(-β ε_i) / q and canonical partition function."
          }
        ],
        "searchTerms": [
          "Define **fugacity** $f = \\phi P$ for real gases and evaluate the **fugacity coefficient** $\\phi$ from compressibility-factor integration $\\ln\\phi = \\int_0^P \\dfrac{Z - 1}{P'}\\,dP'$ and the virial approximation $\\ln\\phi \\approx \\dfrac{B(T)P}{RT}$.",
          "Define the **molecular canonical partition function** $q = \\sum_i g_i e^{-\\beta \\varepsilon_i}$ and derive macroscopic $U$, $A$, and $S$ from $Q = \\dfrac{q^N}{N!}$.",
          "Factorize $q = q_{\\mathrm{trans}} q_{\\mathrm{rot}} q_{\\mathrm{vib}} q_{\\mathrm{elec}}$ and calculate exact absolute entropies of monatomic ideal gases using the **Sackur-Tetrode equation**.",
          "Express the equilibrium constant $K(T)$ in terms of molecular partition functions and zero-point energy separation $\\Delta E_0$.",
          "1. Real Gases, Fugacity ($f = \\phi P$), and the Compressibility Integral",
          "2. Canonical Partition Function $q$, Boltzmann Distribution, and Macroscopic Bridges",
          "3. Mode Factorization, Sackur-Tetrode Entropy, and Statistical Equilibrium Constants",
          "Fugacity and Compressibility Integral",
          "Canonical Partition Function and Thermodynamics",
          "Sackur-Tetrode Equation",
          "Statistical Equilibrium Constant",
          "Fugacity and Non-Ideal Chemical Potential of Ammonia at $200\\;\\mathrm{bar}$",
          "Sackur-Tetrode Prediction of the Standard Molar Entropy of Argon Gas",
          "Statistical Equilibrium Constant of an Isomerization Driven by Partition-Function Entropy",
          "Stirling Asymptotics and Microstates",
          "Maximum-Entropy Distributions"
        ]
      }
    ]
  },
  {
    "number": 14,
    "title": "Solutions and Their Physical Properties",
    "subtitle": "Composition scales and partial molar quantities, dissolution energetics, Henry’s and Raoult’s vapor-liquid equilibria, colligative properties, non-ideal regular solutions and azeotropes, Debye-Hückel electrolyte activity theory, and colloids and micelles.",
    "sections": [
      {
        "id": "chem-14-1",
        "chapterNumber": 14,
        "sectionCode": "14.1",
        "title": "Solution Composition Scales, Partial Molar Quantities, and Energetics of Dissolution",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-3-2",
          "chem-12-1",
          "chem-13-2"
        ],
        "searchTerms": [
          "Molarity, molality, mole fraction, and density conversions",
          "Ionic dissolution enthalpy cycle ($U_{\\mathrm{lat}}$ and $\\Delta_{\\mathrm{hyd}} H^\\circ$)",
          "Endothermic dissolution and Gibbs energy of solution",
          "Partial molar volume ($\\bar{V}_i$) and Euler volume additivity",
          "Ideal solution mixing thermodynamics ($\\Delta_{\\mathrm{mix}} H$, $\\Delta_{\\mathrm{mix}} S$, $\\Delta_{\\mathrm{mix}} G$)"
        ]
      },
      {
        "id": "chem-14-2",
        "chapterNumber": 14,
        "sectionCode": "14.2",
        "title": "Gas Solubility (Henry’s Law), Ideal Vapor-Liquid Equilibria (Raoult’s Law), and Partitioning",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-14-1"
        ],
        "toolConnections": [
          {
            "pageId": "distillation-lab",
            "label": "Fractional and Vacuum Distillation",
            "context": "Explore ideal Raoult VLE bubble/dew curves, theoretical plates, and non-ideal azeotropes."
          },
          {
            "pageId": "chromatography-lab",
            "label": "Column Chromatography and $R_f$ Separation",
            "context": "Connect thermodynamic partition coefficients across phases to column retention."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-3",
            "sectionCode": "5.3",
            "label": "Jacobians, Coordinate Transformations, and Thermodynamic Derivatives",
            "context": "Derive tie-line vapor composition $y_A$ and lever-rule phase fractions from Raoult VLE curves."
          }
        ],
        "searchTerms": [
          "Henry's law gas solubility ($C_g = k_H P_g$, $P_g = K_H x_g$)",
          "Raoult's law, bubble-point and dew-point curves, and relative volatility",
          "Lever rule and Fenske equation for fractional distillation",
          "Nernst partition coefficient ($K_D$) and multi-stage liquid-liquid extraction",
          "Fractional and Vacuum Distillation",
          "Column Chromatography and $R_f$ Separation"
        ]
      },
      {
        "id": "chem-14-3",
        "chapterNumber": 14,
        "sectionCode": "14.3",
        "title": "Colligative Properties: Vapor-Pressure Lowering, Boiling/Freezing Shifts, and Osmotic Pressure",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-14-2",
          "chem-13-3"
        ],
        "searchTerms": [
          "Vapor-pressure lowering and solvent chemical potential ($R T \\ln x_A$)",
          "Boiling-point elevation ($\\Delta T_b = i K_b m$) and ebullioscopy",
          "Freezing-point depression ($\\Delta T_f = i K_f m$) and Rast cryoscopy",
          "van 't Hoff osmotic pressure ($\\Pi = i M R T$)",
          "Macromolecular osmometry and reverse-osmosis desalination"
        ]
      },
      {
        "id": "chem-14-4",
        "chapterNumber": 14,
        "sectionCode": "14.4",
        "title": "Non-Ideal Solutions, Excess Thermodynamic Functions, and Azeotropes",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-14-2",
          "chem-13-5"
        ],
        "toolConnections": [
          {
            "pageId": "distillation-lab",
            "label": "Fractional and Vacuum Distillation",
            "context": "Inspect positive/negative Raoult deviations and minimum-/maximum-boiling azeotropes."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-1",
            "sectionCode": "5.1",
            "label": "Partial Derivatives, Total Differentials, and Maxwell Relations",
            "context": "Apply the Gibbs-Duhem differential constraint and curvature tests for liquid-liquid demixing."
          }
        ],
        "searchTerms": [
          "Activity coefficients ($a_i = \\gamma_i x_i$) and positive vs. negative Raoult deviations",
          "Excess Gibbs energy ($G^E$) and Gibbs-Duhem relation",
          "Regular solution model and upper critical solution temperature ($T_c$)",
          "Minimum-boiling and maximum-boiling azeotropes ($y_i = x_i$)",
          "Fractional and Vacuum Distillation"
        ]
      },
      {
        "id": "chem-14-5",
        "chapterNumber": 14,
        "sectionCode": "14.5",
        "title": "Electrolyte Solutions, Ionic Strength, and Debye-Hückel Activity Theory",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-14-3",
          "chem-13-3"
        ],
        "mathConnections": [
          {
            "sectionId": "5-2",
            "sectionCode": "5.2",
            "label": "Multivariable Chain Rule and Implicit Differentiation",
            "context": "Relate mean ionic activity coefficients $\\gamma_\\pm$ and ionic strength $I$ to electrolyte chemical potentials."
          }
        ],
        "searchTerms": [
          "van 't Hoff factor ($i$), weak-electrolyte ionization, and Bjerrum ion pairing",
          "Mean ionic activity coefficient ($\\gamma_\\pm$) and ionic strength ($I$)",
          "Debye-Hückel limiting law and extended equation",
          "Debye screening length ($\\kappa^{-1}$) and ionic atmosphere"
        ]
      },
      {
        "id": "chem-14-6",
        "chapterNumber": 14,
        "sectionCode": "14.6",
        "title": "Colloids, Surfactant Micelles, and Interfacial Stability",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-14-1",
          "chem-14-5"
        ],
        "searchTerms": [
          "Colloidal dispersions, Tyndall scattering, and Brownian stability",
          "Surfactants, hydrophobic effect, and critical micelle concentration ($\\mathrm{CMC}$)",
          "Israelachvili critical packing parameter ($P$) and lipid bilayers",
          "Electrical double layer, DLVO theory, and Schulze-Hardy coagulation rule"
        ]
      }
    ]
  },
  {
    "number": 15,
    "title": "Principles of Chemical Equilibrium",
    "subtitle": "Dynamic equilibrium, mass-action $K_c$, $K_p = K_c(RT)^{\\Delta n_{\\mathrm{gas}}}$, and $K_x$; RICE tables and degree of dissociation $\\alpha$; Le Chatelier's principle and van 't Hoff temperature dependence; reaction extent $G(\\xi)$ and coupled equilibria; multiphase gas-solid equilibria; and industrial reactor optimization.",
    "sections": [
      {
        "id": "chem-15-1",
        "chapterNumber": 15,
        "sectionCode": "15.1",
        "title": "Dynamic Equilibrium, Law of Mass Action ($K_c$, $K_p$, $K_x$), and Reaction Quotient ($Q$)",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-6-2",
          "chem-6-4",
          "chem-13-3"
        ],
        "toolConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Gibbs Free Energy and Equilibrium Well",
            "context": "Track reaction quotient $Q$ approaching $K^\\circ$ at the minimum of $G(\\xi)$."
          }
        ],
        "searchTerms": [
          "Dynamic equilibrium and microscopic reversibility",
          "Dimensionless thermodynamic equilibrium constant $K^\\circ$ and activities $a_i$",
          "Mass-action $K_p = K_c(RT)^{\\Delta n_{\\mathrm{gas}}} = K_x P_{\\mathrm{tot}}^{\\Delta n_{\\mathrm{gas}}}$",
          "Heterogeneous equilibria and reaction quotient $Q$ vs. $K$",
          "Combining equilibrium constants and stoichiometric scaling rules",
          "Gibbs Free Energy and Equilibrium Well"
        ]
      },
      {
        "id": "chem-15-2",
        "chapterNumber": 15,
        "sectionCode": "15.2",
        "title": "Quantitative Equilibrium Calculations, RICE Tables, and Degree of Dissociation ($\\alpha$)",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-15-1"
        ],
        "toolConnections": [
          {
            "pageId": "spectrophotometry",
            "label": "UV-Vis Spectrophotometry",
            "context": "Quantify equilibrium product concentrations such as $\\ce{FeSCN^{2+}}$ optically via Beer-Lambert."
          }
        ],
        "searchTerms": [
          "RICE tables and reaction extent calculations",
          "Degree of dissociation $\\alpha$ and average molar mass $\\bar{M}$",
          "Quadratic roots, perfect squares, small-$x$ approximation, and large-$K$ reverse restart",
          "Experimental determination of $K$ via manometry and Beer-Lambert spectrophotometry",
          "UV-Vis Spectrophotometry"
        ]
      },
      {
        "id": "chem-15-3",
        "chapterNumber": 15,
        "sectionCode": "15.3",
        "title": "Le Chatelier’s Principle, Quantitative Perturbations, and the van ’t Hoff Equation",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-13-3",
          "chem-15-2"
        ],
        "toolConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Gibbs Free Energy and Equilibrium Well",
            "context": "Examine van 't Hoff slope $\\ln K^\\circ$ vs. $\\dfrac{1}{T}$ across exothermic and endothermic reactions."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-2",
            "sectionCode": "5.2",
            "label": "Multivariable Chain Rule, Implicit Differentiation, and Cyclic Identities",
            "context": "Differentiate $\\ln K^\\circ = -\\dfrac{\\Delta_{\\mathrm{r}} G^\\circ}{RT}$ via Gibbs-Helmholtz to derive the van 't Hoff slope."
          }
        ],
        "searchTerms": [
          "Le Chatelier's principle and quantitative $Q$ vs. $K$ perturbation diagnostics",
          "Inert gas addition at constant volume versus constant pressure",
          "Constant-$(T, P)$ reactant-addition exception to qualitative Le Chatelier intuition",
          "Differential and integrated van 't Hoff equation and Kirchhoff heat-capacity correction",
          "Gibbs Free Energy and Equilibrium Well"
        ]
      },
      {
        "id": "chem-15-4",
        "chapterNumber": 15,
        "sectionCode": "15.4",
        "title": "Thermodynamic Foundation of Equilibrium: Reaction Extent ($\\xi$), $G(\\xi)$, and Coupled Equilibria",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-13-3",
          "chem-14-4",
          "chem-15-1"
        ],
        "toolConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Gibbs Free Energy and Equilibrium Well",
            "context": "Visualize the convex curve $G(\\xi)$ reaching its interior minimum where $\\Delta_{\\mathrm{r}} G = 0$."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "4-1",
            "sectionCode": "4.1",
            "label": "Limits, Continuity, Differentiation Rules, and Extrema",
            "context": "Locate the unique interior minimum of $G(\\xi)$ from $\\dfrac{dG}{d\\xi} = 0$ and verify $\\dfrac{d^2 G}{d\\xi^2} > 0$."
          }
        ],
        "searchTerms": [
          "Reaction extent $\\xi$ and interior minimum of Gibbs energy $G(\\xi)$",
          "Standard Gibbs energy $\\Delta_{\\mathrm{r}} G^\\circ = -R T \\ln K^\\circ$ and $5.71\\;\\mathrm{kJ\\cdot mol^{-1}}$ decade rule",
          "Non-ideal fugacity coefficients $K^\\circ = K_\\phi K_p$ and activity coefficients $K_\\gamma K_c$",
          "Thermodynamic coupling in ATP bioenergetics and metallurgy"
        ]
      },
      {
        "id": "chem-15-5",
        "chapterNumber": 15,
        "sectionCode": "15.5",
        "title": "Simultaneous, Consecutive, and Gas-Solid Heterogeneous Multiphase Equilibria",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-12-5",
          "chem-15-2"
        ],
        "mathConnections": [
          {
            "sectionId": "3-2",
            "sectionCode": "3.2",
            "label": "Linear Systems, Row Reduction, and Rank",
            "context": "Determine the number of independent reactions $R_{\\mathrm{ind}}$ and independent components $C$ for the Gibbs phase rule."
          }
        ],
        "searchTerms": [
          "Reactive Gibbs phase rule $F = C - P + 2$ and solid mass threshold",
          "Limestone decomposition, ammonium hydrosulfide sublimation, and common-gas effect",
          "Simultaneous iron-oxide reduction and Boudouard carbon gasification equilibria",
          "Salt-hydrate efflorescence and deliquescence relative humidity thresholds"
        ]
      },
      {
        "id": "chem-15-6",
        "chapterNumber": 15,
        "sectionCode": "15.6",
        "title": "Industrial Chemical Equilibrium Engineering: Haber-Bosch, Contact Process, and Reforming Optimization",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-15-3",
          "chem-15-4"
        ],
        "mathConnections": [
          {
            "sectionId": "5-4",
            "sectionCode": "5.4",
            "label": "Multivariable Extrema, Lagrange Multipliers, and Leibniz Integral Rule",
            "context": "Use Lagrange multipliers to prove that stoichiometric feed ratios maximize equilibrium product mole fraction."
          }
        ],
        "searchTerms": [
          "Haber-Bosch ammonia synthesis exact conversion law and condensation recycle",
          "Optimal $1:3$ stoichiometric feed ratio proof",
          "Sulfuric acid Contact Process interstage cooling and double absorption",
          "Steam methane reforming, water-gas shift, membrane reactors, and reactive distillation"
        ]
      }
    ]
  },
  {
    "number": 16,
    "title": "Acids and Bases",
    "subtitle": "Brønsted-Lowry conjugate equilibria and solvent leveling, water autoionization ($K_w$) and exact charge-balance $\\mathrm{pH}$, weak acid/base equilibria ($K_a$, $K_b$, Ostwald dilution), polyprotic speciation ($\\alpha_k$) and amphiprotic $\\mathrm{pH}$, salt and aquo-metal hydrolysis, molecular structure-acidity trends, and Lewis/HSAB acid-base theory.",
    "sections": [
      {
        "id": "chem-16-1",
        "chapterNumber": 16,
        "sectionCode": "16.1",
        "title": "Brønsted-Lowry Acids and Bases, Water Autoionization ($K_w$), and the $\\mathrm{pH}$ Scale",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-5-2",
          "chem-15-1"
        ],
        "searchTerms": [
          "Brønsted-Lowry conjugate acid-base pairs and proton-transfer $K_{\\mathrm{eq}}$",
          "Solvent leveling effect and differentiating solvents",
          "Water autoionization ($K_w$), temperature shift of $\\mathrm{p}K_w$, and $\\mathrm{pH}$ scale",
          "Strong acids, strong bases, and exact charge-balance $\\mathrm{pH}$ in ultra-dilute solutions"
        ]
      },
      {
        "id": "chem-16-2",
        "chapterNumber": 16,
        "sectionCode": "16.2",
        "title": "Weak Acids, Weak Bases, Conjugate Reciprocity ($K_a K_b = K_w$), and Ostwald's Dilution Law",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-15-2",
          "chem-16-1"
        ],
        "searchTerms": [
          "Weak acid ($K_a$) and weak base ($K_b$) RICE equilibria and $5\\%$ vs. quadratic solving",
          "Ostwald's dilution law and percent ionization",
          "Conjugate acid-base reciprocity ($K_a K_b = K_w$, $\\mathrm{p}K_a + \\mathrm{p}K_b = \\mathrm{p}K_w$)",
          "Very dilute weak acids ($\\sqrt{K_a C_a + K_w}$) and weak-acid mixtures"
        ]
      },
      {
        "id": "chem-16-3",
        "chapterNumber": 16,
        "sectionCode": "16.3",
        "title": "Polyprotic Acids, Fractional Speciation ($\\alpha_k$), and Amphiprotic Equilibria",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-16-2"
        ],
        "toolConnections": [
          {
            "pageId": "speciation-equilibria",
            "label": "Polyprotic Speciation and Bjerrum Diagrams",
            "context": "Trace fractional species $\\alpha_k(\\mathrm{pH})$ and Sillén log plots for $\\ce{H2CO3}$, $\\ce{H3PO4}$, and amino acids."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "16-1",
            "sectionCode": "16.1",
            "label": "Normalized Partition Fractions",
            "context": "Normalize protonation microstate denominators $D([\\ce{H+}])$ to obtain $\\alpha_k(\\mathrm{pH})$."
          }
        ],
        "searchTerms": [
          "Stepwise polyprotic dissociation ($K_{a1} \\gg K_{a2} \\gg K_{a3}$) and $\\ce{H2SO4}$ second ionization",
          "Fractional distribution curves ($\\alpha_k$) and Bjerrum speciation diagrams",
          "Exact and approximate amphiprotic $\\mathrm{pH}$ ($\\ce{NaHCO3}$) and amino acid isoelectric point ($\\mathrm{p}I$)",
          "Polyprotic Speciation and Bjerrum Diagrams",
          "Normalized Partition Fractions"
        ]
      },
      {
        "id": "chem-16-4",
        "chapterNumber": 16,
        "sectionCode": "16.4",
        "title": "Salt Hydrolysis, Hydrated Metal Cations, and Dual-Hydrolysis $\\mathrm{pH}$",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-16-2",
          "chem-16-3"
        ],
        "searchTerms": [
          "Four-class salt hydrolysis taxonomy (neutral, basic, acidic, competing)",
          "Acidic aquo metal cations ($[\\ce{M(H2O)}_6]^{n+}$) and charge-density polarization",
          "Polyprotic salt hydrolysis ($\\ce{Na2CO3}$, $\\ce{Na3PO4}$)",
          "Dual-hydrolysis salts ($\\ce{BH+ A-}$) and $\\mathrm{pH} \\approx \\dfrac{\\mathrm{p}K_a(\\ce{BH+}) + \\mathrm{p}K_a(\\ce{HA})}{2}$"
        ]
      },
      {
        "id": "chem-16-5",
        "chapterNumber": 16,
        "sectionCode": "16.5",
        "title": "Molecular Structure and Acid-Base Strength: Binary Hydrides, Oxoacids, Inductive, and Resonance Effects",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-8-2",
          "chem-16-2"
        ],
        "searchTerms": [
          "Binary hydride acidity trends ($\\ce{CH4}$ to $\\ce{HF}$, $\\ce{HF}$ to $\\ce{HI}$) and Born-Haber cycle",
          "Oxoacids ($\\ce{EO}_p(\\ce{OH})_q$), Pauling's $\\mathrm{p}K_a$ rules, and $\\ce{H3PO3}$/$\\ce{H3PO2}$ anomalies",
          "Resonance delocalization, halogen inductive effects, and $s$-character hybridization",
          "Aqueous amine basicity anomaly and solvation effects"
        ]
      },
      {
        "id": "chem-16-6",
        "chapterNumber": 16,
        "sectionCode": "16.6",
        "title": "Lewis Acid-Base Theory, Frontier Orbitals, HSAB Principle, and Non-Aqueous Superacids",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-11-3",
          "chem-16-5"
        ],
        "toolConnections": [
          {
            "pageId": "hsab",
            "label": "Hard and Soft Acids and Bases (HSAB)",
            "context": "Classify Lewis acid-base preferences via Pearson hardness $\\eta$ and frontier orbitals."
          }
        ],
        "searchTerms": [
          "Lewis acids and bases, HOMO-LUMO frontier orbitals, and Frustrated Lewis Pairs (FLPs)",
          "Pearson HSAB principle and Parr-Pearson absolute chemical hardness ($\\eta$)",
          "Drago-Wayland $E$-$C$ adduct enthalpy equation",
          "Non-aqueous autoionization (liquid $\\ce{NH3}$, $\\ce{HF}$) and Brønsted-Lewis superacids",
          "Hard and Soft Acids and Bases (HSAB)"
        ]
      }
    ]
  },
  {
    "number": 17,
    "title": "Additional Aspects of Acid-Base Equilibria",
    "subtitle": "Common-ion suppression and van Slyke buffer capacity ($\\beta$), Henderson-Hasselbalch design with ionic-strength activity corrections, monoprotic and polyprotic titration curves, Warder carbonate alkalinity and amino acid titrations, indicator colorimetry and Gran linearization plots, and physiological and marine open-system carbonate buffering.",
    "sections": [
      {
        "id": "chem-17-1",
        "chapterNumber": 17,
        "sectionCode": "17.1",
        "title": "The Common-Ion Effect, Buffer Mechanism, and van Slyke Buffer Capacity ($\\beta$)",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-15-3",
          "chem-16-2"
        ],
        "toolConnections": [
          {
            "pageId": "speciation-equilibria",
            "label": "Polyprotic Speciation and Bjerrum Diagrams",
            "context": "Inspect the van Slyke buffer capacity $\\beta(\\mathrm{pH})$ peaking sharply at $\\mathrm{pH} = \\mathrm{p}K_a$."
          }
        ],
        "searchTerms": [
          "Common-ion suppression of weak acids and weak bases",
          "Buffer scavenging mechanism and effective range ($\\mathrm{p}K_a \\pm 1$)",
          "Exact van Slyke buffer capacity ($\\beta$) and $\\beta_{\\max} \\approx 0.576\\,C_{\\mathrm{tot}}$",
          "Polyprotic Speciation and Bjerrum Diagrams"
        ]
      },
      {
        "id": "chem-17-2",
        "chapterNumber": 17,
        "sectionCode": "17.2",
        "title": "The Henderson-Hasselbalch Equation, Buffer Design, and Activity/Dilution Limits",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-17-1",
          "chem-14-5"
        ],
        "searchTerms": [
          "Henderson-Hasselbalch equation and three buffer-preparation routes",
          "Two-step strong-acid/strong-base buffer spike protocol and buffer exhaustion",
          "Exact charge-balance buffer limits at low concentration or low $\\mathrm{p}K_a$",
          "Debye-Hückel ionic-strength activity corrections in phosphate buffers"
        ]
      },
      {
        "id": "chem-17-3",
        "chapterNumber": 17,
        "sectionCode": "17.3",
        "title": "Monoprotic Acid-Base Titration Curves: Strong-Strong, Weak Acid-Strong Base, and Weak Base-Strong Acid",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-16-3",
          "chem-17-2"
        ],
        "toolConnections": [
          {
            "pageId": "titration",
            "label": "Titration Tools (3D Burette)",
            "context": "Run live strong/weak acid-base and polyprotic titrations with inflection curves and indicators."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "4-1",
            "sectionCode": "4.1",
            "label": "Derivatives and Inflection Points",
            "context": "Locate equivalence volume cleanly from the maximum of $\\dfrac{d\\mathrm{pH}}{dV}$ and zero of $\\dfrac{d^2\\mathrm{pH}}{dV^2}$."
          }
        ],
        "searchTerms": [
          "Strong-strong vs. weak acid-strong base and weak base-strong acid titration curves",
          "Half-equivalence point ($\\mathrm{pH}_{1/2} = \\mathrm{p}K_a$) and equivalence-point hydrolysis",
          "Titration feasibility limit ($C_a K_a \\ge 10^{-8}$) and exact titration master equation $\\phi(h)$",
          "Titration Tools (3D Burette)",
          "Derivatives and Inflection Points"
        ]
      },
      {
        "id": "chem-17-4",
        "chapterNumber": 17,
        "sectionCode": "17.4",
        "title": "Polyprotic Titrations, Warder Carbonate Alkalinity, and Amino Acid Titration Curves",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-16-3",
          "chem-17-3"
        ],
        "toolConnections": [
          {
            "pageId": "titration",
            "label": "Titration Tools (3D Burette)",
            "context": "Explore stepwise inflection breaks and buffer plateaus on polyprotic titration curves."
          },
          {
            "pageId": "speciation-equilibria",
            "label": "Polyprotic Speciation and Bjerrum Diagrams",
            "context": "Correlate titration equivalence points with peak amphiprotic fractions $\\alpha_k(\\mathrm{pH})$."
          }
        ],
        "searchTerms": [
          "Polyprotic titration curves ($\\ce{Na2CO3} + \\ce{HCl}$, $\\ce{H3PO4} + \\ce{NaOH}$) and $\\Delta\\mathrm{p}K_a \\ge 4$ criterion",
          "Warder double-indicator alkalinity titration ($\\ce{NaOH}$, $\\ce{Na2CO3}$, $\\ce{NaHCO3}$)",
          "Triprotic amino acid titration curves (glutamic acid, lysine, histidine) and isoelectric point ($\\mathrm{p}I$)",
          "Titration Tools (3D Burette)"
        ]
      },
      {
        "id": "chem-17-5",
        "chapterNumber": 17,
        "sectionCode": "17.5",
        "title": "Acid-Base Indicators, Colorimetry, Derivative Endpoints, and Gran Linearization Plots",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-17-3"
        ],
        "toolConnections": [
          {
            "pageId": "titration",
            "label": "Titration Tools (3D Burette)",
            "context": "Compare visual indicator transition bands directly against equivalence inflections."
          },
          {
            "pageId": "spectrophotometry",
            "label": "UV-Vis Spectrophotometry",
            "context": "Measure indicator $\\dfrac{[\\ce{In-}]}{[\\ce{HIn}]}$ absorbance ratios and isosbestic points optically."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "4-1",
            "sectionCode": "4.1",
            "label": "Derivatives and Inflection Points",
            "context": "Extract $V_{\\mathrm{eq}}$ from finite-difference $\\dfrac{\\Delta\\mathrm{pH}}{\\Delta V}$ peaks and $\\dfrac{\\Delta^2\\mathrm{pH}}{\\Delta V^2} = 0$ roots."
          }
        ],
        "searchTerms": [
          "Acid-base indicator equilibria ($\\ce{HIn}/\\ce{In-}$) and $\\mathrm{p}K_{\\mathrm{In}} \\pm 1$ transition windows",
          "Spectrophotometric $\\mathrm{p}K_{\\mathrm{In}}$ determination and indicator titration error",
          "Potentiometric first/second derivative endpoints and Gran linearization plots",
          "UV-Vis Spectrophotometry"
        ]
      },
      {
        "id": "chem-17-6",
        "chapterNumber": 17,
        "sectionCode": "17.6",
        "title": "Physiological Buffering, Open-System Carbonate Chemistry, and Ocean Acidification",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-14-2",
          "chem-17-2",
          "chem-17-4"
        ],
        "toolConnections": [
          {
            "pageId": "speciation-equilibria",
            "label": "Polyprotic Speciation and Bjerrum Diagrams",
            "context": "Visualize shifts in marine $\\ce{CO2}/\\ce{HCO3-}/\\ce{CO3^{2-}}$ speciation across ocean $\\mathrm{pH}$ changes."
          }
        ],
        "searchTerms": [
          "Open-system vs. closed-system blood bicarbonate buffer ($P_{\\ce{CO2}}$ regulation)",
          "Clinical respiratory vs. metabolic acidosis/alkalosis and intracellular phosphate/hemoglobin buffers",
          "Ocean acidification, dissolved inorganic carbon ($\\mathrm{DIC}$), and total carbonate alkalinity ($\\mathrm{TA}$)",
          "Carbonate ion depletion ($[\\ce{CO3^{2-}}] \\propto P_{\\ce{CO2}}^{-1}$) and calcification saturation"
        ]
      }
    ]
  },
  {
    "number": 18,
    "title": "Solubility and Complex-Ion Equilibria",
    "subtitle": "Solubility product constants ($K_{\\mathrm{sp}}$) and Debye-Hückel salt effects, common-ion suppression and selective fractional precipitation, gravimetric crystal growth, stepwise complex-ion equilibria ($K_{f,i}$, $\\beta_n$) and coupled dissolution, $\\mathrm{pH}$-dependent and amphoteric hydroxide solubility, chelation thermodynamics and EDTA conditional constants ($K_f'$), and argentometric precipitation titrations.",
    "sections": [
      {
        "id": "chem-18-1",
        "chapterNumber": 18,
        "sectionCode": "18.1",
        "title": "Solubility Product Constant ($K_{\\mathrm{sp}}$), Molar Solubility, and Activity/Salt Effects",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-14-5",
          "chem-15-1",
          "chem-16-1"
        ],
        "searchTerms": [
          "Solubility product constant ($K_{\\mathrm{sp}}$) and molar solubility ($s$)",
          "Ion product ($Q_{\\mathrm{sp}}$) precipitation criteria and post-precipitation residual ions",
          "Thermodynamic $K_{\\mathrm{sp}}^\\circ$, Debye-Hückel diverse-ion (salt) effect, and ion pairing"
        ]
      },
      {
        "id": "chem-18-2",
        "chapterNumber": 18,
        "sectionCode": "18.2",
        "title": "Common-Ion Suppression, Selective Fractional Precipitation, and Gravimetric Analysis",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-17-1",
          "chem-18-1"
        ],
        "searchTerms": [
          "Common-ion solubility suppression ($s' \\propto C_X^{-b/a}$) and asymmetric stoichiometry",
          "Selective fractional precipitation ($99.9\\%$ criterion) and controlled-$\\mathrm{pH}$ $\\ce{H2S}$ sulfide separation",
          "Gravimetric analysis, von Weimarn relative supersaturation ($RSS$), Ostwald ripening, and peptization"
        ]
      },
      {
        "id": "chem-18-3",
        "chapterNumber": 18,
        "sectionCode": "18.3",
        "title": "Stepwise Complex-Ion Equilibria ($K_{f,i}$, $\\beta_n$), Coupled Dissolution, and Ligand Speciation",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-16-6",
          "chem-18-2"
        ],
        "searchTerms": [
          "Stepwise ($K_{f,i}$) and cumulative ($\\beta_n = K_f$) formation constants and dissociation constant ($K_d$)",
          "Two-step trace free metal calculation and complex-ion speciation fractions ($\\alpha_j$, Bjerrum $\\bar{n}$)",
          "Complexation-coupled dissolution ($K_{\\mathrm{net}} = K_{\\mathrm{sp}} K_f$) in $\\ce{NH3}$, $\\ce{S2O3^{2-}}$, and $\\ce{CN-}$"
        ]
      },
      {
        "id": "chem-18-4",
        "chapterNumber": 18,
        "sectionCode": "18.4",
        "title": "$\\mathrm{pH}$-Dependent Solubility, Polyprotic Anion Dissolution, and Amphoteric Hydroxides",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-16-3",
          "chem-17-4",
          "chem-18-3"
        ],
        "toolConnections": [
          {
            "pageId": "speciation-equilibria",
            "label": "Polyprotic Speciation and Bjerrum Diagrams",
            "context": "Track how polyprotic anion fractions $\\alpha_{\\ce{X}}(\\mathrm{pH})$ drive steep increases in mineral solubility at low $\\mathrm{pH}$."
          }
        ],
        "searchTerms": [
          "$\\mathrm{pH}$-coupled solubility ($\\alpha$-fraction equation) for $\\ce{CaF2}$, $\\ce{CaCO3}$, and $\\ce{CaC2O4}$",
          "Karst limestone dissolution and hydroxyapatite vs. fluorapatite tooth enamel chemistry",
          "Amphoteric hydroxides ($\\ce{Al(OH)3}$, $\\ce{Zn(OH)2}$), V-shaped solubility curves, and $\\mathrm{pH}_{\\min}$",
          "Polyprotic Speciation and Bjerrum Diagrams"
        ]
      },
      {
        "id": "chem-18-5",
        "chapterNumber": 18,
        "sectionCode": "18.5",
        "title": "Chelation Thermodynamics, EDTA Complexometric Equilibria, and Conditional Constants ($K_f'$)",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-13-4",
          "chem-17-4",
          "chem-18-3"
        ],
        "toolConnections": [
          {
            "pageId": "speciation-equilibria",
            "label": "Polyprotic Speciation and Bjerrum Diagrams",
            "context": "Inspect how EDTA's fully deprotonated $\\alpha_{\\ce{Y^{4-}}}(\\mathrm{pH})$ fraction rises steeply across $\\mathrm{pH}\\;6\\text{ to }10$."
          },
          {
            "pageId": "titration",
            "label": "Titration Tools (3D Burette)",
            "context": "Compare sigmoidal equivalence breaks across complexometric and acid-base titrations."
          }
        ],
        "searchTerms": [
          "Chelate effect translational entropy ($\\Delta\\Delta G^\\circ = \\Delta\\Delta H^\\circ - T\\Delta\\Delta S^\\circ$)",
          "EDTA polyprotic speciation ($\\alpha_{\\ce{Y^{4-}}}$) and conditional formation constants ($K_f'$, $K_f''$)",
          "Complexometric $\\mathrm{pM}$ titration curves, metallochromic indicators, masking agents, and water hardness",
          "Polyprotic Speciation and Bjerrum Diagrams",
          "Titration Tools (3D Burette)"
        ]
      },
      {
        "id": "chem-18-6",
        "chapterNumber": 18,
        "sectionCode": "18.6",
        "title": "Precipitation Titrations (Mohr, Volhard, Fajans) and Qualitative Cation Analysis",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-17-3",
          "chem-18-2",
          "chem-18-3",
          "chem-18-4"
        ],
        "toolConnections": [
          {
            "pageId": "titration",
            "label": "Titration Tools (3D Burette)",
            "context": "Compare inflection sharpness of precipitation titration curves with acid-base titrations."
          }
        ],
        "searchTerms": [
          "Argentometric precipitation titration curves ($\\mathrm{pAg}$ vs. $V_{\\ce{AgNO3}}$) and halide mixtures",
          "Mohr ($\\ce{CrO4^{2-}}$), Volhard ($\\ce{SCN-}/\\ce{Fe^{3+}}$ back-titration), and Fajans adsorption indicators",
          "Classical qualitative inorganic cation separation scheme (Groups I to V)",
          "Titration Tools (3D Burette)"
        ]
      }
    ]
  },
  {
    "number": 19,
    "title": "Electrochemistry",
    "subtitle": "Galvanic cells, standard reduction potentials ($E^\\circ$), $\\Delta_{\\mathrm{r}} G^\\circ = -nFE^\\circ$, and Latimer/Frost diagrams; the Nernst equation, concentration cells, ion-selective electrodes, and redox titrations; Faraday electrolysis, overpotential, and industrial electrosynthesis; Pourbaix ($E_{\\mathrm{SHE}}$ vs. $\\mathrm{pH}$) maps and corrosion engineering; batteries and fuel cells; and Butler-Volmer kinetics with cyclic voltammetry.",
    "sections": [
      {
        "id": "chem-19-1",
        "chapterNumber": 19,
        "sectionCode": "19.1",
        "title": "Galvanic Cells, Standard Electrode Potentials ($E^\\circ$), $\\Delta_{\\mathrm{r}} G^\\circ = -nFE^\\circ$, and Latimer/Frost Diagrams",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-5-3",
          "chem-13-4"
        ],
        "toolConnections": [
          {
            "pageId": "galvanic-cell",
            "label": "Galvanic Cell & Nernst Potentiometer",
            "context": "Assemble half-cells with a salt bridge to inspect anode/cathode ion migration and standard cell voltage $E^\\circ_{\\mathrm{cell}}$."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "7-3",
            "sectionCode": "7.3",
            "label": "Scalar Electrostatic Potentials",
            "context": "Connect electromotive force $E_{\\mathrm{cell}}$ to reversible electrical work per unit charge ($w_{e,\\max} = -nFE_{\\mathrm{cell}}$)."
          }
        ],
        "searchTerms": [
          "Galvanic (voltaic) cells, IUPAC cell line notation, anode oxidation, cathode reduction, and salt-bridge electroneutrality",
          "Standard Hydrogen Electrode ($\\mathrm{SHE} \\equiv 0.000\\;\\mathrm{V}$), reference electrodes ($\\mathrm{SCE}$, $\\ce{Ag/AgCl}$), and $E^\\circ_{\\mathrm{cell}} = E^\\circ_{\\mathrm{cathode}} - E^\\circ_{\\mathrm{anode}}$",
          "Thermodynamic coupling $\\Delta_{\\mathrm{r}} G^\\circ = -nFE^\\circ_{\\mathrm{cell}} = -RT\\ln K$ and cell temperature coefficient $\\Delta_{\\mathrm{r}} S^\\circ = nF\\left(\\dfrac{\\partial E^\\circ}{\\partial T}\\right)_P$",
          "Latimer diagrams ($E^\\circ_{\\mathrm{net}} = \\dfrac{\\sum n_i E_i^\\circ}{\\sum n_i}$), disproportionation, comproportionation, and Frost-Ebsworth diagrams ($N E^\\circ$ vs. oxidation state $N$)",
          "Galvanic Cell & Nernst Potentiometer",
          "Scalar Electrostatic Potentials"
        ]
      },
      {
        "id": "chem-19-2",
        "chapterNumber": 19,
        "sectionCode": "19.2",
        "title": "The Nernst Equation, Concentration Cells, Potentiometric Sensing, and Formal Potentials",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-13-4",
          "chem-18-1",
          "chem-19-1"
        ],
        "toolConnections": [
          {
            "pageId": "galvanic-cell",
            "label": "Galvanic Cell & Nernst Potentiometer",
            "context": "Vary ion concentrations in real time to observe Nernst voltage shifts and concentration-cell behavior."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-1",
            "sectionCode": "5.1",
            "label": "Gibbs-Nernst Differentials",
            "context": "Derive the Nernst equation from $\\Delta_{\\mathrm{r}} G = \\Delta_{\\mathrm{r}} G^\\circ + RT\\ln Q$ and track logarithmic concentration sensitivity."
          }
        ],
        "searchTerms": [
          "Nernst equation $E_{\\mathrm{cell}} = E^\\circ_{\\mathrm{cell}} - \\dfrac{RT}{nF}\\ln Q = E^\\circ_{\\mathrm{cell}} - \\dfrac{0.05916\\;\\mathrm{V}}{n}\\log_{10} Q$ ($298.15\\;\\mathrm{K}$)",
          "Concentration cells driven by entropy of mixing and potentiometric measurement of $K_{\\mathrm{sp}}$ and complex-ion $K_f$",
          "Ion-selective electrodes ($\\mathrm{ISE}$), glass $\\mathrm{pH}$ electrode, $\\ce{LaF3}$ fluoride electrode, and liquid-junction potentials",
          "Formal potentials ($E^{\\circ\\prime}$) and asymmetric potentiometric redox titration curves ($E_{\\mathrm{eq}} = \\dfrac{n_A E_A^{\\circ\\prime} + n_B E_B^{\\circ\\prime}}{n_A + n_B}$)",
          "Galvanic Cell & Nernst Potentiometer",
          "Gibbs-Nernst Differentials"
        ]
      },
      {
        "id": "chem-19-3",
        "chapterNumber": 19,
        "sectionCode": "19.3",
        "title": "Electrolysis, Faraday's Laws, Overpotential, and Industrial Electrosynthesis",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-19-2"
        ],
        "toolConnections": [
          {
            "pageId": "electrolysis-lab",
            "label": "Electrolysis & Faraday Apparatus",
            "context": "Quantify metal electroplating mass and gas volumes using $Q = I t$ and Faraday's constant."
          }
        ],
        "searchTerms": [
          "Faraday's laws of electrolysis ($Q = I t$, $n_{e^-} = \\dfrac{Q}{F}$, $m = \\dfrac{\\varepsilon_I I t M}{n F}$) and current efficiency $\\varepsilon_I$",
          "Aqueous electrolysis competition, water redox limits, and kinetic overpotential ($\\eta$) selecting $\\ce{Cl2}$ over $\\ce{O2}$ in brine",
          "Applied decomposition voltage $V_{\\mathrm{applied}} = |E_{\\mathrm{cell}}| + |\\eta_a| + |\\eta_c| + I R_{\\mathrm{soln}}$ and ohmic $I R$ drop",
          "Industrial chlor-alkali membrane process, Hall-Heroult aluminum smelting, and copper electrorefining",
          "Electrolysis & Faraday Apparatus"
        ]
      },
      {
        "id": "chem-19-4",
        "chapterNumber": 19,
        "sectionCode": "19.4",
        "title": "Pourbaix ($E_{\\mathrm{SHE}}$ vs. $\\mathrm{pH}$) Diagrams, Water Stability Limits, and Corrosion Engineering",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-18-4",
          "chem-19-2"
        ],
        "toolConnections": [
          {
            "pageId": "pourbaix-diagram",
            "label": "Pourbaix Diagrams & 3D Stability Landscape",
            "context": "Explore $E_{\\mathrm{SHE}}$ vs. $\\mathrm{pH}$ corrosion, immunity, and passivation regions for $\\ce{Fe}$, $\\ce{Cu}$, and $\\ce{Al}$."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-1",
            "sectionCode": "5.1",
            "label": "Gibbs-Nernst Differentials",
            "context": "Derive horizontal, vertical, and sloped Pourbaix boundary equations $E(\\mathrm{pH})$ from coupled Nernst-$K_{\\mathrm{sp}}$ equilibria."
          }
        ],
        "searchTerms": [
          "Pourbaix ($E_{\\mathrm{SHE}}$ vs. $\\mathrm{pH}$) stability maps: horizontal redox, vertical acid-base/precipitation, and sloped $-\\left(\\dfrac{m}{n}\\right)0.05916\\;\\mathrm{V\\cdot pH^{-1}}$ boundaries",
          "Water thermodynamic stability window ($-0.05916\\,\\mathrm{pH} \\le E_{\\mathrm{SHE}} \\le 1.229 - 0.05916\\,\\mathrm{pH}$)",
          "Immunity, active corrosion, and oxide passivation regions ($\\ce{Fe}$, $\\ce{Al2O3}$, $\\ce{Cr2O3}$)",
          "Differential-aeration rusting, sacrificial cathodic protection ($\\ce{Zn}$, $\\ce{Mg}$), $\\mathrm{ICCP}$, galvanizing, and stainless steel passivation",
          "Pourbaix Diagrams & 3D Stability Landscape",
          "Gibbs-Nernst Differentials"
        ]
      },
      {
        "id": "chem-19-5",
        "chapterNumber": 19,
        "sectionCode": "19.5",
        "title": "Batteries, Fuel Cells, and Modern Electrochemical Energy Storage",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-13-2",
          "chem-19-1",
          "chem-19-2"
        ],
        "toolConnections": [
          {
            "pageId": "galvanic-cell",
            "label": "Galvanic Cell & Nernst Potentiometer",
            "context": "Connect cell EMF, active-material stoichiometry, and terminal voltage behavior to practical battery design."
          }
        ],
        "searchTerms": [
          "Battery metrics: open-circuit voltage ($\\mathrm{OCV}$), internal resistance ($V_{\\mathrm{term}} = E_{\\mathrm{OCV}} - I R_{\\mathrm{int}}$), C-rate, specific capacity ($\\mathrm{mAh\\cdot g^{-1}}$), and specific energy ($\\mathrm{Wh\\cdot kg^{-1}}$)",
          "Primary alkaline cells, secondary lead-acid, $\\mathrm{NiMH}$, and lithium-ion intercalation batteries ($\\ce{LiC6}/\\ce{LiCoO2}$, $\\ce{LiFePO4}$, $\\mathrm{SEI}$)",
          "Proton-Exchange Membrane Fuel Cells ($\\mathrm{PEMFC}$), Solid-Oxide Fuel Cells ($\\mathrm{SOFC}$), reversible efficiency $\\eta_{\\mathrm{rev}} = \\dfrac{\\Delta G^\\circ}{\\Delta H^\\circ}$, and thermoneutral voltage $V_{\\mathrm{th}}$",
          "Galvanic Cell & Nernst Potentiometer"
        ]
      },
      {
        "id": "chem-19-6",
        "chapterNumber": 19,
        "sectionCode": "19.6",
        "title": "Electrode Kinetics (Butler-Volmer, Tafel) and Cyclic Voltammetry (Randles-Ševčík)",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-19-2",
          "chem-19-3"
        ],
        "toolConnections": [
          {
            "pageId": "cyclic-voltammetry",
            "label": "3-Electrode Potentiostat & Cyclic Voltammetry",
            "context": "Sweep potential to measure $\\Delta E_p$, Randles-Ševčík $\\nu^{1/2}$ scan-rate scaling, and electron-transfer kinetics."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "14-4",
            "sectionCode": "14.4",
            "label": "Diffusion Green’s Functions",
            "context": "Derive Cottrell $t^{-1/2}$ and Randles-Ševčík $\\nu^{1/2}$ diffusion peaks from Fick's second law."
          }
        ],
        "searchTerms": [
          "Butler-Volmer equation, exchange current density ($j_0$), charge-transfer coefficient ($\\alpha$), and charge-transfer resistance ($R_{\\mathrm{ct}} = \\dfrac{RT}{n F j_0}$)",
          "High-overpotential Tafel equation ($|\\eta| = b\\log_{10}\\!\\left(\\dfrac{|j|}{j_0}\\right)$, $b = \\dfrac{2.3026\\,RT}{\\alpha n F}$)",
          "Mass transport, Cottrell chronoamperometry ($i(t) \\propto t^{-1/2}$), and three-electrode potentiostat architecture",
          "Cyclic voltammetry ($\\mathrm{CV}$), Randles-Ševčík peak current ($i_p \\propto n^{3/2} A D^{1/2} C \\nu^{1/2}$), and reversible diagnostics ($\\Delta E_p = \\dfrac{59.2\\;\\mathrm{mV}}{n}$, $E_{1/2} \\approx E^{\\circ\\prime}$)",
          "3-Electrode Potentiostat & Cyclic Voltammetry",
          "Diffusion Green’s Functions"
        ]
      }
    ]
  },
  {
    "number": 20,
    "title": "Chemical Kinetics",
    "subtitle": "Reaction rates, Beer-Lambert optical monitoring, differential rate laws, and the method of initial rates; integrated zero-, first-, second-, and $p$-th order laws, half-lives, and coupled reversible, parallel, and consecutive networks; elementary mechanisms, pre-equilibrium, steady-state approximation, Lindemann-Hinshelwood unimolecular falloff, and radical chains; Arrhenius, collision, and Eyring transition-state theories; Michaelis-Menten enzyme kinetics, inhibition, and Hill cooperativity; and homogeneous, heterogeneous Langmuir-Hinshelwood, and photochemical kinetics.",
    "sections": [
      {
        "id": "chem-20-1",
        "chapterNumber": 20,
        "sectionCode": "20.1",
        "title": "Reaction Rates, Experimental Monitoring, Differential Rate Laws, and the Method of Initial Rates",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-4-1",
          "chem-15-1"
        ],
        "toolConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics & Iodine Clock",
            "context": "Measure clock-reaction initial rates and extract empirical reaction orders ($m, n$) and rate constant $k$."
          },
          {
            "pageId": "spectrophotometry",
            "label": "UV-Vis Spectrophotometry",
            "context": "Monitor reactant and product concentration optically via the Beer-Lambert law $A = \\varepsilon b c$."
          }
        ],
        "searchTerms": [
          "Unique stoichiometric reaction rate $r = -\\dfrac{1}{a}\\dfrac{d[\\ce{A}]}{dt} = +\\dfrac{1}{c}\\dfrac{d[\\ce{C}]}{dt}$ and average vs. instantaneous rate",
          "Beer-Lambert optical rate tracking ($A = \\varepsilon b c$) and gas-phase manometric total pressure kinetics ($P_{\\mathrm{tot}}$)",
          "Differential rate laws ($r = k[\\ce{A}]^m[\\ce{B}]^n$), units of $k$ ($\\mathrm{M^{1-p}\\cdot s^{-1}}$), and the method of initial rates",
          "Ostwald isolation (pseudo-first-order reduction) and iodine clock initial-rate measurements",
          "Chemical Kinetics & Iodine Clock",
          "UV-Vis Spectrophotometry"
        ]
      },
      {
        "id": "chem-20-2",
        "chapterNumber": 20,
        "sectionCode": "20.2",
        "title": "Integrated Rate Laws (Zero, First, Second, and $p$-th Order), Half-Lives, and Coupled First-Order Networks",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-20-1"
        ],
        "toolConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics & Iodine Clock",
            "context": "Fit concentration-vs-time trajectories to 0th-, 1st-, and 2nd-order linear plots and verify half-life scaling."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "9-1",
            "sectionCode": "9.1",
            "label": "Separable Differential Equations",
            "context": "Integrate $-\\dfrac{d[\\ce{A}]}{dt} = k[\\ce{A}]^p$ directly to derive linear 0th-, 1st-, 2nd-, and $p$-th order laws."
          },
          {
            "sectionId": "9-5",
            "sectionCode": "9.5",
            "label": "Coupled Linear ODE Systems",
            "context": "Solve reversible ($\\ce{A <=> B}$), parallel, and consecutive ($\\ce{A -> B -> C}$) first-order kinetic networks."
          }
        ],
        "searchTerms": [
          "Integrated rate laws for 0th-, 1st-, 2nd-order (single and mixed $\\ce{A + B}$), and general $p$-th order reactions",
          "Half-life scaling ($t_{1/2} \\propto [\\ce{A}]_0^{1-p}$), mean lifetime $\\tau = \\dfrac{1}{k}$, and fractional-life ratio $\\dfrac{t_{3/4}}{t_{1/2}}$",
          "Reversible first-order relaxation ($k_{\\mathrm{obs}} = k_1 + k_{-1}$, $K = \\dfrac{k_1}{k_{-1}}$) and parallel branching ($\\dfrac{[\\ce{B}]}{[\\ce{C}]} = \\dfrac{k_1}{k_2}$)",
          "Consecutive $\\ce{A -> B -> C}$ Bateman profile and peak intermediate time $t_{\\max} = \\dfrac{\\ln\\!\\left(\\dfrac{k_1}{k_2}\\right)}{k_1 - k_2}$",
          "Chemical Kinetics & Iodine Clock",
          "Separable Differential Equations",
          "Coupled Linear ODE Systems"
        ]
      },
      {
        "id": "chem-20-3",
        "chapterNumber": 20,
        "sectionCode": "20.3",
        "title": "Elementary Mechanisms, Pre-Equilibrium, Steady-State Approximation, Unimolecular Falloff, and Chain Reactions",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-13-2",
          "chem-20-2"
        ],
        "toolConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics & Iodine Clock",
            "context": "Compare experimental rate laws against multi-step pre-equilibrium and steady-state mechanistic predictions."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "9-5",
            "sectionCode": "9.5",
            "label": "Coupled Linear ODE Systems",
            "context": "Justify setting $\\dfrac{d[\\ce{I}]}{dt} \\approx 0$ for short-lived intermediates in multi-step ODE networks."
          }
        ],
        "searchTerms": [
          "Elementary molecularity (unimolecular, bimolecular, termolecular), rate-determining step (RDS), and pre-equilibrium approximation",
          "Steady-State Approximation ($\\mathrm{SSA}$, $\\dfrac{d[\\ce{I}]}{dt} \\approx 0$) for $\\ce{2 NO + O2 -> 2 NO2}$ and stratospheric ozone decay",
          "Lindemann-Hinshelwood unimolecular falloff kinetics ($\\dfrac{1}{k_{\\mathrm{uni}}} = \\dfrac{1}{k_\\infty} + \\dfrac{1}{k_1[\\ce{M}]}$)",
          "Free-radical chain mechanisms (initiation, propagation, inhibition, termination), Bodenstein-Lind $\\ce{H2 + Br2}$ law, and branched-chain explosions",
          "Chemical Kinetics & Iodine Clock",
          "Coupled Linear ODE Systems"
        ]
      },
      {
        "id": "chem-20-4",
        "chapterNumber": 20,
        "sectionCode": "20.4",
        "title": "Temperature Dependence, Collision Theory, Arrhenius Equation, and Eyring Transition-State Theory",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-6-5",
          "chem-13-2",
          "chem-20-2"
        ],
        "toolConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics & Iodine Clock",
            "context": "Extract Arrhenius activation energy $E_a$ and pre-exponential factor $A$ from $\\ln k$ versus $\\dfrac{1}{T}$ plots."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "5-1",
            "sectionCode": "5.1",
            "label": "Gibbs-Nernst Differentials",
            "context": "Link activation free energy $\\Delta^\\ddagger G^\\circ = \\Delta^\\ddagger H^\\circ - T\\Delta^\\ddagger S^\\circ$ to Eyring linear plots."
          }
        ],
        "searchTerms": [
          "Arrhenius equation $k = A\\exp\\!\\left(-\\dfrac{E_a}{RT}\\right)$, two-point ratio, and microscopic reversibility $\\Delta_{\\mathrm{r}} H^\\circ = E_{a,f} - E_{a,r}$",
          "Hard-sphere collision theory ($k = P Z_{AB}\\exp\\!\\left(-\\dfrac{E_a}{RT}\\right)$) and Smoluchowski liquid diffusion limit ($k_d = \\dfrac{8RT}{3\\eta}$)",
          "Eyring-Polanyi Transition-State Theory ($\\Delta^\\ddagger G^\\circ$, $\\Delta^\\ddagger H^\\circ$, $\\Delta^\\ddagger S^\\circ$) and associative vs. dissociative diagnostics",
          "Primary kinetic isotope effects ($\\mathrm{KIE} = \\dfrac{k_{\\ce{H}}}{k_{\\ce{D}}}$) from zero-point vibrational energy differences",
          "Chemical Kinetics & Iodine Clock",
          "Gibbs-Nernst Differentials"
        ]
      },
      {
        "id": "chem-20-5",
        "chapterNumber": 20,
        "sectionCode": "20.5",
        "title": "Enzyme Kinetics, Michaelis-Menten Saturation, Reversible Inhibition, and Allosteric Cooperativity",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-20-3",
          "chem-20-4"
        ],
        "toolConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics & Iodine Clock",
            "context": "Inspect hyperbolic saturation kinetics transitioning from first-order at low $[\\ce{S}]$ to zero-order $V_{\\max}$ at high $[\\ce{S}]$."
          }
        ],
        "searchTerms": [
          "Briggs-Haldane derivation of Michaelis-Menten kinetics ($v_0 = \\dfrac{V_{\\max}[\\ce{S}]}{K_M + [\\ce{S}]}$), turnover number $k_{\\mathrm{cat}}$, and catalytic efficiency $\\dfrac{k_{\\mathrm{cat}}}{K_M}$",
          "Lineweaver-Burk double-reciprocal plots and competitive, uncompetitive, noncompetitive, and mixed inhibition ($K_I$, $\\mathrm{IC}_{50}$)",
          "Sigmoidal allosteric cooperativity, Hill equation, Hill coefficient $n_H$, and switching sensitivity ratio $81^{1/n_H}$",
          "Chemical Kinetics & Iodine Clock"
        ]
      },
      {
        "id": "chem-20-6",
        "chapterNumber": 20,
        "sectionCode": "20.6",
        "title": "Homogeneous and Heterogeneous Catalysis, Langmuir-Hinshelwood Surface Kinetics, and Photochemistry",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-8-1",
          "chem-20-3",
          "chem-20-4"
        ],
        "toolConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics & Iodine Clock",
            "context": "Compare catalyzed versus uncatalyzed activation barriers and track saturation transitions in catalytic kinetics."
          }
        ],
        "searchTerms": [
          "Homogeneous vs. heterogeneous catalysis, turnover number ($\\mathrm{TON}$), turnover frequency ($\\mathrm{TOF}$), and Sabatier volcano principle",
          "Langmuir adsorption isotherm ($\\theta = \\dfrac{KP}{1 + KP}$), Langmuir-Hinshelwood self-poisoning, and Eley-Rideal surface kinetics",
          "Photochemical quantum yield ($\\Phi$), Stark-Einstein law, Jablonski competition, and Stern-Volmer luminescence quenching ($\\dfrac{\\tau_0}{\\tau} = 1 + k_q\\tau_0[\\ce{Q}]$)",
          "Chemical Kinetics & Iodine Clock"
        ]
      }
    ]
  },
  {
    "number": 21,
    "title": "Chemistry of the Main-Group Elements I: Groups 1, 2, 13, and 14",
    "subtitle": "Group 1 alkali metals, oxygen speciation, solvated electrons, and Solvay/Downs processes; Group 2 alkaline-earth diagonal relationships, opposing solubility trends, water hardness, and Dow magnesium extraction; Group 13 boron $\\mathrm{3c}$-$\\mathrm{2e}$ hydrides, Wade's rules, borates, and boron nitride; aluminum Bayer-Hall-Héroult metallurgy, amphoterism, III-V semiconductors, and thallium inert-pair chemistry; Group 14 carbon allotropes, Euler fullerene topology, and carbides; and silicates, zeolites, silicones, ultrapure silicon, and the tin/lead inert-pair effect.",
    "sections": [
      {
        "id": "chem-21-1",
        "chapterNumber": 21,
        "sectionCode": "21.1",
        "title": "Group 1 (Alkali Metals): Periodic Trends, Oxygen Speciation, Liquid Ammonia, and Industrial Processes",
        "status": "published",
        "estimatedMinutes": 45,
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
            "context": "Trace Group 1 atomic/ionic radii, first ionization energies $I_1$, and hydration enthalpies."
          },
          {
            "pageId": "flame-test",
            "label": "Flame Test & Emission Spectroscope",
            "context": "Observe characteristic $ns \\to np$ atomic flame emissions of $\\ce{Li}$ (crimson), $\\ce{Na}$ (yellow), $\\ce{K}$ (lilac), $\\ce{Rb}$, and $\\ce{Cs}$."
          }
        ],
        "searchTerms": [
          "Alkali metals ($ns^1$), Born-Haber lithium electrode potential paradox ($E^\\circ(\\ce{Li+/Li}) = -3.040\\;\\mathrm{V}$), and flame spectra",
          "Oxygen combustion speciation: normal oxide ($\\ce{Li2O}$), peroxide ($\\ce{Na2O2}$), and paramagnetic superoxides ($\\ce{KO2}$, $\\ce{O2^-}$)",
          "Solvated electrons in anhydrous liquid ammonia ($\\ce{e^-(NH3)}$), crown ethers, cryptands, alkalides, and electrides",
          "Downs-cell molten $\\ce{NaCl}/\\ce{CaCl2}$ electrolysis, Solvay soda-ash process ($\\ce{Na2CO3}$), and $\\ce{Li \\sim Mg}$ diagonal relationship",
          "Periodic Table of the Elements",
          "Flame Test & Emission Spectroscope"
        ]
      },
      {
        "id": "chem-21-2",
        "chapterNumber": 21,
        "sectionCode": "21.2",
        "title": "Group 2 (Alkaline-Earth Metals): $\\ce{Be \\sim Al}$ Diagonal Chemistry, Solubility Trends, Water Hardness, and Dow Magnesium",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-9-3",
          "chem-18-1",
          "chem-21-1"
        ],
        "toolConnections": [
          {
            "pageId": "periodic-table",
            "label": "Periodic Table of the Elements",
            "context": "Compare Group 2 ionic radii, hydration energies, and the $\\ce{Be \\sim Al}$ diagonal pairing."
          },
          {
            "pageId": "flame-test",
            "label": "Flame Test & Emission Spectroscope",
            "context": "Observe brick-red ($\\ce{Ca}$), crimson ($\\ce{Sr}$), and apple-green ($\\ce{Ba}$) alkaline-earth flame emissions."
          }
        ],
        "searchTerms": [
          "Alkaline-earth metals ($ns^2$), $\\ce{Be \\sim Al}$ diagonal relationship, polymeric $\\ce{BeCl2}$, and amphoteric $\\ce{Be(OH)2}$",
          "Opposing Group 2 solubility trends: $\\ce{M(OH)2}$ vs. $\\ce{MSO4}$ lattice-vs-hydration enthalpy balance and carbonate decomposition",
          "Temporary ($\\ce{Ca(HCO3)2}$) vs. permanent ($\\ce{CaSO4}, \\ce{MgSO4}$) water hardness in $\\mathrm{ppm}\\;\\ce{CaCO3}$ and zeolite ion exchange",
          "Industrial lime cycle ($\\ce{CaCO3 -> CaO -> Ca(OH)2}$), Dow seawater magnesium process, and Grignard reagents ($\\ce{RMgX}$)",
          "Periodic Table of the Elements",
          "Flame Test & Emission Spectroscope"
        ]
      },
      {
        "id": "chem-21-3",
        "chapterNumber": 21,
        "sectionCode": "21.3",
        "title": "Group 13 Part I (Boron): $\\mathrm{3c}$-$\\mathrm{2e}$ Boranes, Wade's Polyhedral Rules, Borates, and Boron Nitride",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-10-3",
          "chem-10-4",
          "chem-10-5",
          "chem-21-2"
        ],
        "searchTerms": [
          "Electron-deficient boron, $\\ce{B12}$ icosahedra, and three-center two-electron ($\\mathrm{3c}$-$\\mathrm{2e}$) banana bridges in diborane ($\\ce{B2H6}$)",
          "Wade's Polyhedral Skeletal Electron Pair Theory ($\\mathrm{PSEPT}$): closo ($n + 1$), nido ($n + 2$), arachno ($n + 3$) boranes and carboranes ($\\ce{C2B10H12}$)",
          "Inverted boron trihalide Lewis acidity ($\\ce{BF3 < BCl3 < BBr3}$) via $2p_\\pi$-$2p_\\pi$ back-donation, boric acid ($\\mathrm{p}K_a = 9.24$), and borax buffers",
          "Isoelectronic $\\ce{B-N}$ analogues: borazine ($\\ce{B3N3H6}$), hexagonal $h$-$\\ce{BN}$ insulator, and ultra-hard cubic $c$-$\\ce{BN}$"
        ]
      },
      {
        "id": "chem-21-4",
        "chapterNumber": 21,
        "sectionCode": "21.4",
        "title": "Group 13 Part II ($\\ce{Al, Ga, In, Tl}$): Bayer-Hall-Héroult Metallurgy, Amphoterism, III-V Semiconductors, and the Thallium Inert-Pair Effect",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-9-3",
          "chem-19-1",
          "chem-19-3",
          "chem-21-3"
        ],
        "toolConnections": [
          {
            "pageId": "electrolysis-lab",
            "label": "Electrolysis & Faraday Apparatus",
            "context": "Quantify aluminum mass yield and electrical energy demand in Hall-Héroult molten cryolite smelting."
          }
        ],
        "searchTerms": [
          "Bayer bauxite purification ($\\ce{[Al(OH)4]-}$), Hall-Héroult cryolite electrolysis ($\\ce{2 Al2O3 + 3 C -> 4 Al + 3 CO2}$), and Goldschmidt thermite",
          "Aqueous $\\ce{[Al(H2O)6]^{3+}}$ hydrolysis acidity ($\\mathrm{p}K_a = 4.97$), amphoteric $\\ce{Al(OH)3}$, dimeric $\\ce{Al2Cl6}$, and $\\ce{LiAlH4}$",
          "Gallium $d$-block (scandide) contraction, direct-bandgap III-V semiconductors ($\\ce{GaAs}, \\ce{GaN}$ LEDs), and thallium $6s^2$ inert-pair effect ($\\ce{Tl+(I3^-)}$)",
          "Electrolysis & Faraday Apparatus"
        ]
      },
      {
        "id": "chem-21-5",
        "chapterNumber": 21,
        "sectionCode": "21.5",
        "title": "Group 14 Part I (Carbon): Allotropes, Nanocarbons, Euler Fullerene Topology, Carbides, and Inorganic Oxides",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-11-6",
          "chem-12-5",
          "chem-13-2"
        ],
        "toolConnections": [
          {
            "pageId": "huckel-mo",
            "label": "Hückel π Orbitals, Frost Circles & Bands",
            "context": "Visualize delocalized $sp^2$ $\\pi$-bands underlying graphite conductivity and graphene Dirac cones."
          }
        ],
        "searchTerms": [
          "Carbon allotropes: diamond ($sp^3$), graphite ($sp^2$, thermodynamic standard state), graphene, fullerenes ($\\ce{C60}$), and carbon nanotubes",
          "High-pressure graphite-to-diamond equilibrium ($1.54\\;\\mathrm{GPa}$) and Euler's theorem ($F_5 = 12$, $F_6 = \\dfrac{V - 20}{2}$)",
          "Ionic carbides (methanides $\\ce{Al4C3}$, acetylides $\\ce{CaC2}$), covalent carbides ($\\ce{SiC}, \\ce{B4C}$), and interstitial metallic carbides ($\\ce{WC}$)",
          "Carbon monoxide ($\\ce{CO}$) $\\pi$-acceptor bonding, water-gas shift, supercritical $\\ce{CO2}$, and pseudohalides ($\\ce{CN-}, \\ce{OCN-}, \\ce{SCN-}$)",
          "Hückel π Orbitals, Frost Circles & Bands"
        ]
      },
      {
        "id": "chem-21-6",
        "chapterNumber": 21,
        "sectionCode": "21.6",
        "title": "Group 14 Part II ($\\ce{Si, Ge, Sn, Pb}$): Silicates, Zeolites, Silicones, Semiconductor Silicon, and the Inert-Pair Effect",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-12-5",
          "chem-19-1",
          "chem-21-5"
        ],
        "searchTerms": [
          "Bond-enthalpy proof of molecular $\\ce{CO2}$ vs. network $\\ce{SiO2}$, hypervalent $\\ce{SiCl4}$ hydrolysis, and Siemens/Czochralski ultrapure silicon",
          "Systematic silicate taxonomy ($\\dfrac{\\mathrm{O}}{\\mathrm{Si}} = 4 - \\dfrac{1}{2}N_{\\mathrm{bridge}}$): orthosilicates, pyroxenes, amphiboles, mica sheets, quartz, and zeolites",
          "Silicone polysiloxane polymers ($\\ce{-(R2SiO)_n-}$) via Müller-Rochow direct synthesis and feldspar/zeolite aluminosilicate ion exchange",
          "Tin allotropy ($\\beta$-$\\ce{Sn}$ vs. $\\alpha$-$\\ce{Sn}$), Group 14 $6s^2$ inert-pair effect ($\\ce{Sn^{2+}}$ vs. $\\ce{PbO2}$), and mixed-valence $\\ce{Pb3O4}$"
        ]
      }
    ]
  },
  {
    "number": 22,
    "title": "Chemistry of the Main-Group Elements II: Groups 18, 17, 16, 15, and Hydrogen",
    "subtitle": "Hydrogen isotopes, kinetic isotope effects, and hydrides; Group 18 noble-gas fluorides and 3c-4e hypervalent bonding; Group 17 halogen redox, interhalogens, and oxoacids; Group 16 dioxygen, ozone, hydrogen peroxide, sulfur allotropes, and the Contact process; and Group 15 nitrogen fixation, Ostwald catalysis, phosphorus oxoacids, and heavy pnictogens.",
    "sections": [
      {
        "id": "chem-22-1",
        "chapterNumber": 22,
        "sectionCode": "22.1",
        "title": "Hydrogen: Isotopes, Kinetic Isotope Effects, Binary Hydrides, and Industrial Production",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-10-4",
          "chem-10-5",
          "chem-11-5",
          "chem-15-3",
          "chem-18-1"
        ],
        "searchTerms": [
          "Protium ($\\ce{^1H}$), deuterium ($\\ce{^2H}$), tritium ($\\ce{^3H}$), ortho/para-$\\ce{H2}$, and primary kinetic isotope effect ($\\dfrac{k_{\\mathrm{H}}}{k_{\\mathrm{D}}}$)",
          "Saline ionic hydrides ($\\ce{NaH, CaH2}$), covalent molecular hydrides ($\\ce{B2H6, CH4, NH3, H2O, HF}$), and interstitial hydrides ($\\ce{PdH_x, LaNi5H6}$)",
          "Steam methane reforming (SMR), water-gas shift reaction, green water electrolysis, and hydrogen gravimetric vs. volumetric energy density",
          "Primary Kinetic Isotope Effect (Harmonic ZPE)",
          "Saline Hydride Hydrolysis",
          "Calcium Hydride Portable Hydrogen Generator"
        ]
      },
      {
        "id": "chem-22-2",
        "chapterNumber": 22,
        "sectionCode": "22.2",
        "title": "Group 18 (Noble Gases): Cryogenic Properties, Bartlett's Discovery, Xenon Fluorides, and 3c-4e Bonding",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-10-4",
          "chem-11-2",
          "chem-11-4",
          "chem-11-5",
          "chem-12-2"
        ],
        "searchTerms": [
          "Noble-gas boiling points, polarizability, superfluid $\\ce{^4He}$ ($\\lambda$-point $2.17\\;\\mathrm{K}$), and Neil Bartlett's 1962 oxidation of $\\ce{Xe}$ with $\\ce{PtF6}$",
          "Xenon fluoride synthesis ($\\ce{XeF2, XeF4, XeF6}$), redox disproportionation vs. non-redox hydrolysis to $\\ce{XeO3}$, and fluoride donor-acceptor chemistry",
          "VSEPR shapes ($\\ce{XeF2}$ linear, $\\ce{XeF4}$ square planar, $\\ce{XeOF4}$ square pyramidal, $\\ce{XeO3}$ trigonal pyramidal) and Rundle-Pimentel $\\mathrm{3c}$-$\\mathrm{4e}$ hypervalent bonding",
          "Xenon Hexafluoride Hydrolysis (Non-Redox)",
          "Rundle-Pimentel 3c-4e Bond Order",
          "Born-Haber Feasibility of $\\ce{Xe+[PtF6]-}$ vs. $\\ce{Ar+[PtF6]-}$"
        ]
      },
      {
        "id": "chem-22-3",
        "chapterNumber": 22,
        "sectionCode": "22.3",
        "title": "Group 17 (Halogens): Periodic Anomalies, Redox Disproportionation, Interhalogens, and Oxoacids",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-11-2",
          "chem-16-3",
          "chem-19-1",
          "chem-19-3"
        ],
        "searchTerms": [
          "Fluorine anomaly (weak $\\ce{F-F}$ bond, lower electron affinity than $\\ce{Cl}$, highest $E^\\circ = +2.87\\;\\mathrm{V}$ via $\\ce{F-}$ hydration) and Moissan electrolysis",
          "Chlorine Latimer disproportionation in cold vs. hot $\\ce{NaOH}$ ($\\ce{ClO-}$ bleach vs. $\\ce{ClO3-}$) and acid comproportionation hazard",
          "Interhalogens ($\\ce{ClF3, BrF3, BrF5, IF7}$), triiodide ($\\ce{I3-}$), and halogen oxoacids ($\\ce{HOCl}$ to $\\ce{HClO4}$) via Pauling's $\\mathrm{p}K_{a1} \\approx 8 - 5p$ rule",
          "Halogen Aqueous Reduction Enthalpy Cycle",
          "Bleach Disproportionation vs. Acid Hazard",
          "Pauling First Rule for Oxoacid Strength"
        ]
      },
      {
        "id": "chem-22-4",
        "chapterNumber": 22,
        "sectionCode": "22.4",
        "title": "Group 16 Part I (Oxygen): Dioxygen Magnetism, Ozone Photochemistry, Hydrogen Peroxide, and Oxide Classes",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-11-3",
          "chem-11-4",
          "chem-14-4",
          "chem-19-1",
          "chem-19-2"
        ],
        "searchTerms": [
          "Paramagnetic triplet dioxygen ($\\ce{^3\\Sigma_g^- O2}$), singlet oxygen ($\\ce{^1\\Delta_g}$), bent ozone ($\\ce{O3}$), Chapman cycle, and catalytic $\\ce{Cl\\cdot}/\\ce{NO\\cdot}$ ozone depletion",
          "Hydrogen peroxide ($\\ce{H2O2}$) gauche structure, Latimer oxidant/reductant versatility, catalytic disproportionation, and anthraquinone process",
          "Periodic classification of basic, amphoteric, acidic, neutral, peroxide, and superoxide binary oxides ($\\ce{CrO -> Cr2O3 -> CrO3}$)",
          "Stratospheric Photodissociation Threshold",
          "Hydrogen Peroxide Disproportionation",
          "Photodissociation Threshold Wavelengths of $\\ce{O2}$ and $\\ce{O3}$"
        ]
      },
      {
        "id": "chem-22-5",
        "chapterNumber": 22,
        "sectionCode": "22.5",
        "title": "Group 16 Part II (Sulfur, Selenium, Tellurium): Allotropes, Contact Process, Sulfur Oxoacids, and Halides",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-11-2",
          "chem-15-3",
          "chem-15-4",
          "chem-19-1"
        ],
        "searchTerms": [
          "Sulfur catenation ($\\alpha$-$\\ce{S8}$, $\\beta$-$\\ce{S8}$, ring-opening viscosity spike at $159^\\circ\\mathrm{C}$ to plastic sulfur) and Claus sour-gas sulfur recovery",
          "Contact process for $\\ce{H2SO4}$ ($\\ce{V2O5}$ catalysis at $450^\\circ\\mathrm{C}$, oleum $\\ce{H2S2O7}$ absorption) and dual acidic, dehydrating, and oxidizing reactivity",
          "Thiosulfate ($\\ce{S2O3^{2-}}$) iodometry, peroxodisulfate ($\\ce{S2O8^{2-}}$), seesaw $\\ce{SF4}$ vs. kinetically inert octahedral $\\ce{SF6}$, and $\\ce{Se}/\\ce{Te}$ semiconductors",
          "Contact Process Key Steps",
          "Claus Sulfur Recovery",
          "Thermodynamic Instability vs. Kinetic Inertness of $\\ce{SF6}$"
        ]
      },
      {
        "id": "chem-22-6",
        "chapterNumber": 22,
        "sectionCode": "22.6",
        "title": "Group 15 (Pnictogens: $\\ce{N, P, As, Sb, Bi}$): Nitrogen Fixation, Ostwald Cycle, Phosphorus Oxoacids, and Heavy Pnictogens",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-11-4",
          "chem-15-3",
          "chem-17-1",
          "chem-19-1",
          "chem-21-4",
          "chem-21-6"
        ],
        "searchTerms": [
          "Dinitrogen ($\\ce{N#N}$) kinetic wall, Haber-Bosch ammonia synthesis, Ostwald nitric acid cycle, $\\ce{N2O4 <=> 2 NO2}$, and dilute vs. concentrated $\\ce{HNO3}$ redox",
          "White ($\\ce{P4}$ $60^\\circ$ strain), red, and black phosphorus allotropes; ionic solid $\\ce{PCl5}$ ($\\ce{[PCl4]+[PCl6]-}$); and cage oxides $\\ce{P4O6}$, $\\ce{P4O10}$",
          "Phosphorus oxoacid proticity ($\\ce{H3PO4}$ triprotic, $\\ce{H3PO3}$ diprotic, $\\ce{H3PO2}$ monoprotic), polyphosphates/ATP, $\\ce{As/Sb/Bi}$, and $\\ce{Bi^{V}}$ inert-pair oxidant $\\ce{NaBiO3}$",
          "Ostwald Nitric Acid Cycle",
          "Phosphorus Oxoacid Proticity Series",
          "Bismuth(V) Inert-Pair Oxidation"
        ]
      }
    ]
  },
  {
    "number": 23,
    "title": "The Transition Elements",
    "subtitle": "d-block electron configurations, lanthanide contraction, and spin-only magnetism; Ellingham diagrams and transition-metal metallurgy; Frost/Latimer redox chemistry of first-row metals; heavy 4d/5d metals, quadruple bonds, and f-block lanthanides/actinides; organometallic 18-electron and Dewar-Chatt-Duncanson bonding; and homogeneous/heterogeneous catalysis.",
    "sections": [
      {
        "id": "chem-23-1",
        "chapterNumber": 23,
        "sectionCode": "23.1",
        "title": "Periodic Properties of the $d$-Block: Electron Configurations, Lanthanide Contraction, and Magnetism",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-9-1",
          "chem-9-3",
          "chem-9-4"
        ],
        "toolConnections": [
          {
            "pageId": "periodic-table",
            "label": "Periodic Table of the Elements",
            "context": "Inspect $3d$, $4d$, and $5d$ electron configurations, atomic radii, densities, and maximum oxidation states."
          }
        ],
        "searchTerms": [
          "Neutral vs. cationic $d$-block configurations ($ns$ ionizes before $(n-1)d$, $\\ce{Cr/Cu}$ anomalies) and metallic cohesive strength peaking at Group 6 ($\\ce{W}$)",
          "Lanthanide contraction ($4f$ poor shielding), $4d/5d$ twins ($\\ce{Zr/Hf}$, $\\ce{Nb/Ta}$), extreme $5d$ densities ($\\ce{Os, Ir}$), and relativistic gold color & liquid mercury",
          "Oxidation-state maxima ($3d$ vs. $4d/5d$: $\\ce{MnO4-}$ vs. $\\ce{ReO4-}$, $\\ce{OsO4}$) and spin-only magnetic moments ($\\mu_{\\mathrm{so}} = \\sqrt{n(n+2)}\\;\\mu_B$)",
          "Spin-Only Magnetic Moment",
          "d-Block Cation Ionization Order",
          "Periodic Table of the Elements"
        ]
      },
      {
        "id": "chem-23-2",
        "chapterNumber": 23,
        "sectionCode": "23.2",
        "title": "Transition-Metal Metallurgy: Ellingham Diagrams, Pyrometallurgy, Hydrometallurgy, and Refining",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-13-2",
          "chem-19-1",
          "chem-19-5",
          "chem-23-1"
        ],
        "toolConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Gibbs Energy & Temperature Crossovers",
            "context": "Explore linear $\\Delta G^\\circ(T) = \\Delta H^\\circ - T\\Delta S^\\circ$ lines that govern Ellingham metal-oxide reduction crossovers."
          },
          {
            "pageId": "electrolysis-lab",
            "label": "Faraday Electrolysis & Electrorefining",
            "context": "Simulate copper electrorefining current efficiency and cathode mass deposition."
          }
        ],
        "searchTerms": [
          "Ellingham diagrams ($\\Delta_f G^\\circ$ per $\\mathrm{mol}\\;\\ce{O2}$ vs. $T$), downward $\\ce{2 C + O2 -> 2 CO}$ slope, and carbothermic reduction crossovers",
          "Blast-furnace ironmaking ($\\ce{Fe2O3 + 3 CO -> 2 Fe + 3 CO2}$, $\\ce{CaSiO3}$ slag), basic oxygen steelmaking, and copper matte smelting & electrorefining anode slimes",
          "Kroll titanium process ($\\ce{TiCl4 + 2 Mg}$), Mond nickel carbonyl refining ($\\ce{Ni(CO)4}$), Van Arkel-de Boer iodide refining, and gold cyanidation",
          "Ellingham Line Slope & Crossover",
          "Blast Furnace Hematite Reduction & Slagging",
          "Kroll Titanium & Mond Nickel Processes"
        ]
      },
      {
        "id": "chem-23-3",
        "chapterNumber": 23,
        "sectionCode": "23.3",
        "title": "Descriptive First-Row ($3d$) Chemistry: Frost Diagrams, Chromium, Manganese, Iron, and Coinage Metals",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-19-1",
          "chem-19-2",
          "chem-19-4",
          "chem-23-1"
        ],
        "toolConnections": [
          {
            "pageId": "pourbaix-diagram",
            "label": "Pourbaix E-pH Stability Diagrams",
            "context": "Visualize how $\\mathrm{pH}$ controls aqueous $\\ce{Fe^{2+}}/\\ce{Fe^{3+}}/\\ce{Fe2O3}$ and $\\ce{Mn^{2+}}/\\ce{MnO2}/\\ce{MnO4-}$ stability fields."
          }
        ],
        "searchTerms": [
          "Frost diagrams ($N E^\\circ$ vs. $N$): slope equals $E^\\circ$, troughs as stable states, convex peaks for spontaneous disproportionation",
          "Chromate/dichromate non-redox $\\mathrm{pH}$ equilibrium ($\\ce{2 CrO4^{2-} + 2 H+ <=> Cr2O7^{2-} + H2O}$) and $\\mathrm{pH}$-controlled $\\ce{MnO4-}$ reductions ($\\ce{Mn^{2+}}$, $\\ce{MnO2}$, $\\ce{MnO4^{2-}}$)",
          "Iron hydrolysis, Prussian blue intervalence charge transfer, and aqueous $\\ce{Cu+}$ disproportionation ($K_{\\mathrm{disp}} = 1.27 \\times 10^6$) vs. $\\ce{CuI}$ stabilization",
          "Frost Diagram Slope Identity",
          "Chromate-Dichromate Non-Redox Equilibrium",
          "Aqueous Copper(I) Disproportionation"
        ]
      },
      {
        "id": "chem-23-4",
        "chapterNumber": 23,
        "sectionCode": "23.4",
        "title": "Heavier $4d/5d$ Metals, Quadruple Metal-Metal Bonds, and the $f$-Block (Lanthanides & Actinides)",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-11-4",
          "chem-19-1",
          "chem-23-1"
        ],
        "toolConnections": [
          {
            "pageId": "periodic-table",
            "label": "Periodic Table ($4d/5d$ & $f$-Block)",
            "context": "Compare $4f$ lanthanides and $5f$ actinides alongside heavy $4d/5d$ transition series."
          },
          {
            "pageId": "molecular-orbitals",
            "label": "MO Energy Diagrams & $\\sigma, \\pi, \\delta$ Bonds",
            "context": "Review bonding/antibonding orbital symmetry underlying $\\sigma^2 \\pi^4 \\delta^2$ quadruple metal-metal bonds."
          }
        ],
        "searchTerms": [
          "Polyoxometalates ($\\ce{Mo/W}$), platinum-group metals, aqua regia dissolution of gold ($\\ce{[AuCl4]-}$), and medicinal cisplatin",
          "Quadruple metal-metal bonds in $\\ce{[Re2Cl8]^{2-}}$ ($\\sigma^2 \\pi^4 \\delta^2$, $\\mathrm{BO} = 4$) and eclipsed $D_{4h}$ conformation proving $\\cos(2\\theta)$ $\\delta$-overlap",
          "Lanthanides ($4f$ core shielding, $+3$ uniformity, $\\ce{Ce^{4+}/Eu^{2+}}$, Lande spin-orbit $\\mu_{\\mathrm{eff}} = g_J\\sqrt{J(J+1)}\\;\\mu_B$, $\\ce{Gd^{3+}}$ MRI) vs. actinides ($\\ce{UO2^{2+}}$)",
          "Quadruple Bond Configuration & Angular Overlap",
          "Lanthanide Spin-Orbit Magnetic Moment"
        ]
      },
      {
        "id": "chem-23-5",
        "chapterNumber": 23,
        "sectionCode": "23.5",
        "title": "Organometallic Bonding: The 18-Electron Rule, Metal Carbonyls, Metallocenes, and Dewar-Chatt-Duncanson Backbonding",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-11-4",
          "chem-23-1"
        ],
        "toolConnections": [
          {
            "pageId": "dewar-chatt-duncanson",
            "label": "Dewar-Chatt-Duncanson (η2-Alkene) Model",
            "context": "Visualize synergistic $\\pi \\to d_\\sigma$ donation and $d_\\pi \\to \\pi^*$ backbonding lengthening $\\ce{C=C}$ and lowering $\\tilde{\\nu}(\\ce{CO})$."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "3-4",
            "sectionCode": "3.4",
            "label": "Two-State Orbital Diagonalization",
            "context": "Model synergistic ligand-to-metal $\\sigma$-donation and metal-to-ligand $\\pi^*$-backbonding via $2 \\times 2$ orbital mixing."
          }
        ],
        "searchTerms": [
          "18-electron rule (neutral and ionic counting), hapticity ($\\eta^2, \\eta^5, \\eta^6$), metal-metal bond formula $N_{\\mathrm{M-M}} = \\dfrac{18n - N_{\\mathrm{tot}}}{2}$, and $16\\;e^-$ square-planar $d^8$ complexes",
          "Dewar-Chatt-Duncanson synergistic $\\sigma$-donation and $d_\\pi \\to \\pi^*$ backbonding, IR $\\tilde{\\nu}(\\ce{CO})$ diagnostics, and Zeise's salt $\\eta^2$-alkenes",
          "Metallocenes (ferrocene $18\\;e^-$ vs. cobaltocene $19\\;e^-$ and nickelocene $20\\;e^-$) and Roald Hoffmann's isolobal analogy ($\\ce{Mn(CO)5 <-> CH3\\cdot}$)",
          "18-Electron Rule (Neutral Counting)",
          "Metal-Metal Bond Count in $18\\;e^-$ Clusters",
          "Dewar-Chatt-Duncanson (η2-Alkene) Model",
          "Two-State Orbital Diagonalization"
        ]
      },
      {
        "id": "chem-23-6",
        "chapterNumber": 23,
        "sectionCode": "23.6",
        "title": "Organometallic Reaction Mechanisms and Industrial Transition-Metal Catalysis",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-14-4",
          "chem-15-3",
          "chem-23-5"
        ],
        "toolConnections": [
          {
            "pageId": "dewar-chatt-duncanson",
            "label": "Dewar-Chatt-Duncanson Alkene Activation",
            "context": "Connect $\\eta^2$-alkene coordination and $\\pi^*$ activation to Wilkinson hydrogenation and Ziegler-Natta polymerization."
          }
        ],
        "searchTerms": [
          "Elementary organometallic steps: ligand dissociation, oxidative addition, reductive elimination, 1,1- and 1,2-migratory insertion, and $\\beta$-hydride elimination",
          "Homogeneous catalytic cycles: Wilkinson's hydrogenation ($\\ce{RhCl(PPh3)3}$), Monsanto/Cativa acetic acid, Suzuki-Miyaura $\\ce{Pd(0)}$ cross-coupling, and Grubbs olefin metathesis",
          "Sabatier volcano principle, Ziegler-Natta Cossee-Arlman stereoregular alkene polymerization, automotive three-way converters, and turnover number (TON) / frequency (TOF)",
          "Catalytic Turnover Number & Frequency",
          "Oxidative Addition vs. Migratory Insertion Bookkeeping"
        ]
      }
    ]
  },
  {
    "number": 24,
    "title": "Complex Ions and Coordination Compounds",
    "subtitle": "Werner coordination theory, IUPAC nomenclature, ligand denticity, and the chelate effect; structural, geometric, and chiral optical isomerism; Crystal Field Theory (Oh, Td, D4h), CFSE, high/low spin, and spinels; Ligand Field MO Theory and Jahn-Teller distortions; UV-Vis d-d spectroscopy, selection rules, and charge transfer; and HSAB, substitution kinetics, the trans effect, and electron transfer.",
    "sections": [
      {
        "id": "chem-24-1",
        "chapterNumber": 24,
        "sectionCode": "24.1",
        "title": "Werner's Coordination Theory, IUPAC Nomenclature, Ligand Denticity, and the Chelate Effect",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-10-5",
          "chem-16-6",
          "chem-18-3",
          "chem-23-1"
        ],
        "toolConnections": [
          {
            "pageId": "speciation-equilibria",
            "label": "Complexation & EDTA Conditional Speciation",
            "context": "Track $\\mathrm{pH}$-dependent $\\alpha_{\\ce{Y^{4-}}}$ fractions governing conditional $\\ce{EDTA^{4-}}$ metal-chelate stability."
          }
        ],
        "searchTerms": [
          "Distinguish **primary valence** (metal oxidation state) from **secondary valence** (coordination number $\\mathrm{CN}$) in Alfred Werner's theory, and apply systematic **IUPAC nomenclature** to cationic, neutral, and anionic complexes.",
          "Classify monodentate, ambidentate ($\\ce{NO2-}$, $\\ce{SCN-}$), bidentate ($\\ce{en}$, $\\ce{ox^{2-}}$, $\\ce{bpy}$), hexadentate ($\\ce{EDTA^{4-}}$), and macrocyclic (porphyrin) ligands along with common coordination geometries ($\\mathrm{CN} = 2, 4, 5, 6$).",
          "Quantify the entropically driven **chelate effect** ($\\Delta_{\\mathrm{r}} S^\\circ > 0$), stepwise ($K_n$) vs. cumulative ($\\beta_n$) formation constants, and **conditional $\\ce{EDTA^{4-}}$ formation constants** ($K_f' = \\alpha_{\\ce{Y^{4-}}} K_f$).",
          "1. Werner's Coordination Theory and Systematic IUPAC Nomenclature",
          "2. Ligand Denticity, Donor Atoms, and Coordination Geometries",
          "3. Stepwise Equilibria, the Chelate Effect, and Conditional $\\ce{EDTA^{4-}}$ Stability",
          "Stepwise & Cumulative Formation Constants",
          "Conditional EDTA Formation Constant",
          "Werner Precipitation Deduction and Systematic IUPAC Nomenclature",
          "Quantifying the Enthalpy and Entropy of the Chelate Effect",
          "Conditional $\\ce{EDTA^{4-}}$ Stability Constant and Water Hardness Assay",
          "Complexation & EDTA Conditional Speciation"
        ]
      },
      {
        "id": "chem-24-2",
        "chapterNumber": 24,
        "sectionCode": "24.2",
        "title": "Isomerism and Symmetry in Coordination Complexes: Structural, Geometric, and Optical Stereoisomers",
        "status": "published",
        "estimatedMinutes": 45,
        "visualId": "chem-optical-isomers",
        "prerequisites": [
          "chem-11-2",
          "chem-24-1"
        ],
        "toolConnections": [
          {
            "pageId": "molecular-geometry",
            "label": "3D Molecular Geometry & Symmetry Explorer",
            "context": "Inspect cis/trans, fac/mer, and chiral octahedral propeller geometries in 3D."
          }
        ],
        "searchTerms": [
          "Classify and construct all four classes of **constitutional (structural) isomers**: **ionization**, **hydrate (solvate)**, **linkage** (nitrito-$\\kappa N$, $\\ce{M-NO2}$, vs. nitrito-$\\kappa O$, $\\ce{M-ONO}$), and **coordination** isomers.",
          "Identify **geometric stereoisomers** in square-planar ($\\mathit{cis}$- and $\\mathit{trans}\\text{-}[\\mathrm{MA}_2\\mathrm{B}_2]$) and octahedral complexes ($\\mathit{cis}$- and $\\mathit{trans}\\text{-}[\\mathrm{MA}_4\\mathrm{B}_2]$, $\\mathit{fac}$- and $\\mathit{mer}\\text{-}[\\mathrm{MA}_3\\mathrm{B}_3]$, where $\\mathrm{M}$ is a metal center and $\\mathrm{A, B}$ are distinct monodentate ligands), and distinguish them experimentally via dipole moments, IR bands, and NMR.",
          "Diagnose **chirality (optical isomerism)** by testing for improper rotation axes ($S_n$, including mirror planes $\\sigma$ and inversion $i$), assign **$\\Delta/\\Lambda$** propeller handedness, and enumerate stereoisomers of mixed-chelate complexes.",
          "1. Constitutional (Structural) Isomerism in Coordination Compounds",
          "2. Geometric Stereoisomerism: $\\mathit{cis}/\\mathit{trans}$ and $\\mathit{fac}/\\mathit{mer}$",
          "3. Optical Isomerism (Chirality) and $\\Delta/\\Lambda$ Helical Nomenclature",
          "Symmetry Criterion for Optical Activity (Chirality)",
          "Canonical Octahedral Stereoisomer Counts",
          "Enumerating All Stereoisomers of $\\ce{[Co(en)2Cl2]+}$ and $\\ce{[Co(en)(NH3)2Cl2]+}$",
          "Spectroscopic Distinction of $\\mathit{fac}$ vs. $\\mathit{mer}$ $\\ce{[Co(NH3)3(NO2)3]}$ and $\\mathit{cis}$ vs. $\\mathit{trans}$ $\\ce{[Pt(NH3)2Cl2]}$",
          "Stereoisomers of Unsymmetrical Tris-Chelate $\\ce{[Co(gly)3]}$",
          "3D Molecular Geometry & Symmetry Explorer"
        ]
      },
      {
        "id": "chem-24-3",
        "chapterNumber": 24,
        "sectionCode": "24.3",
        "title": "Crystal Field Theory (CFT): $O_h$, $T_d$, and $D_{4h}$ Splittings, CFSE, High/Low Spin, and Spinels",
        "status": "published",
        "estimatedMinutes": 50,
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
            "context": "Inspect $d$-orbital energy ladders across $O_h$, $T_d$, and $D_{4h}$, spin pairing $P$, CFSE, and magnetic moments."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "11-2",
            "sectionCode": "11.2",
            "label": "Rotated d-Orbital Tensors",
            "context": "Transform quadratic $d$-orbital harmonics under octahedral and tetrahedral ligand fields."
          }
        ],
        "searchTerms": [
          "Derive **octahedral ($O_h$)** ($t_{2g} = -\\dfrac{2}{5}\\Delta_o$, $e_g = +\\dfrac{3}{5}\\Delta_o$), inverted **tetrahedral ($T_d$)** ($\\Delta_t = \\dfrac{4}{9}\\Delta_o$), and **square-planar ($D_{4h}$)** crystal-field splittings preserving the **barycenter**.",
          "Compute **Crystal Field Stabilization Energy ($\\mathrm{CFSE}$)** and compare $\\Delta_o$ vs. spin-pairing energy $P$ to predict **high-spin** vs. **low-spin** configurations for $d^4\\text{ to }d^7$ octahedral complexes across $3d$, $4d$, and $5d$ metals.",
          "Explain thermodynamic signatures of $\\mathrm{CFSE}$, including the **double-hump curve** of $M^{2+}$ hydration enthalpies and **normal vs. inverse spinel ($\\ce{AB2O4}$)** crystal structures via Octahedral Site Preference Energy ($\\mathrm{OSPE}$).",
          "1. Octahedral ($O_h$) Splitting, Barycenter Conservation, and High-Spin vs. Low-Spin",
          "2. Factors Controlling $\\Delta_o$ and the Spectrochemical Series",
          "3. Tetrahedral ($T_d$), Square-Planar ($D_{4h}$), Double-Hump Curves, and Spinels",
          "Octahedral CFSE & Spin-Crossover Condition",
          "Tetrahedral Splitting & CFSE",
          "Quantitative High-Spin vs. Low-Spin Competition in $\\ce{[Fe(H2O)6]^{2+}}$ and $\\ce{[Fe(CN)6]^{4-}}$",
          "Predicting Normal vs. Inverse Spinel Structures for $\\ce{Fe3O4}$, $\\ce{Mn3O4}$, and $\\ce{Co3O4}$",
          "Tetrahedral $\\ce{[NiCl4]^{2-}}$ vs. Square-Planar $\\ce{[Ni(CN)4]^{2-}}$ and $\\ce{[PtCl4]^{2-}}$",
          "Crystal Field Splitting & Spin-State Explorer",
          "Rotated d-Orbital Tensors"
        ]
      },
      {
        "id": "chem-24-4",
        "chapterNumber": 24,
        "sectionCode": "24.4",
        "title": "Ligand Field MO Theory, $\\pi$-Bonding Origins of the Spectrochemical Series, and Jahn-Teller Distortions",
        "status": "published",
        "estimatedMinutes": 45,
        "visualId": "chem-lft-jahn-teller",
        "prerequisites": [
          "chem-11-4",
          "chem-23-5",
          "chem-24-3"
        ],
        "toolConnections": [
          {
            "pageId": "crystal-field",
            "label": "Crystal Field & Tetragonal Jahn-Teller Explorer",
            "context": "Visualize $z$-out tetragonal splitting of $e_g$ and $t_{2g}$ levels in $d^9$ $\\ce{Cu^{2+}}$ and high-spin $d^4$ $\\ce{Cr^{2+}}$."
          },
          {
            "pageId": "molecular-orbitals",
            "label": "MO Energy Diagrams & Sigma/Pi Mixing",
            "context": "Compare $\\sigma$-only, $\\pi$-donor, and $\\pi$-acceptor ligand field interactions controlling $\\Delta_o$."
          }
        ],
        "searchTerms": [
          "Construct the **octahedral Ligand Field MO diagram** ($\\sigma$-only) showing how $6$ ligand group orbitals ($a_{1g} + t_{1u} + e_g$) leave metal $t_{2g}$ nonbonding and push $e_g^*$ antibonding to define $\\Delta_o$.",
          "Explain why electrostatic CFT fails on the **spectrochemical series** ($\\ce{I- < Cl- < H2O < NH3 < CN- < CO}$), and prove via **LFT $\\pi$-bonding** why $\\pi$-donors shrink $\\Delta_o$ while $\\pi$-acceptors enlarge $\\Delta_o$.",
          "Apply the **Jahn-Teller theorem** to predict strong axial elongation in unequally occupied $e_g$ complexes ($d^9$, high-spin $d^4$, low-spin $d^7$), quantify the stabilization energy $-\\dfrac{1}{2}\\delta_1$, and explain anomalous $\\ce{Cu^{2+}}$ amine stability.",
          "1. Octahedral $\\sigma$-Only Ligand Field Molecular Orbital Diagram",
          "2. $\\pi$-Donor vs. $\\pi$-Acceptor Ligands: Origin of the Spectrochemical Series",
          "3. The Jahn-Teller Theorem and Tetragonal Elongation",
          "LFT Frontier Splitting Gap",
          "Tetragonal Jahn-Teller Stabilization ($e_g^1$ or $e_g^3$)",
          "Explaining $\\Delta_o(\\ce{CO}) > \\Delta_o(\\ce{NH3}) > \\Delta_o(\\ce{Cl-})$ via LFT $\\pi$-Bonding",
          "Calculating Jahn-Teller Stabilization Energies Across $d^3, d^4, d^8,$ and $d^9$",
          "Anomalous Stepwise Formation Constants of $\\ce{[Cu(NH3)_n(H2O)_{6-n}]^{2+}}$",
          "Crystal Field & Tetragonal Jahn-Teller Explorer",
          "MO Energy Diagrams & Sigma/Pi Mixing"
        ]
      },
      {
        "id": "chem-24-5",
        "chapterNumber": 24,
        "sectionCode": "24.5",
        "title": "Electronic Spectroscopy of Complexes: $d$-$d$ Colors, Selection Rules, Charge-Transfer Bands, and Racah $B$",
        "status": "published",
        "estimatedMinutes": 45,
        "visualId": "chem-uvvis-color-selection",
        "prerequisites": [
          "chem-8-1",
          "chem-24-3",
          "chem-24-4"
        ],
        "toolConnections": [
          {
            "pageId": "spectrophotometry",
            "label": "UV-Vis Spectrophotometry & Beer-Lambert Lab",
            "context": "Compare molar absorptivities $\\varepsilon$ across spin-forbidden, Laporte-forbidden $d$-$d$, and allowed charge-transfer bands."
          },
          {
            "pageId": "crystal-field",
            "label": "Crystal Field Color & Splitting Explorer",
            "context": "Convert $\\lambda_{\\max}$ directly into $\\Delta_o$ and inspect the complementary visible color wheel."
          }
        ],
        "searchTerms": [
          "Convert visible absorption peak wavelength $\\lambda_{\\max}$ into wavenumber $\\tilde{\\nu}$ and molar crystal-field splitting $\\Delta_o = \\dfrac{N_A h c}{\\lambda_{\\max}}$, and predict observed solution color via the **complementary color wheel**.",
          "Apply the **Spin ($\\Delta S = 0$)** and **Laporte ($g \\leftrightarrow u$)** selection rules (plus vibronic relaxation and $T_d$ $p$-$d$ mixing) to explain why molar absorptivities $\\varepsilon$ span five orders of magnitude across $d$-$d$ and **charge-transfer ($\\mathrm{LMCT}/\\mathrm{MLCT}$)** bands.",
          "Extract both $\\Delta_o$ and the **Racah interelectronic repulsion parameter $B$** (and **nephelauxetic ratio $\\beta = \\dfrac{B}{B_0}$**) from multi-electron $d$-$d$ spectra such as octahedral $d^8$ $\\ce{[Ni(H2O)6]^{2+}}$.",
          "1. Complementary Color Wheel and Extracting $\\Delta_o$ from $\\lambda_{\\max}$",
          "2. Spin and Laporte Selection Rules and the Intensity Hierarchy",
          "3. Charge-Transfer Bands ($\\mathrm{LMCT}$ / $\\mathrm{MLCT}$) and Multi-Electron Racah $B$",
          "Wavelength-to-Splitting Conversion",
          "Octahedral $d^8$ Racah $B$ & Nephelauxetic Ratio",
          "Extracting $\\Delta_o$ from $\\ce{[Ti(H2O)6]^{3+}}$, $\\ce{[TiF6]^{3-}}$, and $\\ce{[Ti(CN)6]^{3-}}$",
          "Explaining the $10^5$-Fold Molar Absorptivity Span Across Four Iconic Complexes",
          "Extracting $\\Delta_o$, Racah $B$, and Nephelauxetic $\\beta$ of $\\ce{[Ni(H2O)6]^{2+}}$",
          "UV-Vis Spectrophotometry & Beer-Lambert Lab",
          "Crystal Field Color & Splitting Explorer"
        ]
      },
      {
        "id": "chem-24-6",
        "chapterNumber": 24,
        "sectionCode": "24.6",
        "title": "Coordination Reactivity: HSAB Bonding, Substitution Mechanisms, the Trans Effect, and Electron Transfer",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-14-4",
          "chem-16-6",
          "chem-19-1",
          "chem-24-3",
          "chem-24-4"
        ],
        "toolConnections": [
          {
            "pageId": "hsab",
            "label": "Hard & Soft Acids and Bases (HSAB)",
            "context": "Quantify metal-ligand hardness matching and electrostatic vs. frontier-orbital covalency."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "10-4",
            "sectionCode": "10.4",
            "label": "Klopman-Salem Perturbation Bounds",
            "context": "Split Lewis acid-base stabilization into hard electrostatic vs. soft frontier-orbital terms."
          }
        ],
        "searchTerms": [
          "Apply **Pearson's HSAB principle** to predict metal-ligand binding preferences and distinguish **thermodynamic stability** (large $K_f$) from **kinetic inertness** (slow substitution, Taube's rule: $d^3$ and low-spin $d^6$ inert vs. $e_g^*$-occupied labile).",
          "Contrast **octahedral dissociative/interchange ($D, I_d, I_a$)** and conjugate-base ($S_N 1\\mathrm{CB}$) mechanisms against **square-planar associative ($A$)** substitution governed by the **kinetic trans effect** to synthesize **cis-** vs. **trans-$\\ce{[Pt(NH3)2Cl2]}$**.",
          "Distinguish **inner-sphere (Taube bridged)** vs. **outer-sphere (Marcus)** electron transfer mechanisms and connect coordination chemistry to bioinorganic metalloproteins (**hemoglobin**, **chlorophyll**, **vitamin $\\mathrm{B}_{12}$**).",
          "1. HSAB Selectivity and Thermodynamic Stability vs. Kinetic Inertness",
          "2. Octahedral Substitution ($D, I, A$), Square-Planar Associative Rates, and the Trans Effect",
          "3. Outer-Sphere vs. Inner-Sphere Electron Transfer and Bioinorganic Coordination",
          "Square-Planar Associative Rate Law",
          "Marcus Outer-Sphere Activation Barrier",
          "Stereoselective Synthesis of Cisplatin vs. Transplatin via the Trans Effect",
          "Predicting Octahedral Kinetic Lability and Electron-Transfer Mechanism",
          "Separating $k_1$ and $k_2$ in Square-Planar Associative Substitution",
          "Hard & Soft Acids and Bases (HSAB)",
          "Klopman-Salem Perturbation Bounds"
        ]
      }
    ]
  },
  {
    "number": 25,
    "title": "Nuclear Chemistry",
    "subtitle": "Nuclear structure, radioactive decay modes, Q-values, and decay chains; band of stability, nucleon pairing, magic numbers, and the nuclear shell model; first-order decay kinetics, Bateman serial equilibria, and radiometric dating; mass defect, binding energy per nucleon, and the semi-empirical mass formula; artificial transmutation, nuclear fission reactors, and stellar/thermonuclear fusion; and radiation shielding, dosimetry, radiotracers, and nuclear medicine.",
    "sections": [
      {
        "id": "chem-25-1",
        "chapterNumber": 25,
        "sectionCode": "25.1",
        "title": "Nuclear Structure, Radioactive Decay Modes, $Q$-Values, and Decay Series",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-2-3",
          "chem-2-4"
        ],
        "toolConnections": [
          {
            "pageId": "gold-foil",
            "label": "Rutherford Nuclear Scattering Explorer",
            "context": "Connect Rutherford's nuclear radius scale ($R \\sim 10^{-15}\\;\\mathrm{m}$) and Coulomb repulsion to $\\alpha$-particle dynamics."
          }
        ],
        "searchTerms": [
          "Apply nuclear radius scaling ($R = R_0 A^{1/3}$) and balance nuclear reactions by conserving mass number $A$, atomic number $Z$, and lepton number across $\\alpha$, $\\beta^-$, $\\beta^+$, electron capture ($\\mathrm{EC}$), and $\\gamma$ emission.",
          "Compute exact nuclear decay **$Q$-values** from neutral atomic masses, distinguishing the $2 m_e c^2 = 1.022\\;\\mathrm{MeV}$ threshold required for **positron ($\\beta^+$) emission** from **electron capture ($\\mathrm{EC}$)**.",
          "Partition $\\alpha$-decay kinetic energy between the $\\alpha$ particle and recoiling daughter nucleus, and enumerate $\\alpha$ and $\\beta^-$ steps across the four natural radioactive decay series ($4n, 4n+1, 4n+2, 4n+3$).",
          "1. Nuclear Dimensions and the Five Fundamental Radioactive Decay Modes",
          "2. Decay $Q$-Values, the $1.022\\;\\mathrm{MeV}$ Positron Threshold, and Alpha Recoil",
          "3. Natural Radioactive Decay Series and Step-Counting Conservation",
          "Nuclear Radius & Decay Conservation",
          "Neutral-Atom $Q$-Values & Positron Threshold",
          "Alpha-Decay Recoil Partition",
          "Balancing Decay Steps and Counting $\\alpha$ / $\\beta^-$ Emissions in $\\ce{^{238}_{92}U}$",
          "Positron Emission vs. Electron Capture Threshold for $\\ce{^{22}_{11}Na}$ and $\\ce{^7_4Be}$",
          "Alpha-Decay $Q$-Value and Kinetic Energy Recoil Partition in $\\ce{^{226}_{88}Ra}$",
          "Rutherford Nuclear Scattering Explorer"
        ]
      },
      {
        "id": "chem-25-2",
        "chapterNumber": 25,
        "sectionCode": "25.2",
        "title": "Nuclear Stability: The Band of Stability, Nucleon Pairing, Magic Numbers, and the Shell Model",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-8-5",
          "chem-25-1"
        ],
        "toolConnections": [
          {
            "pageId": "periodic-table",
            "label": "Interactive Periodic Table & Isotope Explorer",
            "context": "Inspect atomic numbers $Z = 1\\text{ to }118$, stable heavy boundary at $\\ce{^{208}_{82}Pb}$, and superheavy elements."
          }
        ],
        "searchTerms": [
          "Explain why the **band (belt) of stability** curves upward from $\\dfrac{N}{Z} = 1.0$ ($Z \\le 20$) to $\\dfrac{N}{Z} \\approx 1.54$ at $\\ce{^{208}_{82}Pb}$ and terminates above $Z = 82$, and diagnose decay modes directly from position relative to the band.",
          "Apply **even-odd nucleon pairing** rules and **isobaric mass parabolas** to explain why odd-$A$ isobars have only one $\\beta$-stable nuclide whereas even-$A$ isobars can have two or three (and why odd-odd $\\ce{^{40}_{19}K}$ undergoes branched $\\beta^-$ and $\\mathrm{EC}/\\beta^+$ decay).",
          "Recognize nuclear **magic numbers** ($2, 8, 20, 28, 50, 82, 126$), doubly magic nuclei ($\\ce{^4_2He}$, $\\ce{^{16}_8O}$, $\\ce{^{40}_{20}Ca}$, $\\ce{^{208}_{82}Pb}$), spin-orbit shell closures, and neutron separation energy drops.",
          "1. Strong Force vs. Coulomb Repulsion and the Band of Stability",
          "2. Even-Odd Nucleon Pairing and Isobaric Mass Parabolas",
          "3. Nuclear Magic Numbers, the Nuclear Shell Model, and the Island of Stability",
          "Optimal Band-of-Stability Charge $Z_{\\mathrm{opt}}(A)$",
          "Neutron Separation Energy $S_n$",
          "Predicting Decay Modes from $\\dfrac{N}{Z}$, Pairing, and Magic Numbers",
          "Isobaric Mass Parabola Analysis of Dual-Decay $\\ce{^{40}_{19}K}$",
          "Quantifying the $N = 126$ Magic Shell Closure via Neutron Separation Energy $S_n$",
          "Interactive Periodic Table & Isotope Explorer"
        ]
      },
      {
        "id": "chem-25-3",
        "chapterNumber": 25,
        "sectionCode": "25.3",
        "title": "Kinetics of Radioactive Decay, Bateman Serial Equilibria, and Radiometric Dating",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-20-2",
          "chem-25-1"
        ],
        "toolConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics & First-Order Decay Lab",
            "context": "Explore exponential first-order decay curves, constant half-life intervals, and log-linear plots."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "9-1",
            "sectionCode": "9.1",
            "label": "First-Order Exponential Decay ODE",
            "context": "Solve $\\dfrac{dN}{dt} = -\\lambda N$ and the inhomogeneous Bateman ODE $\\dfrac{dN_2}{dt} = \\lambda_1 N_1 - \\lambda_2 N_2$."
          }
        ],
        "searchTerms": [
          "Apply first-order nuclear decay kinetics ($N(t) = N_0 e^{-\\lambda t}$, activity $\\mathcal{A}(t) = \\lambda N(t)$ in $\\mathrm{Bq}$ and $\\mathrm{Ci}$, specific activity $\\mathcal{A}_{\\mathrm{sp}} = \\dfrac{\\lambda N_A}{M}$, half-life $t_{1/2} = \\dfrac{\\ln 2}{\\lambda}$, and mean lifetime $\\tau = \\dfrac{1}{\\lambda}$).",
          "Solve two-step **Bateman serial decay** ($\\mathrm{A} \\xrightarrow{\\lambda_1} \\mathrm{B} \\xrightarrow{\\lambda_2} \\mathrm{C}$), compute peak daughter time $t_{\\max}$, and distinguish **transient equilibrium** ($\\lambda_2 > \\lambda_1$) from **secular equilibrium** ($\\lambda_2 \\gg \\lambda_1$).",
          "Calculate archaeological ages via **$\\ce{^{14}C}$ radiocarbon dating** and geological crystallization ages via **$\\ce{^{238}U}/\\ce{^{206}Pb}$** and branched **$\\ce{^{40}K}/\\ce{^{40}Ar}$** radiometric clocks.",
          "1. First-Order Decay Kinetics, Activity Units, and Branching Decay",
          "2. Bateman Serial Decay, Transient Equilibrium, and Secular Equilibrium",
          "3. Radiometric Dating Clocks: $\\ce{^{14}C}$, $\\ce{U\\text{-}Pb}$, and Branched $\\ce{K\\text{-}Ar}$",
          "First-Order Radioactive Decay & Activity",
          "Bateman Serial Decay & Equilibria",
          "Radiometric Age Equations",
          "Radiocarbon ($\\ce{^{14}C}$) Archaeological Age and Zircon $\\ce{^{238}U}/\\ce{^{206}Pb}$ Rock Dating",
          "Specific Activity and Transient Equilibrium in a $\\ce{^{99}Mo}/\\ce{^{99m}Tc}$ Medical Generator",
          "Branched Potassium-40 Decay and $\\ce{K\\text{-}Ar}$ Volcanic Basalt Dating",
          "Chemical Kinetics & First-Order Decay Lab",
          "First-Order Exponential Decay ODE"
        ]
      },
      {
        "id": "chem-25-4",
        "chapterNumber": 25,
        "sectionCode": "25.4",
        "title": "Nuclear Energetics: Mass Defect, Binding Energy per Nucleon, and the Semi-Empirical Mass Formula",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-2-5",
          "chem-25-1",
          "chem-25-2"
        ],
        "searchTerms": [
          "Compute **mass defect** $\\Delta m = Z m(\\ce{^1_1H}) + (A - Z) m_n - m({}^A_Z\\mathrm{X})$ and **nuclear binding energy** $\\mathrm{BE} = \\Delta m c^2$ using neutral atomic masses and exact conversion factors ($1\\;\\mathrm{u} = 931.494\\;\\mathrm{MeV}$, $1\\;\\mathrm{MeV/event} = 9.6485 \\times 10^7\\;\\mathrm{kJ\\cdot mol^{-1}}$).",
          "Interpret the **binding energy per nucleon** ($\\dfrac{\\mathrm{BE}}{A}$) curve peaking at $\\ce{^{62}_{28}Ni}$ ($8.795\\;\\mathrm{MeV}$) and $\\ce{^{56}_{26}Fe}$ ($8.790\\;\\mathrm{MeV}$), proving why both light-element **fusion** and heavy-element **fission** are exothermic.",
          "Decompose nuclear binding energy quantitatively using the five terms of the **Bethe-Weizsacker Semi-Empirical Mass Formula (SEMF)** (volume, surface, Coulomb, asymmetry, and pairing).",
          "1. Einstein Mass-Energy Equivalence and Exact Neutral-Atom Mass Defect",
          "2. The Binding Energy per Nucleon Curve ($\\dfrac{\\mathrm{BE}}{A}$ vs. $A$)",
          "3. The Liquid Drop Model & Bethe-Weizsacker Semi-Empirical Mass Formula",
          "Mass Defect & Binding Energy",
          "Bethe-Weizsacker Semi-Empirical Mass Formula",
          "Mass Defect and Binding Energy per Nucleon of $\\ce{^4_2He}$ and $\\ce{^{56}_{26}Fe}$",
          "Computing $\\mathrm{D\\text{-}T}$ Fusion $Q$-Value via Both Atomic Masses and Binding Energies",
          "Evaluating the Bethe-Weizsacker Semi-Empirical Mass Formula for $\\ce{^{56}_{26}Fe}$"
        ]
      },
      {
        "id": "chem-25-5",
        "chapterNumber": 25,
        "sectionCode": "25.5",
        "title": "Artificial Transmutation, Nuclear Fission Reactors, and Stellar & Thermonuclear Fusion",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-25-1",
          "chem-25-4"
        ],
        "searchTerms": [
          "Write and interpret shorthand nuclear transmutation reactions $\\mathrm{Target}(a, b)\\mathrm{Product}$, and calculate the **Coulomb barrier** $V_C = \\dfrac{Z_1 Z_2 e^2}{4\\pi\\varepsilon_0 (R_1 + R_2)}$ governing charged-particle bombardment vs. barrier-free thermal neutron capture.",
          "Analyze thermal-neutron **nuclear fission** of fissile $\\ce{^{235}_{92}U}$ and $\\ce{^{239}_{94}Pu}$, neutron multiplication ($k_{\\mathrm{eff}}$), moderators, control rods, delayed neutrons, and breeding of fertile $\\ce{^{238}_{92}U}$.",
          "Explain stellar nucleosynthesis (solar $p\\text{-}p$ chain, triple-$\\alpha$, $s$/$r$-processes) and terrestrial $\\mathrm{D\\text{-}T}$ thermonuclear fusion, including quantum Gamow tunneling and the **Lawson triple-product ignition criterion**.",
          "1. Artificial Transmutation, Shorthand Notation, and the Coulomb Barrier",
          "2. Nuclear Fission, Chain-Reaction Kinetics, and Reactor Engineering",
          "3. Stellar Nucleosynthesis and Terrestrial Thermonuclear Fusion",
          "Touching Coulomb Barrier",
          "Maximum Elastic Neutron Energy Transfer",
          "Balancing Transmutations and Comparing Coulomb Barriers in $\\mathrm{D\\text{-}T}$ vs. Superheavy Fusion",
          "Daily $\\ce{^{235}U}$ Fuel Consumption of a $1.00\\;\\mathrm{GW_e}$ Nuclear Power Plant",
          "Solar $p\\text{-}p$ Chain Mass-Conversion Rate and Hydrogen Consumption"
        ]
      },
      {
        "id": "chem-25-6",
        "chapterNumber": 25,
        "sectionCode": "25.6",
        "title": "Ionizing Radiation Interaction, Dosimetry, Radiotracers, and Nuclear Medicine",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-25-1",
          "chem-25-3"
        ],
        "searchTerms": [
          "Contrast the **linear energy transfer ($\\mathrm{LET}$)**, penetration depth, and shielding of $\\alpha$, $\\beta^-$, $\\gamma$, and neutron radiation, and solve exponential $\\gamma$-ray attenuation ($I(x) = I_0 e^{-\\mu x}$, $\\mathrm{HVL} = \\dfrac{\\ln 2}{\\mu}$).",
          "Distinguish **activity ($\\mathrm{Bq}$)**, **absorbed dose ($\\mathrm{Gy}$)**, and **equivalent dose ($H = w_R D$ in $\\mathrm{Sv}$)**, and calculate **effective biological half-life** ($\\dfrac{1}{t_{\\mathrm{eff}}} = \\dfrac{1}{t_{\\mathrm{phys}}} + \\dfrac{1}{t_{\\mathrm{biol}}}$).",
          "Explain chemical and medical applications of radioisotopes including isotopic reaction-mechanism tracing, **Neutron Activation Analysis ($\\mathrm{NAA}$)**, **$\\ce{^{99m}Tc}$ SPECT**, **$\\ce{^{18}F}$-FDG PET**, and **$\\ce{^{131}I}$** targeted therapy.",
          "1. Radiation Penetration, Linear Energy Transfer, Shielding, and Detection",
          "2. Radiation Dosimetry, Radiolysis of Water, and Effective Half-Life",
          "3. Chemical Radiotracers, Neutron Activation Analysis, and Nuclear Medicine",
          "Gamma-Ray Attenuation & Half-Value Layer",
          "Absorbed Dose, Equivalent Dose & Effective Half-Life",
          "Exponential $\\gamma$-Ray Shielding and Half-Value Layer Thickness in Lead",
          "Absorbed vs. Equivalent Dose and Effective Half-Life of Thyroid $\\ce{^{131}I}$",
          "PET Positron-Annihilation Kinematics and $\\ce{^{18}F}$-FDG Dose Scheduling"
        ]
      }
    ]
  },
  {
    "number": 26,
    "title": "Structure of Organic Compounds",
    "subtitle": "Alkanes, IUPAC nomenclature, ring strain, and Newman/chair conformational & anomeric stereoelectronics; chirality, CIP (R)/(S) and (E)/(Z) configurations, meso symmetry, and optical purity; alkenes, alkynes, degree of unsaturation, and functional groups; conjugation, Huckel aromaticity, and electronic effects; organic acids, bases, and ARIO pKa trends; and MS, IR, and 1H/13C NMR structure elucidation.",
    "sections": [
      {
        "id": "chem-26-1",
        "chapterNumber": 26,
        "sectionCode": "26.1",
        "title": "Alkanes, IUPAC Nomenclature, Ring Strain, and Conformational / Anomeric Analysis",
        "status": "published",
        "estimatedMinutes": 45,
        "visualId": "chem-alkane-conformations",
        "prerequisites": [
          "chem-10-5",
          "chem-11-1"
        ],
        "toolConnections": [
          {
            "pageId": "molecular-geometry",
            "label": "Molecular Geometry & 3D Structure Explorer",
            "context": "Visualize tetrahedral $sp^3$ bond angles ($109.5^\\circ$) and steric crowding in organic frameworks."
          }
        ],
        "searchTerms": [
          "Apply systematic **IUPAC nomenclature** to branched alkanes, cycloalkanes, and haloalkanes, and classify carbons as $1^\\circ$, $2^\\circ$, $3^\\circ$, or $4^\\circ$.",
          "Quantify torsional, steric, and angle strain across **Newman projections** (ethane, butane anti vs. gauche vs. eclipsed) and cycloalkane rings ($\\mathrm{C_3}$ through $\\mathrm{C_6}$).",
          "Predict **chair cyclohexane** conformational equilibria from **$1,3$-diaxial $A$-values** ($\\Delta G^\\circ_{\\mathrm{ax}\\to\\mathrm{eq}} = -A$) and explain the stereoelectronic **anomeric effect** ($n_{\\mathrm{O}} \\to \\sigma^*_{\\mathrm{C-X}}$ hyperconjugation) in pyranose heterocycles.",
          "1. Saturated Hydrocarbons, Carbon Degree, and Systematic IUPAC Nomenclature",
          "2. Acyclic Newman Conformations and Cycloalkane Ring Strain",
          "3. Chair Cyclohexane Equilibria, $A$-Values, and the Anomeric Effect",
          "Chair Cyclohexane Conformational Equilibrium",
          "Boltzmann Conformational Fraction",
          "Systematic IUPAC Naming of Branched Alkanes and Haloalkanes",
          "Chair Equilibrium of $\\mathit{cis}$- vs. $\\mathit{trans}$-$1$-$\\mathit{tert}$-Butyl-$4$-methylcyclohexane",
          "Quantifying the Anomeric Effect in $2$-Methoxytetrahydropyran",
          "Molecular Geometry & 3D Structure Explorer"
        ]
      },
      {
        "id": "chem-26-2",
        "chapterNumber": 26,
        "sectionCode": "26.2",
        "title": "Stereochemistry: Chirality, CIP $(R)/(S)$ & $(E)/(Z)$ Configurations, Meso Compounds, and Optical Purity",
        "status": "published",
        "estimatedMinutes": 45,
        "visualId": "chem-organic-stereochemistry",
        "prerequisites": [
          "chem-10-5",
          "chem-26-1"
        ],
        "toolConnections": [
          {
            "pageId": "molecular-geometry",
            "label": "Molecular Geometry & Symmetry Explorer",
            "context": "Inspect tetrahedral chirality and test $3\\mathrm{D}$ molecules for mirror planes $\\sigma$ and inversion centers $i$."
          }
        ],
        "searchTerms": [
          "Diagnose molecular **chirality** by testing for improper rotation axes ($S_n$, including $\\sigma$ and $i$), and distinguish **enantiomers**, **diastereomers**, **meso compounds**, and **atropisomers**.",
          "Assign exact **Cahn-Ingold-Prelog (CIP) $(R)/(S)$** absolute configurations at chiral centers (including Fischer projections and multiple-bond phantom-atom rules) and **$(E)/(Z)$** descriptors across alkenes.",
          "Calculate **specific rotation** ($[\\alpha]_\\lambda^T = \\dfrac{\\alpha_{\\mathrm{obs}}}{c\\,\\ell}$), **enantiomeric excess ($\\mathrm{ee}$)**, and **enantiomeric ratio ($\\mathrm{er}$)** from polarimetry data.",
          "1. Chirality, Stereoisomer Taxonomy, Meso Symmetry, and Axial Chirality",
          "2. Cahn-Ingold-Prelog (CIP) Priority Rules, $(R)/(S)$, Fischer Projections, and $(E)/(Z)$",
          "3. Polarimetry, Specific Rotation, Enantiomeric Excess, and Chiral Resolution",
          "Biot Polarimetry Law",
          "Enantiomeric Excess & Composition",
          "CIP $(R)/(S)$ Assignment of Lactic Acid and Meso Symmetry of Tartaric Acid",
          "Polarimetry (Biot's Law) and Enantiomeric Excess of Carvone",
          "CIP $(E)/(Z)$ Assignment Using Multiple-Bond Phantom-Atom Rules",
          "Molecular Geometry & Symmetry Explorer"
        ]
      },
      {
        "id": "chem-26-3",
        "chapterNumber": 26,
        "sectionCode": "26.3",
        "title": "Alkenes, Alkynes, Degree of Unsaturation, and Organic Functional Groups",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "chem-11-2",
          "chem-26-1",
          "chem-26-2"
        ],
        "toolConnections": [
          {
            "pageId": "molecular-orbitals",
            "label": "Molecular Orbital & Hybridization Explorer",
            "context": "Compare $\\sigma$ and $\\pi$ bonding frameworks across $sp^3$, $sp^2$, and $sp$ carbon skeletons."
          }
        ],
        "searchTerms": [
          "Compute the **Degree of Unsaturation ($\\mathrm{DoU}$ / $\\mathrm{IHD}$)** $= C + 1 - \\dfrac{H + X - N}{2}$ to deduce total rings plus $\\pi$ bonds directly from any organic molecular formula.",
          "Quantify alkene stability from **heats of hydrogenation** ($\\Delta_{\\mathrm{hyd}} H^\\circ$), explaining Zaitsev substitution hyperconjugation, $\\mathit{trans}/\\mathit{cis}$ steric relief, conjugation, and Bredt's rule.",
          "Classify all major **organic functional groups** (alcohols, ethers, aldehydes, ketones, carboxylic acids, esters, acyl chlorides, anhydrides, amides, amines, nitriles, arenes) and apply the IUPAC senior-group nomenclature hierarchy.",
          "1. Degree of Unsaturation ($\\mathrm{DoU}$) and Carbon Hybridization Benchmarks",
          "2. Alkene Thermodynamics: Heats of Hydrogenation, Hyperconjugation, and Bredt's Rule",
          "3. Taxonomy of Organic Functional Groups and IUPAC Seniority Hierarchy",
          "Degree of Unsaturation ($\\mathrm{DoU}$ / $\\mathrm{IHD}$)",
          "Conjugation Stabilization from Hydrogenation",
          "Degree of Unsaturation and Structural Accounting in Acetaminophen and Caffeine",
          "Quantifying Substitution, Steric, and Conjugation Stabilization from Heats of Hydrogenation",
          "Polyfunctional IUPAC Naming Using the Seniority Table",
          "Molecular Orbital & Hybridization Explorer"
        ]
      },
      {
        "id": "chem-26-4",
        "chapterNumber": 26,
        "sectionCode": "26.4",
        "title": "Conjugation, Resonance, Huckel Aromaticity, and Electronic Effects",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-11-2",
          "chem-11-6",
          "chem-26-3"
        ],
        "toolConnections": [
          {
            "pageId": "huckel-mo",
            "label": "Huckel Molecular Orbital Explorer",
            "context": "Inspect Frost-Musulin $\\pi$ MO energy ladders and delocalization energies for benzene, cyclobutadiene, and heterocycles."
          }
        ],
        "searchTerms": [
          "Evaluate resonance contributor weights across conjugated $\\pi$ systems (allylic, dienes, amides), explaining the planar partial double-bond geometry of the peptide $\\ce{C-N}$ bond.",
          "Apply **Huckel's $(4n + 2)\\;\\pi$-electron rule** and **Frost-Musulin inscribed polygons** to distinguish **aromatic**, **antiaromatic** ($4n\\;\\pi$), and **nonaromatic** carbocycles, charged rings ($\\ce{C5H5-}$, $\\ce{C7H7+}$), and heterocycles (pyridine vs. pyrrole).",
          "Contrast **inductive ($\\sigma$)** vs. **mesomeric/resonance ($\\pi$)** electron-donating and electron-withdrawing substituents, and connect conjugation length to UV-Vis HOMO-LUMO gap red-shifts.",
          "1. Conjugation, Resonance Weighting, and Amide Planarity",
          "2. Huckel's $(4n + 2)$ Rule, Frost-Musulin Circles, and Heterocyclic Aromaticity",
          "3. Inductive ($\\sigma$) vs. Mesomeric / Resonance ($\\pi$) Electronic Effects",
          "Huckel Aromaticity & Frost-Musulin Energy Formula",
          "Quantifying Benzene's Aromatic Resonance Stabilization Energy",
          "Classifying Aromatic, Antiaromatic, and Nonaromatic Species",
          "Frost-Musulin Huckel Energy Analysis of $\\ce{C3H3+}$ vs. $\\ce{C4H4}$",
          "Huckel Molecular Orbital Explorer"
        ]
      },
      {
        "id": "chem-26-5",
        "chapterNumber": 26,
        "sectionCode": "26.5",
        "title": "Organic Acids, Bases, and Quantitative Structure-Reactivity Principles ($\\mathrm{p}K_a$ & ARIO)",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "chem-16-1",
          "chem-16-2",
          "chem-26-4"
        ],
        "searchTerms": [
          "Predict the direction and exact equilibrium constant $K_{\\mathrm{eq}} = 10^{\\mathrm{p}K_a(\\mathrm{BH}^+) - \\mathrm{p}K_a(\\mathrm{HA})}$ of any organic Bronsted-Lowry acid-base reaction using benchmark $\\mathrm{p}K_a$ values.",
          "Rank organic acidities quantitatively by evaluating conjugate-base ($\\ce{A-}$) stability via the **ARIO** framework: **Atom** (electronegativity & size), **Resonance**, **Induction**, and **Orbital $s$-character**.",
          "Explain nitrogen basicity across aliphatic amines, pyridine, aniline, pyrrole, amides, and guanidine, and quantify aromatic substituent acidity shifts via the **Hammett equation** ($\\log\\!\\left(\\dfrac{K_a}{K_{a,0}}\\right) = \\rho\\sigma$).",
          "1. Organic Acid-Base Equilibria and the Benchmark $\\mathrm{p}K_a$ Ladder",
          "2. Conjugate-Base Stabilization via the ARIO Framework",
          "3. Nitrogen Basicity Trends and the Quantitative Hammett Equation",
          "Organic Acid-Base Equilibrium Constant",
          "Hammett Linear Free-Energy Equation",
          "Predicting Acid-Base Equilibria and Designing a Selective Liquid-Liquid Extraction",
          "Ranking Acidity with ARIO and Predicting Substituted Benzoic Acid $\\mathrm{p}K_a$ via Hammett",
          "Diagnosing Nitrogen Basicity Across Piperidine, Pyridine, Aniline, and Pyrrole"
        ]
      },
      {
        "id": "chem-26-6",
        "chapterNumber": 26,
        "sectionCode": "26.6",
        "title": "Modern Organic Structure Elucidation: Mass Spectrometry, IR, and $^{1}\\mathrm{H}$ / $^{13}\\mathrm{C}$ NMR Spectroscopy",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-8-2",
          "chem-26-3",
          "chem-26-4"
        ],
        "toolConnections": [
          {
            "pageId": "morse-oscillator",
            "label": "Morse Potential & Molecular Vibrations Explorer",
            "context": "Connect bond force constants $k$ and reduced masses $\\mu$ directly to diagnostic functional-group IR stretches."
          }
        ],
        "searchTerms": [
          "Deduce molecular formula and halogen/nitrogen presence from **Mass Spectrometry ($\\mathrm{MS}$)** using exact mass, the **nitrogen rule**, and $\\mathrm{M} + 2$ isotopic ratios ($\\ce{Cl}\\;3:1$, $\\ce{Br}\\;1:1$).",
          "Identify organic functional groups via **Infrared ($\\mathrm{IR}$) spectroscopy** using Hooke's law ($\\tilde{\\nu} = \\dfrac{1}{2\\pi c}\\sqrt{\\dfrac{k}{\\mu}}$) and the carbonyl stretching frequency ladder ($1650\\text{ to }1810\\;\\mathrm{cm^{-1}}$).",
          "Determine complete carbon-hydrogen connectivity using **$^{1}\\mathrm{H}$ NMR** (chemical shift $\\delta$, integration, $n + 1$ Pascal splitting, coupling constants $J$ in $\\mathrm{Hz}$) and **$^{13}\\mathrm{C}$ / DEPT NMR**.",
          "1. Mass Spectrometry ($\\mathrm{MS}$) and Infrared ($\\mathrm{IR}$) Functional-Group Fingerprinting",
          "2. Proton ($^{1}\\mathrm{H}$) NMR: Chemical Shift $\\delta$, Integration, and $n + 1$ Spin-Spin Splitting",
          "3. $^{13}\\mathrm{C}$ Broadband-Decoupled NMR, DEPT, and Integrated Spectral Solving",
          "Hooke IR Vibrational Wavenumber",
          "NMR Chemical Shift & Larmor Frequency",
          "Mass Spec Halogen Identification and Hooke's Law IR Deuterium Shift",
          "Converting $^{1}\\mathrm{H}$ NMR Chemical Shift and Coupling Constant $J$ at $400\\;\\mathrm{MHz}$",
          "Integrated Structure Elucidation of $\\ce{C9H10O2}$ from MS, IR, $^{1}\\mathrm{H}$, and $^{13}\\mathrm{C}$ NMR",
          "Morse Potential & Molecular Vibrations Explorer"
        ]
      }
    ]
  },
  {
    "number": 27,
    "title": "Reactions of Organic Compounds",
    "subtitle": "Curved-arrow electron flow across nucleophilic substitution and elimination (SN2, SN1, E2, E1) with Hammett LFER and kinetic isotope effects, alkene and alkyne additions, aromatic EAS and SNAr, carbonyl additions and acyl substitution with Felkin-Anh stereocontrol, enolate condensations and Michael additions, pericyclic orbital symmetry, and polymerization kinetics.",
    "sections": [
      {
        "id": "chem-27-1",
        "chapterNumber": 27,
        "sectionCode": "27.1",
        "title": "Substitution & Elimination Mechanisms ($\\mathrm{S_N2}$, $\\mathrm{S_N1}$, $\\mathrm{E2}$, $\\mathrm{E1}$), Hammett LFER, and Primary KIE",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-20-3",
          "chem-26-1",
          "chem-26-2",
          "chem-26-5"
        ],
        "toolConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Reaction Kinetics & Rate-Law Lab",
            "context": "Contrast unimolecular first-order ($r = k[\\ce{RX}]$) vs. bimolecular second-order ($r = k[\\ce{RX}][\\ce{Nu}]$) concentration decay curves and activation barriers."
          }
        ],
        "mathConnections": [
          {
            "sectionId": "16-4",
            "sectionCode": "16.4",
            "label": "Linear Free-Energy Regression",
            "context": "Extract the Hammett reaction constant $\\rho$ from linear least-squares regression of $\\log_{10}\\!\\left(\\dfrac{k_X}{k_H}\\right)$ against $\\sigma$."
          }
        ],
        "searchTerms": [
          "Draw explicit curved-arrow electron flow ($2\\;e^-$ full arrows) for $\\mathrm{S_N2}$, $\\mathrm{S_N1}$, $\\mathrm{E2}$, and $\\mathrm{E1}$ pathways, tracking orbital overlap ($\\mathrm{HOMO}_{\\mathrm{Nu}} \\to \\sigma^*_{\\ce{C-X}}$ backside inversion and $180^\\circ$ anti-periplanar $\\sigma_{\\ce{C-H}} \\to \\sigma^*_{\\ce{C-X}}$ elimination).",
          "Predict major substitution vs. elimination products (including **Walden inversion**, **racemization**, **Wagner-Meerwein** carbocation rearrangements, **Zaitsev** vs. **Hofmann** regioselectivity, and cyclohexane trans-diaxial constraints) from substrate structure, nucleophile/base basicity, leaving group, and solvent.",
          "Apply **Hammett linear free-energy relationships** ($\\log_{10}\\!\\left(\\dfrac{k_X}{k_H}\\right) = \\rho\\sigma$) and **primary kinetic isotope effects** ($\\dfrac{k_{\\ce{H}}}{k_{\\ce{D}}}$) to diagnose transition-state charge buildup and rate-determining $\\ce{C-H}$ cleavage.",
          "1. Nucleophilic Substitution: $\\mathrm{S_N2}$ Backside Inversion vs. $\\mathrm{S_N1}$ Carbocation Ionization",
          "2. $\\beta$-Elimination ($\\mathrm{E2}$ vs. $\\mathrm{E1}$), Zaitsev/Hofmann Selectivity, and the Four-Way Decision Matrix",
          "3. Quantitative Mechanistic Diagnostics: Hammett LFER and Primary Kinetic Isotope Effects (KIE)",
          "$\\mathrm{S_N2}$ & $\\mathrm{E2}$ vs. $\\mathrm{S_N1}$ & $\\mathrm{E1}$ Rate Laws",
          "Hammett Linear Free-Energy Equation",
          "Semiclassical Primary Kinetic Isotope Effect",
          "Predicting $\\mathrm{S_N2}$ Inversion vs. Cyclohexane *trans*-Diaxial $\\mathrm{E2}$ Elimination",
          "Quantitative Hammett Rate Ratio in Benzylic $\\mathrm{S_N1}$ Solvolysis",
          "Calculating the Maximum Semiclassical Primary KIE ($k_{\\ce{H}}/k_{\\ce{D}}$) in $\\mathrm{E2}$ Elimination",
          "Reaction Kinetics & Rate-Law Lab",
          "Linear Free-Energy Regression"
        ]
      },
      {
        "id": "chem-27-2",
        "chapterNumber": 27,
        "sectionCode": "27.2",
        "title": "Electrophilic, Radical, and Oxidative Additions to Alkenes and Alkynes",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-26-2",
          "chem-26-3",
          "chem-27-1"
        ],
        "toolConnections": [
          {
            "pageId": "molecular-orbitals",
            "label": "Molecular Orbital & Hybridization Explorer",
            "context": "Inspect the exposed high-energy $\\pi_{\\ce{C=C}}$ HOMO of alkenes and orthogonal $\\pi$ orbitals of alkynes that initiate electrophilic attack."
          }
        ],
        "searchTerms": [
          "Trace curved-arrow mechanism electron flow for **Markovnikov hydrohalogenation** (via carbocations), **cyclic bromonium *anti*-halogenation** ($\\ce{Br2}$ and halohydrins), and **radical anti-Markovnikov $\\ce{HBr}/\\ce{ROOR}$** addition using single-barbed fishhook ($1\\;e^-$) arrows.",
          "Control regioselectivity and stereoselectivity across alkene hydration manifolds: acid-catalyzed hydration (Markovnikov with rearrangement), **oxymercuration-demercuration** (Markovnikov, no rearrangement), and **hydroboration-oxidation** (*syn* anti-Markovnikov).",
          "Predict exact stereochemical outcomes for **epoxidation** ($\\mathrm{mCPBA}$), **\\textit{syn}-dihydroxylation** ($\\ce{OsO4}$), **ozonolysis** ($\\ce{O3}$), and **alkyne reductions** (Lindlar $(Z)$-alkene vs. $\\ce{Na}/\\ce{NH3}(l)$ $(E)$-alkene) and hydrations.",
          "1. Electrophilic $\\ce{HX}$ Addition, Markovnikov Regioselectivity, and Bridged Halonium *Anti*-Addition",
          "2. Regio- and Stereocontrolled Hydrations and Radical $\\ce{HBr}/\\ce{ROOR}$ Chain Thermodynamics",
          "3. Stereospecific Alkene Oxidations (Epoxidation, Dihydroxylation, Ozonolysis) and Alkyne Chemistry",
          "Radical Chain Propagation Enthalpies",
          "Stereochemical Matrix for Alkene Additions",
          "Stereospecific *Anti*-Bromination of $(E)$- vs. $(Z)$-$2$-Butene",
          "Three-Way Regio- and Stereocontrolled Hydration of $3,3$-Dimethylbut-$1$-ene",
          "Multistep Stereoselective Alkyne-to-Diol Synthesis",
          "Molecular Orbital & Hybridization Explorer"
        ]
      },
      {
        "id": "chem-27-3",
        "chapterNumber": 27,
        "sectionCode": "27.3",
        "title": "Electrophilic & Nucleophilic Aromatic Substitution ($\\mathrm{EAS}$, $\\mathrm{S_NAr}$, Benzyne, and Diazonium Chemistry)",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-26-4",
          "chem-26-5",
          "chem-27-2"
        ],
        "toolConnections": [
          {
            "pageId": "huckel-mo",
            "label": "Huckel Molecular Orbital Explorer",
            "context": "Compare benzene's closed-shell $6\\pi$ aromatic resonance stabilization ($150\\;\\mathrm{kJ\\cdot mol^{-1}}$) against the interrupted $4\\pi$ pentadienyl Wheland arenium intermediate."
          }
        ],
        "searchTerms": [
          "Draw complete curved-arrow mechanism electron flow for **Electrophilic Aromatic Substitution ($\\mathrm{EAS}$)** (nitration, sulfonation, halogenation, Friedel-Crafts alkylation/acylation), showing all three resonance contributors of the **Wheland arenium $\\sigma$-complex** and fast rearomatization.",
          "Classify substituents into **activating *ortho/para* directors**, **deactivating halogen *ortho/para* directors**, and **deactivating *meta* directors**, and calculate quantitative **partial rate factors** ($f_o$, $f_m$, $f_p$) from isomer ratios and relative rates.",
          "Contrast **Nucleophilic Aromatic Substitution ($\\mathrm{S_NAr}$)** via the anionic **Meisenheimer complex** (rate order $\\ce{Ar-F} \\gg \\ce{Ar-Cl} \\approx \\ce{Ar-Br} > \\ce{Ar-I}$) against the **benzyne elimination-addition** pathway and **arenediazonium ($\\ce{Ar-N2+}$)** Sandmeyer syntheses.",
          "1. The Two-Step $\\mathrm{EAS}$ Mechanism and Electrophile Generation",
          "2. Substituent Directing Effects and Quantitative Partial Rate Factors ($f_o, f_m, f_p$)",
          "3. Nucleophilic Aromatic Substitution ($\\mathrm{S_NAr}$), Benzyne Elimination-Addition, and Diazonium Syntheses",
          "Aromatic Partial Rate Factors",
          "$\\mathrm{S_NAr}$ vs. $\\mathrm{S_N1/S_N2}$ Halide Reactivity",
          "Partial Rate Factors for Nitration of Toluene vs. Chlorobenzene",
          "Order-of-Operations $\\mathrm{EAS}$ Synthesis of $p$-Nitrobenzoic Acid vs. $m$-Nitrobenzoic Acid",
          "Distinguishing $\\mathrm{S_NAr}$ vs. Benzyne Mechanisms",
          "Huckel Molecular Orbital Explorer"
        ]
      },
      {
        "id": "chem-27-4",
        "chapterNumber": 27,
        "sectionCode": "27.4",
        "title": "Carbonyl Chemistry I: Nucleophilic Addition, Felkin-Anh Stereocontrol, and Acyl Substitution",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-26-2",
          "chem-26-3",
          "chem-26-5",
          "chem-27-1"
        ],
        "toolConnections": [
          {
            "pageId": "molecular-geometry",
            "label": "Molecular Geometry & Symmetry Explorer",
            "context": "Visualize the trigonal-planar $sp^2$ carbonyl transitioning along the $107^\\circ$ Burgi-Dunitz trajectory into an $sp^3$ tetrahedral intermediate."
          }
        ],
        "searchTerms": [
          "Draw curved-arrow mechanism electron flow for **nucleophilic addition** to aldehydes and ketones (along the **$107^\\circ$ Burgi-Dunitz trajectory**) vs. **nucleophilic acyl substitution** of carboxylic acid derivatives (addition-elimination via a tetrahedral intermediate).",
          "Predict major $1,2$-asymmetric induction diastereomers using the **Felkin-Anh model** (and **Cram-chelation** control for $\\alpha$-heteroatoms), and calculate diastereomeric ratios ($\\mathrm{dr}$) from $\\Delta\\Delta G^\\ddagger$ via the **Curtin-Hammett principle**.",
          "Rank carboxylic acid derivatives ($\\ce{RCOCl} > \\ce{(RCO)2O} > \\ce{RCOOR'} \\approx \\ce{RCOOH} > \\ce{RCONR2}$) and execute key carbonyl transformations: acetals, imines/enamines, hydrides ($\\ce{NaBH4}$, $\\ce{LiAlH4}$, $\\mathrm{DIBAL\\text{-}H}$), Grignard/organolithium additions, and **Wittig olefination**.",
          "1. Nucleophilic Addition to Aldehydes & Ketones: Acetals, Imines, Hydrides, Organometallics, and Wittig",
          "2. $1,2$-Asymmetric Induction: Felkin-Anh Model, Cram-Chelation, and Curtin-Hammett Ratios",
          "3. Nucleophilic Acyl Substitution: Tetrahedral Collapse and the Acyl Reactivity Ladder",
          "Curtin-Hammett Diastereomeric Ratio",
          "Carboxylic Acid Derivative Reactivity Ladder",
          "Curtin-Hammett Temperature Amplification of Felkin-Anh Diastereoselectivity",
          "Chemoselective Protection of a Keto-Ester for Selective Ester Reduction",
          "Acyl Reactivity Ladder and Organometallic Addition to Acid Chlorides vs. Esters",
          "Molecular Geometry & Symmetry Explorer"
        ]
      },
      {
        "id": "chem-27-5",
        "chapterNumber": 27,
        "sectionCode": "27.5",
        "title": "Carbonyl Chemistry II: Enolates, $\\alpha$-Substitution, Aldol & Claisen Condensations, and $1,4$-Michael Addition",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-26-5",
          "chem-27-1",
          "chem-27-4"
        ],
        "toolConnections": [
          {
            "pageId": "molecular-orbitals",
            "label": "Molecular Orbital & Hybridization Explorer",
            "context": "Examine the delocalized $3$-atom $4\\pi$ allylic-like enolate $\\mathrm{HOMO}$ and the $4$-atom $\\alpha,\\beta$-unsaturated enone $\\mathrm{LUMO}$ controlling $1,2$ vs. $1,4$ selectivity."
          }
        ],
        "searchTerms": [
          "Evaluate $\\alpha$-$\\ce{C-H}$ acidities ($\\mathrm{p}K_a$ ladder from $\\beta$-diketones at $9$ to esters at $25$) and calculate enolate equilibrium constants $K_{\\mathrm{eq}} = 10^{\\mathrm{p}K_a(\\mathrm{BH}) - \\mathrm{p}K_a(\\text{carbonyl})}$ to distinguish reversible ($\\ce{NaOEt}$) vs. quantitative ($\\mathrm{LDA}$) enolate generation.",
          "Control **kinetic vs. thermodynamic enolate** regioselectivity on unsymmetrical ketones and draw full curved-arrow mechanism electron flow for **$\\alpha$-alkylation**, **aldol addition/condensation** (including **Zimmerman-Traxler** chair diastereocontrol), and **Claisen/Dieckmann condensations**.",
          "Predict **$1,2$-direct vs. $1,4$-Michael conjugate addition** to $\\alpha,\\beta$-unsaturated carbonyls via the **HSAB principle**, and combine Michael + intramolecular aldol condensation in the **Robinson annulation**.",
          "1. $\\alpha$-Acidity, Enolate Equilibrium Thermodynamics, and Kinetic vs. Thermodynamic Control",
          "2. Aldol Additions/Condensations, Zimmerman-Traxler Control, and Claisen/Malonic Ester Syntheses",
          "3. Conjugate ($1,4$) vs. Direct ($1,2$) Addition (HSAB) and the Robinson Annulation",
          "Enolate Acid-Base Equilibrium Constant",
          "Zimmerman-Traxler Aldol Stereochemical Correlation",
          "Quantitative Enolate Equilibrium Constants Across $\\ce{NaOEt}$ vs. $\\mathrm{LDA}$",
          "Regioselective $\\alpha$-Alkylation of $2$-Methylcyclohexanone",
          "Complete Curved-Arrow Cascade of the Robinson Annulation",
          "Molecular Orbital & Hybridization Explorer"
        ]
      },
      {
        "id": "chem-27-6",
        "chapterNumber": 27,
        "sectionCode": "27.6",
        "title": "Pericyclic Orbital Symmetry (Woodward-Hoffmann) and Polymer Chemistry (Step-Growth vs. Chain-Growth)",
        "status": "published",
        "estimatedMinutes": 50,
        "prerequisites": [
          "chem-11-6",
          "chem-26-4",
          "chem-27-2",
          "chem-27-4"
        ],
        "toolConnections": [
          {
            "pageId": "huckel-mo",
            "label": "Huckel Molecular Orbital Explorer",
            "context": "Inspect terminal $p_z$ orbital phases of conjugated polyene HOMOs ($\\psi_2$ for butadiene, $\\psi_3$ for hexatriene) to derive thermal vs. photochemical selection rules."
          }
        ],
        "searchTerms": [
          "Apply **Woodward-Hoffmann** and **Hückel-Möbius aromatic transition-state** selection rules ($4n+2$ vs. $4n$ $\\pi$ electrons) to predict thermal vs. photochemical **electrocyclic ring closures** (conrotatory vs. disrotatory), **$[4+2]$ Diels-Alder cycloadditions** (including *s-cis* geometry and the *endo* rule), and **$[3,3]$ Cope/Claisen sigmatropic rearrangements**.",
          "Apply the **Carothers equation** (both stoichiometric $\\overline{X}_n = \\dfrac{1}{1-p}$ and non-stoichiometric $\\overline{X}_n = \\dfrac{1+r}{1+r-2rp}$) and **Flory-Schulz dispersity** ($\\mathrm{PDI} = 1 + p$) to step-growth polyamides (nylon-$6,6$) and polyesters (PET).",
          "Derive the steady-state **radical chain-growth rate law** ($R_p = k_p[\\mathrm{M}]\\sqrt{\\dfrac{f k_d [\\mathrm{I}]}{k_t}}$), trace fishhook chain propagation, and relate **tacticity** (isotactic, syndiotactic, atactic) and branching (HDPE vs. LDPE) to $T_g$, $T_m$, and crystallinity.",
          "1. Pericyclic Orbital Symmetry: Electrocyclizations, $[4+2]$ Diels-Alder, and $[3,3]$ Sigmatropic Shifts",
          "2. Step-Growth (Condensation) Polymerization: Carothers Equation and Flory-Schulz Dispersity",
          "3. Chain-Growth (Addition) Polymerization, Steady-State Kinetics, Tacticity, and Thermal Transitions",
          "Carothers Step-Growth Degree of Polymerization",
          "Steady-State Radical Chain-Growth Rate & Kinetic Chain Length",
          "Woodward-Hoffmann Electrocyclic Selection Rules",
          "Woodward-Hoffmann Electrocyclic Stereochemistry of $(2E,4Z,6E)$-Octa-$2,4,6$-triene",
          "Nylon-$6,6$ Carothers Conversion, Molar Mass, and Stoichiometric Imbalance Penalty",
          "Diels-Alder Regio- and *Endo* Stereoselectivity",
          "Huckel Molecular Orbital Explorer"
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
