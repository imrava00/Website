import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 21,
  title: 'Chemistry of the Main-Group Elements I: Groups 1, 2, 13, and 14',
  subtitle: String.raw`Group 1 alkali metals, oxygen speciation, solvated electrons, and Solvay/Downs processes; Group 2 alkaline-earth diagonal relationships, opposing solubility trends, water hardness, and Dow magnesium extraction; Group 13 boron $\mathrm{3c}$-$\mathrm{2e}$ hydrides, Wade's rules, borates, and boron nitride; aluminum Bayer-Hall-Héroult metallurgy, amphoterism, III-V semiconductors, and thallium inert-pair chemistry; Group 14 carbon allotropes, Euler fullerene topology, and carbides; and silicates, zeolites, silicones, ultrapure silicon, and the tin/lead inert-pair effect.`,
  sections: [
    {
      id: 'chem-21-1',
      chapterNumber: 21,
      sectionCode: '21.1',
      title: String.raw`Group 1 (Alkali Metals): Periodic Trends, Oxygen Speciation, Liquid Ammonia, and Industrial Processes`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-9-3', 'chem-9-6', 'chem-10-1', 'chem-19-1'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Periodic Table of the Elements',
          context: String.raw`Trace Group 1 atomic/ionic radii, first ionization energies $I_1$, and hydration enthalpies.`,
        },
        {
          pageId: 'flame-test',
          label: 'Flame Test & Emission Spectroscope',
          context: String.raw`Observe characteristic $ns \to np$ atomic flame emissions of $\ce{Li}$ (crimson), $\ce{Na}$ (yellow), $\ce{K}$ (lilac), $\ce{Rb}$, and $\ce{Cs}$.`,
        },
      ],
      learningObjectives: [
        String.raw`Resolve the **lithium electrode potential paradox** ($E^\circ(\ce{Li+/Li}) = -3.040\;\mathrm{V}$ is the most negative in Group 1 despite lithium having the highest $I_1$) using a **Born-Haber thermodynamic cycle** balancing sublimation, ionization, and hydration enthalpies.`,
        String.raw`Predict and explain Group 1 **oxygen combustion speciation** ($\ce{Li2O}$ normal oxide, $\ce{Na2O2}$ peroxide, $\ce{KO2}/\ce{RbO2}/\ce{CsO2}$ paramagnetic superoxides) via cation-anion radius matching and lattice energy.`,
        String.raw`Explain **solvated electrons** in anhydrous liquid ammonia ($\ce{NH3(l)}$), size-selective **crown ether/cryptand** binding, lithium's **diagonal relationship** with magnesium ($\ce{Li \sim Mg}$), and industrial **Downs-cell** and **Solvay** processes.`,
      ],
      overviewTex: String.raw`The Group 1 **alkali metals** ($\ce{Li, Na, K, Rb, Cs}$, valence configuration $ns^1$) occupy the low-ionization-energy left border of the periodic table, forming soft, low-melting body-centered cubic metals and powerful one-electron reducing agents. Although periodic trends down the group are remarkably regular, the small $\ce{Li^+}$ cation exhibits an anomalously large ionic potential ($\phi = \dfrac{z}{r}$) that drives extreme hydration energy, exclusive normal-oxide formation, and a pronounced **diagonal similarity** to $\ce{Mg^{2+}}$.`,
      lectureBlocks: [
        {
          id: 'chem-21-1-b1',
          heading: String.raw`1. Electronic Trends, Flame Spectra, and the Lithium Reduction-Potential Paradox`,
          bodyTex: String.raw`Because each alkali metal contributes only one delocalized $ns^1$ valence electron per atom to metallic bonding, cohesive energy is weak and falls steadily as atomic radius grows: melting points drop from $\ce{Li}$ ($180.5^\circ\mathrm{C}$) through $\ce{Na}$ ($97.8^\circ\mathrm{C}$) and $\ce{K}$ ($63.5^\circ\mathrm{C}$) to $\ce{Cs}$ ($28.5^\circ\mathrm{C}$). Low $ns \to np$ electronic excitation energies produce intense diagnostic flame colors ($\ce{Li}$ crimson $671\;\mathrm{nm}$, $\ce{Na}$ yellow D-doublet $589\;\mathrm{nm}$, $\ce{K}$ lilac $766\;\mathrm{nm}$).

All alkali metals react vigorously (and increasingly violently down the group) with water:
$$\ce{2 M(s) + 2 H2O(l) -> 2 M+(aq) + 2 OH-(aq) + H2(g)}$$
Yet a famous thermodynamic puzzle arises: lithium has the **highest** first ionization energy in Group 1 ($I_1 = +520\;\mathrm{kJ\cdot mol^{-1}}$ vs. $+496$ for $\ce{Na}$ and $+419$ for $\ce{K}$), yet lithium is the **strongest thermodynamic reducing agent in water** ($E^\circ(\ce{Li+/Li}) = -3.040\;\mathrm{V}$ vs. $-2.714\;\mathrm{V}$ for $\ce{Na}$ and $-2.931\;\mathrm{V}$ for $\ce{K}$). Decomposing $\ce{M(s) -> M+(aq) + e-}$ into a three-step **Born-Haber enthalpy cycle** resolves the paradox:
$$\Delta H^\circ_{\mathrm{ox}} = \Delta_{\mathrm{sub}} H^\circ(\ce{M}) + I_1(\ce{M}) + \Delta_{\mathrm{hyd}} H^\circ(\ce{M+})$$
Because $\ce{Li^+}$ has the smallest ionic radius ($r = 76\;\mathrm{pm}$), its exothermic hydration enthalpy ($\Delta_{\mathrm{hyd}} H^\circ = -520\;\mathrm{kJ\cdot mol^{-1}}$) is over $110\;\mathrm{kJ\cdot mol^{-1}}$ more favorable than that of $\ce{Na^+}$ ($-406\;\mathrm{kJ\cdot mol^{-1}}$), more than compensating for lithium's higher sublimation and ionization costs. Note that lithium reacts **kinetically** more gently with water than $\ce{Na}$ or $\ce{K}$ only because its higher melting point prevents it from melting into a high-surface-area molten droplet.`,
        },
        {
          id: 'chem-21-1-b2',
          heading: String.raw`2. Oxygen Speciation, Liquid Ammonia Solvated Electrons, and Crown Ethers`,
          bodyTex: String.raw`Burning alkali metals in excess dry $\ce{O2}$ produces three distinct oxygen anions whose stabilities are governed by cation-anion size matching (large low-charge cations stabilize large polarizable anions against disproportionation):
- **Lithium ($\ce{Li}$):** Forms predominantly the normal **oxide** ($\ce{4 Li + O2 -> 2 Li2O}$, containing $\ce{O^{2-}}$, diamagnetic, $\mathrm{O}$ oxidation state $-2$) because small $\ce{Li^+}$ achieves large lattice energy with compact $\ce{O^{2-}}$.
- **Sodium ($\ce{Na}$):** Forms predominantly **sodium peroxide** ($\ce{2 Na + O2 -> Na2O2}$, containing diamagnetic $\ce{O2^{2-}}$, $\ce{O-O}$ single bond, oxidation state $-1$).
- **Potassium, Rubidium, Cesium ($\ce{K, Rb, Cs}$):** Large cations stabilize **superoxides** ($\ce{M + O2 -> MO2}$, containing paramagnetic $\ce{O2^-}$, bond order $1.5$, one unpaired $\pi^*$ electron, average oxidation state $-\dfrac{1}{2}$). Potassium superoxide is used in spacecraft and submarine life-support canisters because it simultaneously scrubs exhaled $\ce{CO2}$ and regenerates breathable $\ce{O2}$:
$$\ce{4 KO2(s) + 2 CO2(g) -> 2 K2CO3(s) + 3 O2(g)}$$

**Solutions in Anhydrous Liquid Ammonia ($\ce{NH3(l)}$, $-33^\circ\mathrm{C}$):** Alkali metals dissolve reversibly without $\ce{H2}$ evolution (in the absence of transition-metal catalysts) by ionizing into ammoniated cations and **cavity-trapped solvated electrons**:
$$\ce{M(s) ->[NH3(l)] M+(NH3)_x + e^-(NH3)_y}$$
Dilute solutions ($< 1\;\mathrm{M}$) are intensely **royal blue** (broad absorption tailing from $1500\;\mathrm{nm}$ into the red) and paramagnetic, serving as clean one-electron reductants in the **Birch reduction** of aromatic rings. Above $\sim 3\;\mathrm{M}$, solvated electrons spin-pair and delocalize into a **copper-bronze** metallic conducting liquid.

**Macrocyclic Complexation:** Cyclic polyethers (**crown ethers**, e.g., $12$-crown-$4$ for $\ce{Li+}$, $15$-crown-$5$ for $\ce{Na+}$, $18$-crown-$6$ for $\ce{K+}$) and bicyclic **cryptands** encapsulate alkali ions via size-matched ion-dipole rings, enabling salts like $\ce{KMnO4}$ to dissolve in nonpolar organic solvents and even stabilizing exotic **alkalide** ($\ce{[Na(2.2.2\text{-}crypt)]+Na-}$) and **electride** ($\ce{[Cs(18\text{-}crown\text{-}6)2]+e-}$) crystals.`,
        },
        {
          id: 'chem-21-1-b3',
          heading: String.raw`3. Industrial Alkali Processes (Downs Cell, Solvay) and the $\ce{Li \sim Mg}$ Diagonal Relationship`,
          bodyTex: String.raw`Because aqueous electrolysis of $\ce{NaCl}$ reduces $\ce{H2O}$ to $\ce{H2}$ instead of $\ce{Na+}$, metallic sodium is manufactured in the **Downs cell** by electrolyzing a molten $\ce{NaCl}$ ($40\%$) / $\ce{CaCl2}$ ($60\%$) eutectic mixture ($\ce{CaCl2}$ lowers the melting point from $801^\circ\mathrm{C}$ to $580^\circ\mathrm{C}$ to suppress sodium vapor fogging and energy waste):
$$\ce{2 NaCl(l) ->[580^\circ\mathrm{C}] 2 Na(l) + Cl2(g)}$$
Sodium carbonate (**soda ash**, $\ce{Na2CO3}$, essential for glassmaking) is produced via the **Solvay ammonia-soda process**, which bypasses the direct nonspontaneous salt swap by exploiting the low solubility of $\ce{NaHCO3}$ in cold ammoniated brine:
- **Carbonation:** $\ce{NaCl(aq) + NH3(aq) + CO2(g) + H2O(l) -> NaHCO3(s) + NH4Cl(aq)}$.
- **Calcination:** $\ce{2 NaHCO3(s) ->[\Delta] Na2CO3(s) + H2O(g) + CO2(g)}$ (recycling half the $\ce{CO2}$).
- **Ammonia recovery:** $\ce{2 NH4Cl(aq) + Ca(OH)2(aq) -> 2 NH3(g) + CaCl2(aq) + 2 H2O(l)}$ (using $\ce{CaO}$ from limestone $\ce{CaCO3 -> CaO + CO2}$).
- **Overall net equation:** $\ce{2 NaCl + CaCO3 -> Na2CO3 + CaCl2}$ (with $\ce{NH3}$ acting as a closed-loop recyclable auxiliary).

**Lithium-Magnesium Diagonal Relationship ($\ce{Li \sim Mg}$):** Moving right across Period 2 shrinks radius while moving down Group 2 expands it, leaving $\ce{Li^+}$ ($r = 76\;\mathrm{pm}$) and $\ce{Mg^{2+}}$ ($r = 72\;\mathrm{pm}$) with nearly identical sizes and high polarizing power. Consequently, unlike $\ce{Na}$ through $\ce{Cs}$, lithium mimics magnesium: (1) it burns directly in $\ce{N2}$ to form a nitride ($\ce{6 Li + N2 -> 2 Li3N}$, like $\ce{Mg3N2}$); (2) its carbonate, nitrate, and hydroxide decompose thermally to the oxide ($\ce{Li2CO3 -> Li2O + CO2}$, whereas $\ce{Na2CO3}$ melts without decomposing); (3) $\ce{LiF}$, $\ce{Li2CO3}$, and $\ce{Li3PO4}$ are sparingly soluble; and (4) organolithiums ($\ce{(RLi)_4}$ tetramers) exhibit covalent character akin to Grignard reagents.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-21-1-ex1',
          number: '21.1.1',
          title: String.raw`Born-Haber Cycle Explaining the Lithium Reduction Potential Paradox`,
          promptTex: String.raw`Given the following standard enthalpies ($\mathrm{kJ\cdot mol^{-1}}$):
- $\ce{Li}$: $\Delta_{\mathrm{sub}} H^\circ = +159$, $I_1 = +520$, $\Delta_{\mathrm{hyd}} H^\circ(\ce{Li+}) = -520$.
- $\ce{Na}$: $\Delta_{\mathrm{sub}} H^\circ = +107$, $I_1 = +496$, $\Delta_{\mathrm{hyd}} H^\circ(\ce{Na+}) = -406$.
- $\ce{K}$: $\Delta_{\mathrm{sub}} H^\circ = +89$, $I_1 = +419$, $\Delta_{\mathrm{hyd}} H^\circ(\ce{K+}) = -322$.

Calculate the net oxidation enthalpy $\Delta H^\circ_{\mathrm{ox}}$ for $\ce{M(s) -> M+(aq) + e-(g)}$ for all three metals and explain why $E^\circ(\ce{Li+/Li})$ is the most negative.`,
          stepsNote: String.raw`Sum $\Delta_{\mathrm{sub}} H^\circ + I_1 + \Delta_{\mathrm{hyd}} H^\circ$ for each metal; the smallest (least endothermic) sum corresponds to the strongest aqueous reducing agent.`,
          solutionTex: String.raw`Applying Hess's law to $\ce{M(s) -> M(g) -> M+(g) + e-(g) -> M+(aq) + e-(g)}$:
- **Lithium:** $\Delta H^\circ_{\mathrm{ox}}(\ce{Li}) = +159 + 520 - 520 = +159\;\mathrm{kJ\cdot mol^{-1}}$.
- **Sodium:** $\Delta H^\circ_{\mathrm{ox}}(\ce{Na}) = +107 + 496 - 406 = +197\;\mathrm{kJ\cdot mol^{-1}}$.
- **Potassium:** $\Delta H^\circ_{\mathrm{ox}}(\ce{K}) = +89 + 419 - 322 = +186\;\mathrm{kJ\cdot mol^{-1}}$.

Even though $\ce{Li}$ requires the highest sublimation and ionization energy ($+679\;\mathrm{kJ\cdot mol^{-1}}$ combined), its intensely exothermic hydration energy ($-520\;\mathrm{kJ\cdot mol^{-1}}$) gives it the lowest overall enthalpy cost by $38\;\mathrm{kJ\cdot mol^{-1}}$ over $\ce{Na}$ and $27\;\mathrm{kJ\cdot mol^{-1}}$ over $\ce{K}$, directly matching the experimental ordering $E^\circ(\ce{Li+/Li}) = -3.040\;\mathrm{V} < E^\circ(\ce{K+/K}) = -2.931\;\mathrm{V} < E^\circ(\ce{Na+/Na}) = -2.714\;\mathrm{V}$.`,
        },
        {
          id: 'chem-21-1-ex2',
          number: '21.1.2',
          title: String.raw`Potassium Superoxide ($\ce{KO2}$) Life-Support $\ce{CO2}$ Scrubbing and $\ce{O2}$ Yield`,
          promptTex: String.raw`An emergency submarine rebreather canister holds $1.00\;\mathrm{kg}$ of potassium superoxide ($\ce{KO2}$, $M = 71.10\;\mathrm{g\cdot mol^{-1}}$), reacting via $\ce{4 KO2(s) + 2 CO2(g) -> 2 K2CO3(s) + 3 O2(g)}$. Compute the moles of $\ce{CO2}$ scrubbed and the volume of $\ce{O2(g)}$ generated at $298.15\;\mathrm{K}$ and $1.00\;\mathrm{bar}$ ($R = 0.083145\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}}$).`,
          stepsNote: String.raw`Use stoichiometric ratios $\dfrac{2}{4}\;\mathrm{mol}\;\ce{CO2}$ and $\dfrac{3}{4}\;\mathrm{mol}\;\ce{O2}$ per mole of $\ce{KO2}$.`,
          solutionTex: String.raw`Moles of $\ce{KO2}$ in $1.00\;\mathrm{kg}$:
$$n_{\ce{KO2}} = \dfrac{1{,}000\;\mathrm{g}}{71.10\;\mathrm{g\cdot mol^{-1}}} = 14.065\;\mathrm{mol}$$
Moles of $\ce{CO2}$ removed and $\ce{O2}$ released:
$$n_{\ce{CO2}} = \dfrac{2}{4}(14.065) = 7.03\;\mathrm{mol}, \qquad n_{\ce{O2}} = \dfrac{3}{4}(14.065) = 10.55\;\mathrm{mol}$$
Volume of $\ce{O2}$ generated at $298.15\;\mathrm{K}$ and $1.00\;\mathrm{bar}$:
$$V_{\ce{O2}} = \dfrac{n_{\ce{O2}}RT}{P} = \dfrac{(10.55)(0.083145)(298.15)}{1.00} = 262\;\mathrm{L}$$`,
        },
        {
          id: 'chem-21-1-ex3',
          number: '21.1.3',
          title: String.raw`Downs-Cell Molten $\ce{NaCl}$ Electrolysis Production Rate`,
          promptTex: String.raw`An industrial Downs cell electrolyzes molten $\ce{NaCl}/\ce{CaCl2}$ eutectic at $I = 4.00 \times 10^4\;\mathrm{A}$ for $24.0\;\mathrm{h}$ with $85.0\%$ current efficiency ($\varepsilon_I = 0.850$). Calculate the daily yields in kilograms of molten sodium ($M = 22.99\;\mathrm{g\cdot mol^{-1}}$) and byproduct chlorine gas ($M = 70.90\;\mathrm{g\cdot mol^{-1}}$).`,
          stepsNote: String.raw`Use Faraday's law $m = \dfrac{\varepsilon_I I t M}{n F}$ with $n = 1$ for $\ce{Na}$ and $n = 2$ for $\ce{Cl2}$.`,
          solutionTex: String.raw`Total charge passed in $24.0\;\mathrm{h}$ ($t = 86{,}400\;\mathrm{s}$):
$$Q = I t = (4.00 \times 10^4\;\mathrm{A})(86{,}400\;\mathrm{s}) = 3.456 \times 10^9\;\mathrm{C}$$
Daily sodium yield ($n = 1$):
$$m_{\ce{Na}} = \dfrac{(0.850)(3.456 \times 10^9)(22.99)}{(1)(96{,}485)} = 7.00 \times 10^5\;\mathrm{g} = 700\;\mathrm{kg}$$
Daily chlorine gas yield ($n = 2$):
$$m_{\ce{Cl2}} = \dfrac{(0.850)(3.456 \times 10^9)(70.90)}{(2)(96{,}485)} = 1.079 \times 10^6\;\mathrm{g} = 1{,}080\;\mathrm{kg}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-21-1-pp1',
          number: '21.1.1',
          title: String.raw`Alkali Metal Reactions with Water, Nitrogen, and Liquid Ammonia`,
          difficulty: 'Foundational',
          promptTex: String.raw`Write balanced chemical equations for (a) potassium metal reacting with liquid water, (b) lithium metal burning in dry nitrogen gas, and (c) sodium metal dissolving gently in anhydrous liquid ammonia at $-40^\circ\mathrm{C}$.`,
          hintTex: String.raw`Remember lithium forms ionic $\ce{Li3N}$ and sodium forms solvated electrons $\ce{e^-(NH3)}$ in anhydrous $\ce{NH3(l)}$.`,
          solutionTex: String.raw`- (a) $\ce{2 K(s) + 2 H2O(l) -> 2 K+(aq) + 2 OH-(aq) + H2(g)}$
- (b) $\ce{6 Li(s) + N2(g) -> 2 Li3N(s)}$
- (c) $\ce{Na(s) ->[NH3(l)] Na+(NH3) + e^-(NH3)}$ (producing a deep blue paramagnetic solution)`,
        },
        {
          id: 'chem-21-1-pp2',
          number: '21.1.2',
          title: String.raw`Comparing Oxygen Regeneration Capacity of $\ce{KO2}$ vs. $\ce{Na2O2}$`,
          difficulty: 'Standard',
          promptTex: String.raw`Both $\ce{KO2}$ ($M = 71.10\;\mathrm{g\cdot mol^{-1}}$, $\ce{4 KO2 + 2 CO2 -> 2 K2CO3 + 3 O2}$) and $\ce{Na2O2}$ ($M = 77.98\;\mathrm{g\cdot mol^{-1}}$, $\ce{2 Na2O2 + 2 CO2 -> 2 Na2CO3 + O2}$) scrub $\ce{CO2}$ and release $\ce{O2}$ ($M = 32.00\;\mathrm{g\cdot mol^{-1}}$). Calculate the mass percentage of releasable $\ce{O2}$ delivered by each reagent and explain why $\ce{KO2}$ is preferred for portable breathing packs.`,
          hintTex: String.raw`Compute grams of $\ce{O2}$ produced per $1\;\mathrm{mol}$ of reagent divided by the reagent molar mass.`,
          solutionTex: String.raw`- For $\ce{KO2}$ ($\dfrac{3}{4}\;\mathrm{mol}\;\ce{O2}$ per $\mathrm{mol}\;\ce{KO2}$): $\dfrac{\dfrac{3}{4}(32.00)}{71.10} \times 100\% = 33.8\%\;\ce{O2}$ by mass.
- For $\ce{Na2O2}$ ($\dfrac{1}{2}\;\mathrm{mol}\;\ce{O2}$ per $\mathrm{mol}\;\ce{Na2O2}$): $\dfrac{\dfrac{1}{2}(32.00)}{77.98} \times 100\% = 20.5\%\;\ce{O2}$ by mass.

Thus $\ce{KO2}$ delivers $65\%$ more breathable oxygen per kilogram of canister weight.`,
        },
        {
          id: 'chem-21-1-pp3',
          number: '21.1.3',
          title: String.raw`Ionic Potential and Thermal Decomposition of $\ce{Li2CO3}$ vs. $\ce{Na2CO3}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`Using ionic radii $r(\ce{Li+}) = 76\;\mathrm{pm}$, $r(\ce{Na+}) = 102\;\mathrm{pm}$, and $r(\ce{Mg^{2+}}) = 72\;\mathrm{pm}$, compute the ionic potential $\phi = \dfrac{z}{r}$ (in $\mathrm{nm^{-1}}$) for each cation and explain why $\ce{Li2CO3}$ decomposes thermally ($\ce{Li2CO3 -> Li2O + CO2}$) like $\ce{MgCO3}$, whereas $\ce{Na2CO3}$ resists decomposition even above $1000^\circ\mathrm{C}$.`,
          hintTex: String.raw`Compare $\phi$ and the lattice-energy gain $\Delta U_{\mathrm{lat}}$ upon converting bulky $\ce{CO3^{2-}}$ ($r \approx 178\;\mathrm{pm}$) into compact $\ce{O^{2-}}$ ($r = 140\;\mathrm{pm}$).`,
          solutionTex: String.raw`Converting radii to $\mathrm{nm}$ ($1\;\mathrm{nm} = 1000\;\mathrm{pm}$):
$$\phi(\ce{Li+}) = \dfrac{1}{0.076} = 13.2\;\mathrm{nm^{-1}}, \qquad \phi(\ce{Na+}) = \dfrac{1}{0.102} = 9.8\;\mathrm{nm^{-1}}, \qquad \phi(\ce{Mg^{2+}}) = \dfrac{2}{0.072} = 27.8\;\mathrm{nm^{-1}}$$
Because lattice energy scales as $\dfrac{1}{r_+ + r_-}$, replacing large $\ce{CO3^{2-}}$ with small $\ce{O^{2-}}$ produces a much larger fractional contraction in $r_+ + r_-$ (and thus a far larger stabilizing lattice-energy gain) for small, strongly polarizing $\ce{Li+}$ and $\ce{Mg^{2+}}$ than for larger $\ce{Na+}$. That extra lattice stabilization lowers $\Delta_{\mathrm{r}} H^\circ$ of $\ce{M2CO3 -> M2O + CO2}$ enough for entropy ($+T\Delta S^\circ$) to drive decomposition of $\ce{Li2CO3}$ and $\ce{MgCO3}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Born-Haber Aqueous Oxidation Cycle',
          formulaTex: String.raw`\Delta H^\circ_{\mathrm{ox}} = \Delta_{\mathrm{sub}} H^\circ(\ce{M}) + I_1(\ce{M}) + \Delta_{\mathrm{hyd}} H^\circ(\ce{M+})`,
          conditionNote: String.raw`Explains why $E^\circ(\ce{Li+/Li}) = -3.040\;\mathrm{V}$ is the most negative despite lithium having the highest $I_1$.`,
        },
        {
          name: 'Superoxide Life-Support Scrubbing',
          formulaTex: String.raw`\ce{4 KO2(s) + 2 CO2(g) -> 2 K2CO3(s) + 3 O2(g)}`,
          conditionNote: String.raw`$\ce{O2^-}$ is paramagnetic with MO bond order $1.5$; $\ce{KO2}$ yields $33.8\%$ $\ce{O2}$ by mass.`,
        },
        {
          name: 'Solvay Soda-Ash Overall Stoichiometry',
          formulaTex: String.raw`\ce{2 NaCl + CaCO3 -> Na2CO3 + CaCl2}`,
          conditionNote: String.raw`Driven indirectly via precipitation of sparingly soluble $\ce{NaHCO3}$ with recycled $\ce{NH3}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming all alkali metals burn in excess $\ce{O2}$ to form normal oxides $\ce{M2O}$; only $\ce{Li}$ forms $\ce{Li2O}$, while $\ce{Na}$ forms $\ce{Na2O2}$ and $\ce{K, Rb, Cs}$ form superoxides $\ce{MO2}$.`,
        String.raw`Assuming lithium's gentler kinetic reaction with water means it has a less negative $E^\circ$; thermodynamically $\ce{Li}$ is the strongest reducing agent in water ($-3.040\;\mathrm{V}$).`,
        String.raw`Forgetting that $\ce{CaCl2}$ is added to the Downs cell solely as a melting-point depressant (not as the primary electrolyzed salt; $\ce{Na+}$ reduces preferentially over $\ce{Ca^{2+}}$ under cell conditions).`,
      ],
    },
    {
      id: 'chem-21-2',
      chapterNumber: 21,
      sectionCode: '21.2',
      title: String.raw`Group 2 (Alkaline-Earth Metals): $\ce{Be \sim Al}$ Diagonal Chemistry, Solubility Trends, Water Hardness, and Dow Magnesium`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-9-3', 'chem-18-1', 'chem-21-1'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Periodic Table of the Elements',
          context: String.raw`Compare Group 2 ionic radii, hydration energies, and the $\ce{Be \sim Al}$ diagonal pairing.`,
        },
        {
          pageId: 'flame-test',
          label: 'Flame Test & Emission Spectroscope',
          context: String.raw`Observe brick-red ($\ce{Ca}$), crimson ($\ce{Sr}$), and apple-green ($\ce{Ba}$) alkaline-earth flame emissions.`,
        },
      ],
      learningObjectives: [
        String.raw`Explain the **diagonal relationship** between beryllium and aluminum ($\ce{Be \sim Al}$) via matching charge-to-radius ratios, covalent polymeric $\ce{BeCl2}$ chains, and amphoteric $\ce{Be(OH)2}$ dissolution.`,
        String.raw`Account quantitatively for the **opposing solubility trends** down Group 2: hydroxides ($\ce{M(OH)2}$) become **more** soluble while sulfates ($\ce{MSO4}$) and carbonates ($\ce{MCO3}$) become **less** soluble due to competing lattice and hydration enthalpies.`,
        String.raw`Quantify temporary versus permanent **water hardness** (in $\mathrm{ppm}\;\ce{CaCO3}$), balance lime-soda and zeolite ion-exchange softening, and trace the industrial **lime cycle** and **Dow seawater magnesium** process.`,
      ],
      overviewTex: String.raw`With two $ns^2$ valence electrons per atom, the **alkaline-earth metals** ($\ce{Be, Mg, Ca, Sr, Ba}$) are harder, denser, and higher-melting than their Group 1 neighbors, forming dipositive $\ce{M^{2+}}$ cations whose fourfold higher electrostatic charge density ($z^2 = 4$) amplifies both lattice and hydration enthalpies. Their chemistry highlights three classic inorganic principles: covalent polarization in $\ce{Be^{2+}}$ (mirroring $\ce{Al^{3+}}$), opposing anion-size-controlled solubility trends down the group, and the large-scale calcium/magnesium chemistry governing limestone geology, water softening, and structural metallurgy.`,
      lectureBlocks: [
        {
          id: 'chem-21-2-b1',
          heading: String.raw`1. Beryllium Anomalies and the $\ce{Be \sim Al}$ Diagonal Relationship`,
          bodyTex: String.raw`At the top of Group 2, the small $\ce{Be^{2+}}$ cation ($r = 27\;\mathrm{pm}$ in $4$-coordinate environments, $45\;\mathrm{pm}$ in $6$-coordinate) possesses an extraordinary charge-to-radius ratio almost identical to diagonal neighbor $\ce{Al^{3+}}$ ($r = 53.5\;\mathrm{pm}$). Rather than forming purely ionic salts like $\ce{Ca, Sr, Ba}$, beryllium exhibits strongly **covalent** and **amphoteric** chemistry:
- **Polymeric Covalent Halides:** Solid $\ce{BeCl2}$ forms infinite $1\mathrm{D}$ chains of tetrahedral $sp^3$ beryllium centers linked by dative $\ce{Cl}$ lone-pair bridges (dissociating to linear $sp$ $\ce{Cl-Be-Cl}$ monomers only in the vapor phase above $900\;\mathrm{K}$), directly mirroring dimeric $\ce{Al2Cl6}$.
- **Aqueous Hydrolysis Acidity:** Hydrated $\ce{[Be(H2O)4]^{2+}}$ polarizes coordinated $\ce{O-H}$ bonds so strongly that aqueous $\ce{Be^{2+}}$ salts are distinctly acidic ($\mathrm{p}K_a \approx 5.7$), closely matching $\ce{[Al(H2O)6]^{3+}}$ ($\mathrm{p}K_a = 4.97$).
- **Unique Group 2 Amphoterism:** While $\ce{Mg(OH)2}$ through $\ce{Ba(OH)2}$ are strictly basic, $\ce{Be(OH)2}$ dissolves in both strong acid and strong base (just like $\ce{Al(OH)3}$):
$$\ce{Be(OH)2(s) + 2 H3O+(aq) -> [Be(H2O)4]^{2+}(aq)}, \qquad \ce{Be(OH)2(s) + 2 OH-(aq) -> [Be(OH)4]^{2-}(aq)}$$
- **Passivation and Carbides:** Both $\ce{Be}$ and $\ce{Al}$ resist attack by concentrated $\ce{HNO3}$ via dense oxide skins ($\ce{BeO}$, $\ce{Al2O3}$), and both form ionic methanides ($\ce{Be2C}$, $\ce{Al4C3}$) that liberate $\ce{CH4}$ upon hydrolysis.`,
        },
        {
          id: 'chem-21-2-b2',
          heading: String.raw`2. Opposing Solubility Trends Down Group 2 and Carbonate Thermal Stability`,
          bodyTex: String.raw`The enthalpy of dissolution of an ionic solid balances the endothermic lattice enthalpy ($\Delta H_{\mathrm{lat}} > 0$) against the exothermic sum of cation and anion hydration enthalpies ($\Delta H_{\mathrm{hyd}} < 0$):
$$\Delta_{\mathrm{sol}} H^\circ = \Delta H_{\mathrm{lat}} + \Delta_{\mathrm{hyd}} H^\circ(\ce{M^{2+}}) + \Delta_{\mathrm{hyd}} H^\circ(\ce{X^{2-}\text{ or }2 X^-})$$
Both $\Delta H_{\mathrm{lat}} \propto \dfrac{1}{r_+ + r_-}$ (Kapustinskii scaling) and $|\Delta_{\mathrm{hyd}} H^\circ(\ce{M^{2+}})| \propto \dfrac{1}{r_+}$ decrease as $r_+$ increases from $\ce{Mg^{2+}}$ ($72\;\mathrm{pm}$) to $\ce{Ba^{2+}}$ ($135\;\mathrm{pm}$). Which term drops faster depends critically on the **anion radius $r_-$**:
- **Small Anions ($\ce{OH-}$, $r_- = 133\;\mathrm{pm}$; $\ce{F-}$, $r_- = 133\;\mathrm{pm}$):** Because $r_- \approx r_+$, increasing $r_+$ sharply enlarges $r_+ + r_-$, so **$\Delta H_{\mathrm{lat}}$ falls faster than $|\Delta_{\mathrm{hyd}} H^\circ(\ce{M^{2+}})|$**. Dissolution becomes progressively **more favorable** down the group: $\ce{Mg(OH)2}$ ($K_{\mathrm{sp}} = 5.6 \times 10^{-12}$, milk of magnesia) is nearly insoluble, whereas $\ce{Ba(OH)2}$ is moderately soluble ($0.2\;\mathrm{M}$).
- **Large Anions ($\ce{SO4^{2-}}$, $r_- = 258\;\mathrm{pm}$; $\ce{CO3^{2-}}$; $\ce{CrO4^{2-}}$):** Because $r_- \gg r_+$, changing $r_+$ barely alters $r_+ + r_-$, so $\Delta H_{\mathrm{lat}}$ decreases only mildly while **$|\Delta_{\mathrm{hyd}} H^\circ(\ce{M^{2+}})|$ plunges by over $600\;\mathrm{kJ\cdot mol^{-1}}$**. Dissolution becomes progressively **less favorable** down the group: $\ce{MgSO4}$ (Epsom salt) is highly soluble, $\ce{CaSO4}$ (gypsum) is sparingly soluble, and $\ce{BaSO4}$ ($K_{\mathrm{sp}} = 1.1 \times 10^{-10}$, medical X-ray contrast meal) is virtually insoluble.

Similarly, thermal decomposition of carbonates ($\ce{MCO3(s) ->[\Delta] MO(s) + CO2(g)}$) requires progressively **higher** temperatures down Group 2 ($\ce{BeCO3} < 100^\circ\mathrm{C}$, $\ce{MgCO3}\;350^\circ\mathrm{C}$, $\ce{CaCO3}\;898^\circ\mathrm{C}$, $\ce{BaCO3}\;1360^\circ\mathrm{C}$) because larger, less polarizing cations gain less lattice energy upon shrinking $\ce{CO3^{2-}}$ into $\ce{O^{2-}}$.`,
        },
        {
          id: 'chem-21-2-b3',
          heading: String.raw`3. Water Hardness, the Lime Cycle, and the Dow Seawater Magnesium Process`,
          bodyTex: String.raw`**Hard water** contains dissolved divalent $\ce{Ca^{2+}}$ and $\ce{Mg^{2+}}$ ions that precipitate insoluble fatty-acid soap scum ($\ce{Ca(C17H35COO)2}$) and form insulating boiler scale ($\ce{CaCO3}$). Total hardness is reported conventionally as equivalent $\mathrm{mg\cdot L^{-1}}$ ($\mathrm{ppm}$) of $\ce{CaCO3}$ ($M = 100.09\;\mathrm{g\cdot mol^{-1}}$):
- **Temporary (Carbonate) Hardness ($\ce{Ca(HCO3)2}$, $\ce{Mg(HCO3)2}$):** Removed simply by boiling (driving off $\ce{CO2}$) or by adding slaked lime ($\ce{Ca(OH)2}$, Clark's process):
$$\ce{Ca^{2+}(aq) + 2 HCO3^-(aq) ->[\Delta] CaCO3(s) + H2O(l) + CO2(g)}$$
- **Permanent (Non-Carbonate) Hardness ($\ce{CaSO4}$, $\ce{MgCl2}$):** Unaffected by boiling; removed chemically by adding washing soda ($\ce{Na2CO3}$, precipitating $\ce{CaCO3}$ / $\ce{MgCO3}$) or continuously via **cation-exchange resins / sodium zeolites**:
$$\ce{Ca^{2+}(aq) + 2 NaZ(s) <=> CaZ2(s) + 2 Na+(aq)}$$
which are regenerated by flushing with concentrated $\ce{NaCl}$ brine.

**Industrial Calcium and Magnesium Cycles:** Calcining limestone produces quicklime ($\ce{CaCO3 ->[\Delta] CaO + CO2}$), which hydrates exothermically to slaked lime ($\ce{CaO + H2O -> Ca(OH)2}$), the least expensive industrial base globally and primary binder of Portland cement. In the **Dow seawater process**, magnesium ($[\ce{Mg^{2+}}] \approx 0.053\;\mathrm{M}$ in seawater) is precipitated using seashell-derived $\ce{Ca(OH)2}$, neutralized with $\ce{HCl}$ to $\ce{MgCl2}$, dried, and electrolyzed molten:
$$\ce{Mg^{2+}(aq) + Ca(OH)2(s) -> Mg(OH)2(s) + Ca^{2+}(aq)}, \qquad \ce{MgCl2(l) ->[700^\circ\mathrm{C}] Mg(l) + Cl2(g)}$$
Metallic magnesium also reacts with organic halides in dry ether to form **Grignard reagents** ($\ce{R-X + Mg ->[Et2O] RMgX}$), foundational nucleophilic carbon-carbon bond-forming reagents in organic synthesis.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-21-2-ex1',
          number: '21.2.1',
          title: String.raw`Temporary vs. Permanent Water Hardness ($\mathrm{ppm}\;\ce{CaCO3}$) and Softening Stoichiometry`,
          promptTex: String.raw`A municipal groundwater sample contains $1.50 \times 10^{-3}\;\mathrm{M}\;\ce{Ca(HCO3)2}$ and $8.00 \times 10^{-4}\;\mathrm{M}\;\ce{MgSO4}$. (a) Calculate the temporary, permanent, and total water hardness expressed in $\mathrm{mg\cdot L^{-1}}$ ($\mathrm{ppm}$) of $\ce{CaCO3}$ ($M = 100.09\;\mathrm{g\cdot mol^{-1}}$). (b) Compute the mass of soda ash ($\ce{Na2CO3}$, $M = 105.99\;\mathrm{g\cdot mol^{-1}}$) needed to precipitate all permanent hardness from $1{,}000\;\mathrm{L}$ of this water after boiling.`,
          stepsNote: String.raw`Convert each divalent cation molarity to equivalent $\ce{CaCO3}$ concentration via $c_{\mathrm{ppm}} = [\ce{M^{2+}}] \times 100.09\;\mathrm{g\cdot mol^{-1}} \times 10^3\;\mathrm{mg\cdot g^{-1}}$.`,
          solutionTex: String.raw`**(a) Hardness Breakdown ($\mathrm{ppm}\;\ce{CaCO3}$):**
- **Temporary hardness ($\ce{Ca(HCO3)2}$):**
$$(1.50 \times 10^{-3}\;\mathrm{mol\cdot L^{-1}})(100.09\;\mathrm{g\cdot mol^{-1}})(10^3\;\mathrm{mg\cdot g^{-1}}) = 150.1\;\mathrm{ppm}\;\ce{CaCO3}$$
- **Permanent hardness ($\ce{MgSO4}$):**
$$(8.00 \times 10^{-4}\;\mathrm{mol\cdot L^{-1}})(100.09\;\mathrm{g\cdot mol^{-1}})(10^3\;\mathrm{mg\cdot g^{-1}}) = 80.1\;\mathrm{ppm}\;\ce{CaCO3}$$
- **Total hardness:** $150.1 + 80.1 = 230.2\;\mathrm{ppm}\;\ce{CaCO3}$ (classified as very hard water, $> 180\;\mathrm{ppm}$).

**(b) Soda Ash Required for $1{,}000\;\mathrm{L}$ After Boiling:**
Boiling precipitates $\ce{Ca(HCO3)2}$ completely, leaving $n_{\ce{Mg^{2+}}} = (8.00 \times 10^{-4}\;\mathrm{mol\cdot L^{-1}})(1{,}000\;\mathrm{L}) = 0.800\;\mathrm{mol}$. By $1:1$ stoichiometry ($\ce{Mg^{2+} + CO3^{2-} -> MgCO3(s)}$):
$$m_{\ce{Na2CO3}} = (0.800\;\mathrm{mol})(105.99\;\mathrm{g\cdot mol^{-1}}) = 84.8\;\mathrm{g}$$`,
        },
        {
          id: 'chem-21-2-ex2',
          number: '21.2.2',
          title: String.raw`Thermochemical Analysis of $\ce{MgSO4}$ vs. $\ce{BaSO4}$ Solubility`,
          promptTex: String.raw`Using standard enthalpies of formation ($\mathrm{kJ\cdot mol^{-1}}$): $\ce{MgSO4(s)} = -1284.9$, $\ce{Mg^{2+}(aq)} = -466.9$, $\ce{BaSO4(s)} = -1473.2$, $\ce{Ba^{2+}(aq)} = -537.6$, and $\ce{SO4^{2-}(aq)} = -909.3$, calculate $\Delta_{\mathrm{sol}} H^\circ$ for both $\ce{MgSO4}$ and $\ce{BaSO4}$. Given $\Delta_{\mathrm{hyd}} H^\circ(\ce{Mg^{2+}}) = -1922$ and $\Delta_{\mathrm{hyd}} H^\circ(\ce{Ba^{2+}}) = -1309\;\mathrm{kJ\cdot mol^{-1}}$, explain the $+117.6\;\mathrm{kJ\cdot mol^{-1}}$ enthalpy shift.`,
          stepsNote: String.raw`Compute $\Delta_{\mathrm{sol}} H^\circ = \Delta_f H^\circ(\ce{M^{2+},aq}) + \Delta_f H^\circ(\ce{SO4^{2-},aq}) - \Delta_f H^\circ(\ce{MSO4,s})$ for each salt.`,
          solutionTex: String.raw`**Enthalpies of Solution:**
$$\Delta_{\mathrm{sol}} H^\circ(\ce{MgSO4}) = -466.9 + (-909.3) - (-1284.9) = -91.3\;\mathrm{kJ\cdot mol^{-1}}\;\;(\text{strongly exothermic, soluble})$$
$$\Delta_{\mathrm{sol}} H^\circ(\ce{BaSO4}) = -537.6 + (-909.3) - (-1473.2) = +26.3\;\mathrm{kJ\cdot mol^{-1}}\;\;(\text{endothermic, insoluble})$$

**Physical Origin of the $+117.6\;\mathrm{kJ\cdot mol^{-1}}$ Shift:**
Moving from $\ce{Mg^{2+}}$ to $\ce{Ba^{2+}}$, cation hydration weakens drastically by $\Delta(\Delta_{\mathrm{hyd}} H^\circ) = -1309 - (-1922) = +613\;\mathrm{kJ\cdot mol^{-1}}$. Because $\ce{SO4^{2-}}$ is already large ($r_- = 258\;\mathrm{pm}$), enlarging the cation lowers the lattice enthalpy by only $\sim 495\;\mathrm{kJ\cdot mol^{-1}}$. The hydration penalty outpaces the lattice savings by $+118\;\mathrm{kJ\cdot mol^{-1}}$, rendering $\ce{BaSO4}$ virtually insoluble.`,
        },
        {
          id: 'chem-21-2-ex3',
          number: '21.2.3',
          title: String.raw`Dow Seawater Process Material Balance for Magnesium Metal`,
          promptTex: String.raw`Seawater contains $[\ce{Mg^{2+}}] = 0.0530\;\mathrm{M}$. In a Dow extraction plant achieving $90.0\%$ overall magnesium recovery from seawater, calculate (a) the volume of seawater (in $\mathrm{m^3}$) that must be processed to produce $1.00\;\mathrm{metric\;ton}$ ($1.00 \times 10^6\;\mathrm{g}$) of magnesium metal ($M = 24.31\;\mathrm{g\cdot mol^{-1}}$), and (b) the minimum stoichiometric mass of quicklime ($\ce{CaO}$, $M = 56.08\;\mathrm{g\cdot mol^{-1}}$) consumed to precipitate that magnesium as $\ce{Mg(OH)2}$.`,
          stepsNote: String.raw`Note $1\;\mathrm{m^3} = 1{,}000\;\mathrm{L}$, and $1\;\mathrm{mol}\;\ce{CaO}$ yields $1\;\mathrm{mol}\;\ce{Ca(OH)2}$, precipitating $1\;\mathrm{mol}\;\ce{Mg(OH)2}$.`,
          solutionTex: String.raw`Moles of magnesium metal in $1.00\;\mathrm{metric\;ton}$:
$$n_{\ce{Mg}} = \dfrac{1.00 \times 10^6\;\mathrm{g}}{24.31\;\mathrm{g\cdot mol^{-1}}} = 4.114 \times 10^4\;\mathrm{mol}$$
**(a) Seawater Volume Required (at $90.0\%$ recovery):**
$$V_{\mathrm{sw}} = \dfrac{n_{\ce{Mg}}}{(0.900)(0.0530\;\mathrm{mol\cdot L^{-1}})} = 8.62 \times 10^5\;\mathrm{L} = 862\;\mathrm{m^3}$$
**(b) Stoichiometric Quicklime ($\ce{CaO}$) Consumed:**
$$m_{\ce{CaO}} = (4.114 \times 10^4\;\mathrm{mol})(56.08\;\mathrm{g\cdot mol^{-1}}) = 2.31 \times 10^6\;\mathrm{g} = 2{,}310\;\mathrm{kg}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-21-2-pp1',
          number: '21.2.1',
          title: String.raw`Beryllium Diagonal Amphoterism and $\ce{BeCl2}$ Hybridization`,
          difficulty: 'Foundational',
          promptTex: String.raw`Write the balanced net ionic equations showing the amphoteric dissolution of solid $\ce{Be(OH)2}$ in (a) aqueous $\ce{HCl}$ and (b) aqueous $\ce{NaOH}$, and state the hybridization of $\ce{Be}$ in gaseous monomeric $\ce{BeCl2}$ versus solid polymeric $(\ce{BeCl2})_n$.`,
          hintTex: String.raw`Beryllium prefers $4$-coordination in aqueous ions ($\ce{[Be(H2O)4]^{2+}}$, $\ce{[Be(OH)4]^{2-}}$) and solid polymers.`,
          solutionTex: String.raw`- (a) $\ce{Be(OH)2(s) + 2 H3O+(aq) -> [Be(H2O)4]^{2+}(aq)}$
- (b) $\ce{Be(OH)2(s) + 2 OH-(aq) -> [Be(OH)4]^{2-}(aq)}$
- Gaseous $\ce{Cl-Be-Cl}$ is linear **$sp$**, whereas solid polymeric $(\ce{BeCl2})_n$ uses bridging $\ce{Cl}$ lone pairs to give tetrahedral **$sp^3$** beryllium centers.`,
        },
        {
          id: 'chem-21-2-pp2',
          number: '21.2.2',
          title: String.raw`Total Water Hardness from Measured $\ce{Ca^{2+}}$ and $\ce{Mg^{2+}}$ Mass Concentrations`,
          difficulty: 'Standard',
          promptTex: String.raw`An ion chromatography assay of well water measures $120.0\;\mathrm{mg\cdot L^{-1}}$ of $\ce{Ca^{2+}}$ ($40.08\;\mathrm{g\cdot mol^{-1}}$) and $24.31\;\mathrm{mg\cdot L^{-1}}$ of $\ce{Mg^{2+}}$ ($24.31\;\mathrm{g\cdot mol^{-1}}$). Compute the total water hardness in $\mathrm{ppm}\;\ce{CaCO3}$ ($100.09\;\mathrm{g\cdot mol^{-1}}$).`,
          hintTex: String.raw`Convert both ions to molarity ($\mathrm{mol\cdot L^{-1}}$), sum them, and multiply by $100.09 \times 10^3\;\mathrm{mg\cdot mol^{-1}}$.`,
          solutionTex: String.raw`$$[\ce{Ca^{2+}}] = \dfrac{0.1200}{40.08} = 2.994 \times 10^{-3}\;\mathrm{M}, \qquad [\ce{Mg^{2+}}] = \dfrac{0.02431}{24.31} = 1.000 \times 10^{-3}\;\mathrm{M}$$
$$\text{Total hardness} = (3.994 \times 10^{-3})(100.09)(10^3) = 400\;\mathrm{ppm}\;\ce{CaCO3}$$`,
        },
        {
          id: 'chem-21-2-pp3',
          number: '21.2.3',
          title: String.raw`Radius-Ratio Proof of Opposing Group 2 Solubility Trends`,
          difficulty: 'Derivation',
          promptTex: String.raw`Model lattice enthalpy as $U_{\mathrm{lat}}(r_+) = \dfrac{C_L}{r_+ + r_-}$ and cation hydration magnitude as $H_{\mathrm{hyd}}(r_+) = \dfrac{C_H}{r_+}$ (positive constants $C_L, C_H$). Compute the derivative $\dfrac{d}{dr_+}(U_{\mathrm{lat}} - H_{\mathrm{hyd}})$ to prove that increasing $r_+$ makes dissolution **more exothermic** ($\dfrac{d\Delta_{\mathrm{sol}} H}{dr_+} < 0$) when $r_-$ is small ($\dfrac{r_+}{r_+ + r_-} > \sqrt{\dfrac{C_H}{C_L}}$), and **more endothermic** when $r_-$ is large.`,
          hintTex: String.raw`Differentiate $\dfrac{C_L}{r_+ + r_-} - \dfrac{C_H}{r_+}$ with respect to $r_+$ and inspect the sign of the resulting difference.`,
          solutionTex: String.raw`Differentiating $\Delta_{\mathrm{sol}} H(r_+) = \dfrac{C_L}{r_+ + r_-} - \dfrac{C_H}{r_+} + \text{const}$ with respect to cation radius $r_+$:
$$\dfrac{d(\Delta_{\mathrm{sol}} H)}{dr_+} = -\dfrac{C_L}{(r_+ + r_-)^2} + \dfrac{C_H}{r_+^2}$$
- When **$r_-$ is large** ($\ce{SO4^{2-}}, \ce{CO3^{2-}}$), $(r_+ + r_-)^2 \gg r_+^2$, so the positive hydration-loss term $+\dfrac{C_H}{r_+^2}$ dominates ($\dfrac{d\Delta_{\mathrm{sol}} H}{dr_+} > 0$), decreasing solubility down the group.
- When **$r_-$ is small** ($\ce{OH-}, \ce{F-}$), $r_+ + r_-$ is comparable to $r_+$ and the negative lattice-drop term $-\dfrac{C_L}{(r_+ + r_-)^2}$ wins ($\dfrac{d\Delta_{\mathrm{sol}} H}{dr_+} < 0$), increasing solubility down the group.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Beryllium Diagonal Amphoterism',
          formulaTex: String.raw`\ce{Be(OH)2(s) + 2 OH^-(aq) -> [Be(OH)4]^{2-}(aq)}`,
          conditionNote: String.raw`Uniquely amphoteric in Group 2, mirroring $\ce{Al(OH)3}$ in Group 13.`,
        },
        {
          name: 'Dissolution Enthalpy Balance',
          formulaTex: String.raw`\Delta_{\mathrm{sol}} H^\circ = \Delta H_{\mathrm{lat}} + \Delta_{\mathrm{hyd}} H^\circ(\ce{M^{2+}}) + \Delta_{\mathrm{hyd}} H^\circ(\text{anion})`,
          conditionNote: String.raw`Small anions ($\ce{OH-}, \ce{F-}$): solubility rises down Group 2; large anions ($\ce{SO4^{2-}}, \ce{CO3^{2-}}$): solubility drops.`,
        },
        {
          name: 'Water Hardness Conversion',
          formulaTex: String.raw`\text{Hardness}\;(\mathrm{ppm}\;\ce{CaCO3}) = \left([\ce{Ca^{2+}}] + [\ce{Mg^{2+}}]\right)(100.09 \times 10^3)`,
          conditionNote: String.raw`Concentrations in $\mathrm{mol\cdot L^{-1}}$; boiling removes temporary ($\ce{HCO3-}$) hardness only.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming all Group 2 salts follow the same solubility trend down the group; $\ce{M(OH)2}$ and $\ce{MSO4}$ move in **opposite** directions.`,
        String.raw`Assuming boiling removes permanent hardness ($\ce{CaSO4}$, $\ce{MgCl2}$); only bicarbonate temporary hardness precipitates upon heating.`,
        String.raw`Treating $\ce{Be^{2+}}$ compounds as simple ionic salts like $\ce{Ca^{2+}}$; $\ce{BeCl2}$ and $\ce{Be(OH)2}$ are predominantly covalent and closely resemble $\ce{Al^{3+}}$.`,
      ],
    },
    {
      id: 'chem-21-3',
      chapterNumber: 21,
      sectionCode: '21.3',
      title: String.raw`Group 13 Part I (Boron): $\mathrm{3c}$-$\mathrm{2e}$ Boranes, Wade's Polyhedral Rules, Borates, and Boron Nitride`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-10-3', 'chem-10-4', 'chem-10-5', 'chem-21-2'],
      learningObjectives: [
        String.raw`Explain electron-deficient **three-center two-electron ($\mathrm{3c}$-$\mathrm{2e}$)** banana bridging bonds in **diborane ($\ce{B2H6}$)** and contrast its $12$-electron bonding with ethane ($\ce{C2H6}$, $14\;e^-$) and $\ce{Al2Cl6}$.`,
        String.raw`Classify polyhedral boranes and carboranes as **closo** ($n + 1$), **nido** ($n + 2$), or **arachno** ($n + 3$) clusters using **Wade's Polyhedral Skeletal Electron Pair Theory ($\mathrm{PSEPT}$)**.`,
        String.raw`Explain the inverted Lewis acidity order of boron trihalides ($\ce{BF3 < BCl3 < BBr3}$) via $p_\pi$-$p_\pi$ back-donation, balance **boric acid** and **borax** equilibria, and compare **borazine ($\ce{B3N3H6}$)** and **boron nitride ($\ce{BN}$)** to their isoelectronic carbon analogues.`,
      ],
      overviewTex: String.raw`Boron ($2s^2 2p^1$) is the sole nonmetal in Group 13: with three valence electrons distributed across four valence orbitals and prohibitively high ionization energies ($I_1 + I_2 + I_3 = 6{,}887\;\mathrm{kJ\cdot mol^{-1}}$), boron never forms simple $\ce{B^{3+}}$ cations. Instead, it conquers electron deficiency through **three-center two-electron ($\mathrm{3c}$-$\mathrm{2e}$)** delocalized bridges, **icosahedral polyhedral clusters** governed by Wade's rules, and strong Lewis acid coordination chemistry.`,
      lectureBlocks: [
        {
          id: 'chem-21-3-b1',
          heading: String.raw`1. Elemental Boron and Diborane ($\ce{B2H6}$) $\mathrm{3c}$-$\mathrm{2e}$ Banana Bonding`,
          bodyTex: String.raw`Elemental boron adopts ultra-hard, high-melting ($2076^\circ\mathrm{C}$) covalent network allotropes built from linked **$\ce{B12}$ icosahedra** held together by delocalized multi-center bonds. Its simplest hydride is not monomeric $\ce{BH3}$ (which has an incomplete $6$-electron octet and immediately dimerizes) but **diborane ($\ce{B2H6}$)**:
- **Electron Count:** $2(3) + 6(1) = 12$ total valence electrons (two electrons **fewer** than ethane's $14$, making an ethane-like structure with $7$ two-center bonds impossible).
- **Geometry and Bonding:** Four terminal $\ce{B-H}$ bonds lie in one plane and use $8$ valence electrons as normal $\mathrm{2c}$-$\mathrm{2e}$ $\sigma$ bonds ($d_{\ce{B-H,term}} = 119\;\mathrm{pm}$). The remaining $4$ valence electrons form **two $\mathrm{3c}$-$\mathrm{2e}$ bridging $\ce{B-H-B}$ "banana" bonds** above and below the molecular plane ($d_{\ce{B-H,bridge}} = 133\;\mathrm{pm}$, bond order $\dfrac{1}{2}$ per $\ce{B-H}$ leg), giving each boron atom a distorted **tetrahedral $sp^3$** environment.

Because bridging bonds open easily under nucleophilic attack, diborane undergoes clean cleavage with Lewis bases (forming $\ce{H3B\cdot THF}$ and $\ce{H3B\cdot NMe3}$), converts into the indispensable reducing agent **sodium borohydride** ($\ce{2 NaH + B2H6 -> 2 NaBH4}$), and adds syn across alkenes (**Brown hydroboration**).`,
        },
        {
          id: 'chem-21-3-b2',
          heading: String.raw`2. Higher Boranes, Carboranes, and Wade's Polyhedral Skeletal Electron Pair Rules`,
          bodyTex: String.raw`Higher boranes ($\ce{B4H10}$, $\ce{B5H9}$, $\ce{B10H14}$, $\ce{[B12H12]^{2-}}$) form stunning triangulated polyhedral cages (**deltahedra**) rationalized by **Wade's Rules (PSEPT)**. For a cluster containing $n$ boron vertices (each $\ce{B-H}$ unit donates $2$ electrons to the cage skeleton; each additional $\ce{H}$ atom donates $1$ electron; each unit of negative charge adds $1$ electron):
$$\text{Skeletal Electron Pairs}\;(\mathrm{SEP}) = \dfrac{2n + (\text{extra }\ce{H}) + (\text{anionic charge})}{2}$$
The number of $\mathrm{SEP}$ relative to vertex count $n$ dictates the exact polyhedral class:

$$\begin{array}{lllll}
\hline
\textbf{Class} & \textbf{Formula} & \textbf{SEP} & \textbf{Deltahedron Geometry} & \textbf{Canonical Examples} \\
\hline
\textbf{closo} & \ce{[B_nH_n]^{2-}} & n + 1 & \text{Closed }n\text{-vertex deltahedron} & \ce{[B6H6]^{2-}}\;(\text{octahedron}),\;\ce{[B12H12]^{2-}}\;(\text{icosahedron}) \\
\textbf{nido} & \ce{B_nH_{n+4}} & n + 2 & (n+1)\text{-deltahedron minus }1\text{ vertex} & \ce{B5H9}\;(\text{square pyramid}),\;\ce{B6H10},\;\ce{B10H14} \\
\textbf{arachno} & \ce{B_nH_{n+6}} & n + 3 & (n+2)\text{-deltahedron minus }2\text{ vertices} & \ce{B4H10}\;(\text{butterfly}),\;\ce{B5H11} \\
\hline
\end{array}$$

Because a $\ce{C-H}$ fragment ($4 + 1 - 2 = 3$ skeletal $e^-$) is strictly **isolobal and isoelectronic** with $\ce{B-H-}$ ($3 + 1 + 1 - 2 = 3$ skeletal $e^-$), replacing two $\ce{BH-}$ vertices in $\ce{[B12H12]^{2-}}$ with two $\ce{CH}$ groups yields the neutral, remarkably air- and heat-stable **closo-carborane** $\ce{C2B10H12}$ ($n = 12$, $\mathrm{SEP} = 13 = n + 1$).`,
        },
        {
          id: 'chem-21-3-b3',
          heading: String.raw`3. Boron Halides, Boric Acid/Borax, and Isoelectronic $\ce{B-N}$ Analogues`,
          bodyTex: String.raw`**Inverted Lewis Acidity of $\ce{BX3}$:** Naive electronegativity predicts $\ce{BF3}$ should be the strongest Lewis acid among boron trihalides, yet experiment reveals the exact **opposite** order:
$$\ce{BF3 < BCl3 < BBr3} \quad (\text{increasing Lewis acid strength toward }\ce{NH3}\text{ or }\ce{NMe3})$$
The explanation is **intramolecular $p_\pi$-$p_\pi$ back-donation**: small fluorine $2p$ lone pairs overlap far more efficiently with boron's empty $2p_z$ orbital than diffuse $3p$ ($\ce{Cl}$) or $4p$ ($\ce{Br}$) orbitals. Forming a tetrahedral adduct $\ce{X3B\cdot L}$ requires breaking this partial $\ce{B=X}$ $\pi$ bond and pyramidalizing the planar molecule, imposing the highest reorganization penalty on $\ce{BF3}$.

**Boric Acid and Borax:** Orthoboric acid ($\ce{B(OH)3}$) is a **monoprotic Lewis acid** ($\mathrm{p}K_a = 9.24$) that abstracts $\ce{OH-}$ from water rather than ionizing its own $\ce{O-H}$ protons:
$$\ce{B(OH)3(aq) + 2 H2O(l) <=> [B(OH)4]^-(aq) + H3O+(aq)}$$
The mineral **borax** ($\ce{Na2B4O7\cdot 10 H2O}$, structurally $\ce{Na2[B4O5(OH)4]\cdot 8 H2O}$ containing two trigonal $sp^2$ and two tetrahedral $sp^3$ borons) hydrolyzes cleanly in water to an exact $1:1$ $\ce{B(OH)3}/\ce{[B(OH)4]-}$ **primary pH buffer** at $\mathrm{pH} = 9.24$.

**Isoelectronic $\ce{B-N}$ Analogues of Carbon:** Because a $\ce{B-N}$ pair ($3 + 5 = 8$ valence $e^-$) is isoelectronic with $\ce{C-C}$ ($4 + 4 = 8$), boron-nitrogen compounds mirror carbon allotropes and aromatics:
- **Borazine ($\ce{B3N3H6}$, "inorganic benzene"):** Planar hexagonal ring with equal $\ce{B-N}$ bond lengths ($144\;\mathrm{pm}$), but unlike nonpolar benzene ($\ce{C6H6}$), $\ce{B^{\delta+}-N^{\delta-}}$ polarity concentrates $\pi$ density on $\ce{N}$, making borazine undergo facile $1,2$-addition of $\ce{HCl}$ (giving $\ce{B3N3H9Cl3}$) rather than electrophilic substitution.
- **Boron Nitride ($\ce{BN}$):** Exists as slippery white layered **hexagonal $h$-$\ce{BN}$** (isostructural with graphite, yet an **electrical insulator** with $E_g \approx 5.9\;\mathrm{eV}$ because $\ce{B-N}$ polarity opens a wide band gap) and ultra-hard **cubic $c$-$\ce{BN}$** (zinc-blende diamond analogue, second only to diamond in hardness and thermally stable in air above $1200^\circ\mathrm{C}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-21-3-ex1',
          number: '21.3.1',
          title: String.raw`Electron Accounting and Bridging Bond Diagnosis: $\ce{B2H6}$ vs. $\ce{C2H6}$ vs. $\ce{Al2Cl6}$`,
          promptTex: String.raw`Compare total valence electrons, bridging bond type ($\mathrm{3c}$-$\mathrm{2e}$ vs. $\mathrm{2c}$-$\mathrm{2e}$), and central-atom hybridization across $\ce{C2H6}$, $\ce{B2H6}$, and $\ce{Al2Cl6}$.`,
          stepsNote: String.raw`Check whether the bridging atom ($\ce{H}$ vs. $\ce{Cl}$) possesses lone pairs available for dative $\mathrm{2c}$-$\mathrm{2e}$ donation.`,
          solutionTex: String.raw`- **Ethane ($\ce{C2H6}$):** $2(4) + 6(1) = 14$ valence $e^-$, supporting $7$ standard $\mathrm{2c}$-$\mathrm{2e}$ bonds ($6\;\ce{C-H} + 1\;\ce{C-C}$); tetrahedral $sp^3$ carbon, no bridging atoms.
- **Diborane ($\ce{B2H6}$):** $2(3) + 6(1) = 12$ valence $e^-$. Because $\ce{H}$ has zero lone pairs, the two central $\ce{H}$ atoms share $2\;e^-$ across three nuclei in **two $\mathrm{3c}$-$\mathrm{2e}$ $\ce{B-H-B}$ bridges** (plus $4$ terminal $\mathrm{2c}$-$\mathrm{2e}$ $\ce{B-H}$ bonds); distorted tetrahedral $sp^3$ boron.
- **Aluminum Chloride Dimer ($\ce{Al2Cl6}$):** $2(3) + 6(7) = 48$ valence $e^-$. Bridging $\ce{Cl}$ atoms donate lone pairs into empty $\ce{Al}$ orbitals, forming **normal $\mathrm{2c}$-$\mathrm{2e}$ dative $\ce{Al <- Cl}$ bridges** (not electron-deficient $\mathrm{3c}$-$\mathrm{2e}$ bonds); tetrahedral $sp^3$ aluminum.`,
        },
        {
          id: 'chem-21-3-ex2',
          number: '21.3.2',
          title: String.raw`Classifying Boranes and Carboranes via Wade's Rules`,
          promptTex: String.raw`Determine the skeletal electron pair ($\mathrm{SEP}$) count, Wade structural class (**closo**, **nido**, or **arachno**), and parent deltahedron for (a) $\ce{[B6H6]^{2-}}$, (b) $\ce{B5H9}$, (c) $\ce{B4H10}$, and (d) the carborane $\ce{C2B10H12}$.`,
          stepsNote: String.raw`Count $2\;e^-$ per $\ce{BH}$ vertex, $3\;e^-$ per $\ce{CH}$ vertex, $1\;e^-$ per extra $\ce{H}$, and $1\;e^-$ per negative charge, then divide by $2$ to get $\mathrm{SEP}$.`,
          solutionTex: String.raw`- **(a) $\ce{[B6H6]^{2-}}$ ($n = 6$):** $6(\ce{BH}) \times 2 + 2(\text{charge}) = 14$ skeletal $e^- \implies \mathrm{SEP} = 7 = n + 1$ (**closo**, closed $6$-vertex octahedron).
- **(b) $\ce{B5H9}$ ($n = 5$):** Rewrite as $(\ce{BH})_5\ce{H4} \implies 5(2) + 4(1) = 14$ skeletal $e^- \implies \mathrm{SEP} = 7 = n + 2$ (**nido**, octahedron missing $1$ vertex = square pyramid).
- **(c) $\ce{B4H10}$ ($n = 4$):** Rewrite as $(\ce{BH})_4\ce{H6} \implies 4(2) + 6(1) = 14$ skeletal $e^- \implies \mathrm{SEP} = 7 = n + 3$ (**arachno**, octahedron missing $2$ adjacent vertices = butterfly).
- **(d) $\ce{C2B10H12}$ ($n = 12$):** Rewrite as $(\ce{CH})_2(\ce{BH})_{10} \implies 2(3) + 10(2) = 26$ skeletal $e^- \implies \mathrm{SEP} = 13 = n + 1$ (**closo**, closed $12$-vertex icosahedron).`,
        },
        {
          id: 'chem-21-3-ex3',
          number: '21.3.3',
          title: String.raw`Boric Acid $\mathrm{pH}$ and Borax Primary Buffer Equilibria`,
          promptTex: String.raw`(a) Calculate the $\mathrm{pH}$ of a $0.100\;\mathrm{M}$ aqueous solution of boric acid ($\ce{B(OH)3}$, $\mathrm{p}K_a = 9.24$, $K_a = 5.75 \times 10^{-10}$). (b) Write the balanced hydrolysis reaction of borax ($\ce{Na2[B4O5(OH)4]\cdot 8 H2O}$) in water and explain why an aqueous borax solution maintains $\mathrm{pH} = 9.24$ across wide dilutions.`,
          stepsNote: String.raw`Use $[\ce{H3O+}] = \sqrt{K_a C_0}$ for weak monoprotic $\ce{B(OH)3}$, and note the $2:2$ molar ratio of $\ce{B(OH)3}$ to $\ce{[B(OH)4]-}$ formed from borax.`,
          solutionTex: String.raw`**(a) $\mathrm{pH}$ of $0.100\;\mathrm{M}\;\ce{B(OH)3}$:**
$$\ce{B(OH)3(aq) + 2 H2O(l) <=> [B(OH)4]^-(aq) + H3O+(aq)}$$
$$[\ce{H3O+}] = \sqrt{(5.75 \times 10^{-10})(0.100)} = 7.58 \times 10^{-6}\;\mathrm{M} \implies \mathrm{pH} = -\log_{10}(7.58 \times 10^{-6}) = 5.12$$

**(b) Borax Hydrolysis Buffer:**
$$\ce{[B4O5(OH)4]^{2-}(aq) + 5 H2O(l) -> 2 B(OH)3(aq) + 2 [B(OH)4]^-(aq)}$$
Because each mole of borax generates an **exact $1:1$ equimolar mixture** of weak acid $\ce{B(OH)3}$ and its conjugate base $\ce{[B(OH)4]-}$, the Henderson-Hasselbalch equation gives $\mathrm{pH} = \mathrm{p}K_a + \log_{10}(1) = 9.24$, making borax a standard NIST primary $\mathrm{pH}$ calibration buffer.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-21-3-pp1',
          number: '21.3.1',
          title: String.raw`Boron Hybridization Changes in Lewis Adducts and Hydride Cleavage`,
          difficulty: 'Foundational',
          promptTex: String.raw`Identify the hybridization and geometric change at boron for (a) $\ce{BF3 + F- -> BF4-}$, (b) $\ce{BF3 + NH3 -> F3B\cdot NH3}$, and (c) $\ce{B2H6 + 2 NaH -> 2 NaBH4}$.`,
          hintTex: String.raw`Track boron coordination number before and after each reaction.`,
          solutionTex: String.raw`In both (a) and (b), boron transitions from trigonal planar **$sp^2$** ($120^\circ$) to tetrahedral **$sp^3$** ($109.5^\circ$). In (c), boron is already distorted tetrahedral **$sp^3$** in $\ce{B2H6}$ and converts into a symmetric regular tetrahedral **$sp^3$** $\ce{BH4-}$ ion (replacing two $\mathrm{3c}$-$\mathrm{2e}$ bridges with four normal $\mathrm{2c}$-$\mathrm{2e}$ $\ce{B-H}$ bonds).`,
        },
        {
          id: 'chem-21-3-pp2',
          number: '21.3.2',
          title: String.raw`Wade's Rules Classification of $\ce{B6H10}$, $\ce{[B5H8]-}$, and $\ce{B5H11}$`,
          difficulty: 'Standard',
          promptTex: String.raw`Compute the $\mathrm{SEP}$ count and classify each cluster as **closo**, **nido**, or **arachno**: (a) $\ce{B6H10}$, (b) $\ce{[B5H8]-}$, and (c) $\ce{B5H11}$.`,
          hintTex: String.raw`Rewrite each species as $(\ce{BH})_n\ce{H}_m^{q-}$ and evaluate $\mathrm{SEP} = n + \dfrac{m + q}{2}$.`,
          solutionTex: String.raw`- (a) $\ce{B6H10} = (\ce{BH})_6\ce{H4}$: $\mathrm{SEP} = 6 + \dfrac{4}{2} = 8 = n + 2 \implies$ **nido** (pentagonal bipyramid minus $1$ vertex).
- (b) $\ce{[B5H8]-} = [(\ce{BH})_5\ce{H3}]^-$: $\mathrm{SEP} = 5 + \dfrac{3 + 1}{2} = 7 = n + 2 \implies$ **nido** (deprotonated conjugate base of $\ce{B5H9}$).
- (c) $\ce{B5H11} = (\ce{BH})_5\ce{H6}$: $\mathrm{SEP} = 5 + \dfrac{6}{2} = 8 = n + 3 \implies$ **arachno** (pentagonal bipyramid minus $2$ vertices).`,
        },
        {
          id: 'chem-21-3-pp3',
          number: '21.3.3',
          title: String.raw`Deriving the General Wade $\mathrm{SEP}$ Formula from Total Valence Electrons`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a neutral borane $\ce{B_nH_{n+m}}$ with $n$ terminal $\mathrm{2c}$-$\mathrm{2e}$ $\ce{B-H}$ bonds (one per boron vertex), start from the total valence electron count $N_v = 3n + (n + m)$ and subtract the $2n$ electrons locked in terminal $\ce{B-H}$ bonds to derive $\mathrm{SEP} = n + \dfrac{m}{2}$, explaining why **closo** ($m = 0$) requires a $2-$ charge.`,
          hintTex: String.raw`Divide the remaining skeletal electrons $N_{\mathrm{skel}} = N_v - 2n$ by $2$.`,
          solutionTex: String.raw`Total valence electrons in $\ce{B_nH_{n+m}}$:
$$N_v = 3n + (n + m) = 4n + m$$
Subtracting $2n$ electrons used by the $n$ *exo*-polyhedral $\mathrm{2c}$-$\mathrm{2e}$ $\ce{B-H}$ bonds leaves $N_{\mathrm{skel}} = 2n + m$ skeletal electrons, or:
$$\mathrm{SEP} = \dfrac{2n + m}{2} = n + \dfrac{m}{2}$$
A closed **closo** $n$-vertex deltahedron has exactly $n + 1$ bonding skeletal molecular orbitals (requiring $n + 1$ pairs). Setting $m = 0$ ($\ce{B_nH_n}$) supplies only $n$ pairs (missing $2$ electrons), so adding a $2-$ charge ($\ce{[B_nH_n]^{2-}}$) fills all $n + 1$ bonding MOs cleanly.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Wade Skeletal Electron Pairs (PSEPT)',
          formulaTex: String.raw`\mathrm{SEP} = n + \dfrac{m + q}{2} \qquad \text{for }[(\ce{BH})_n\ce{H}_m]^{q-}`,
          conditionNote: String.raw`$n + 1$ = closo, $n + 2$ = nido, $n + 3$ = arachno; each $\ce{CH}$ vertex is equivalent to $\ce{BH-}$.`,
        },
        {
          name: 'Boric Acid Lewis Hydrolysis',
          formulaTex: String.raw`\ce{B(OH)3(aq) + 2 H2O(l) <=> [B(OH)4]^-(aq) + H3O+(aq)} \qquad (\mathrm{p}K_a = 9.24)`,
          conditionNote: String.raw`Monoprotic Lewis acid accepting $\ce{OH-}$; borax hydrolyzes to a $1:1$ buffer at $\mathrm{pH} = 9.24$.`,
        },
        {
          name: 'Boron Trihalide Lewis Acidity Order',
          formulaTex: String.raw`\ce{BF3 < BCl3 < BBr3}`,
          conditionNote: String.raw`Inverted relative to electronegativity because strong $2p_\pi$-$2p_\pi$ $\ce{F -> B}$ back-donation stabilizes planar $\ce{BF3}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Drawing diborane ($\ce{B2H6}$) with a direct $\ce{B-B}$ single bond like ethane; $\ce{B2H6}$ has only $12$ valence electrons and requires two $\mathrm{3c}$-$\mathrm{2e}$ $\ce{B-H-B}$ bridges.`,
        String.raw`Predicting $\ce{BF3}$ to be a stronger Lewis acid than $\ce{BBr3}$ based solely on fluorine electronegativity while ignoring $\ce{F -> B}$ $2p_\pi$-$2p_\pi$ back-donation.`,
        String.raw`Treating boric acid ($\ce{B(OH)3}$) as a triprotic Brønsted acid; it is strictly a monoprotic Lewis acid that abstracts $\ce{OH-}$ from water.`,
      ],
    },
    {
      id: 'chem-21-4',
      chapterNumber: 21,
      sectionCode: '21.4',
      title: String.raw`Group 13 Part II ($\ce{Al, Ga, In, Tl}$): Bayer-Hall-Héroult Metallurgy, Amphoterism, III-V Semiconductors, and the Thallium Inert-Pair Effect`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-9-3', 'chem-19-1', 'chem-19-3', 'chem-21-3'],
      toolConnections: [
        {
          pageId: 'electrolysis-lab',
          label: 'Electrolysis & Faraday Apparatus',
          context: String.raw`Quantify aluminum mass yield and electrical energy demand in Hall-Héroult molten cryolite smelting.`,
        },
      ],
      learningObjectives: [
        String.raw`Balance the **Bayer bauxite purification** and **Hall-Héroult electrolytic smelting** processes ($\ce{2 Al2O3 + 3 C -> 4 Al + 3 CO2}$) and calculate aluminum production rates, carbon consumption, and **thermite** enthalpy.`,
        String.raw`Explain aqueous $\ce{[Al(H2O)6]^{3+}}$ hydrolysis acidity ($\mathrm{p}K_a = 4.97$), **amphoteric $\ce{Al(OH)3}$** solubility, and dative $\mathrm{2c}$-$\mathrm{2e}$ bridging in dimeric $\ce{Al2Cl6}$.`,
        String.raw`Account for the **$d$-block (scandide) contraction** in gallium ($r(\ce{Ga}) < r(\ce{Al})$), band-gap engineering in **III-V semiconductors** ($\ce{GaAs, GaN}$), and the **$6s^2$ inert-pair effect** stabilizing $\ce{Tl+}$ over $\ce{Tl^{3+}}$.`,
      ],
      overviewTex: String.raw`Below boron, Group 13 turns sharply metallic across **aluminum** (Earth's most abundant metal, $8.2\%$ of the crust by mass), **gallium**, **indium**, and **thallium**. This quartet showcases the interplay of industrial electrochemistry (Bayer purification and Hall-Héroult smelting), aqueous cation hydrolysis and amphoterism, solid-state optoelectronic engineering ($\ce{GaN}$ blue LEDs and $\ce{GaAs}$), and the periodic anomalies caused by filled $3d^{10}$ and $4f^{14}5d^{10}$ subshells.`,
      lectureBlocks: [
        {
          id: 'chem-21-4-b1',
          heading: String.raw`1. Aluminum Metallurgy: Bayer Purification, Hall-Héroult Smelting, and Thermite`,
          bodyTex: String.raw`Aluminum's high affinity for oxygen ($\Delta_f G^\circ(\ce{Al2O3}) = -1582\;\mathrm{kJ\cdot mol^{-1}}$) prevents carbothermic blast-furnace reduction. Modern extraction operates in two industrial stages:
- **Stage 1: The Bayer Process (Amphoteric Purification of Bauxite):** Raw bauxite ore ($\ce{Al2O3\cdot xH2O}$ contaminated with basic $\ce{Fe2O3}$ and $\ce{SiO2}$) is digested in hot concentrated $\ce{NaOH}$ ($150\text{ to }200^\circ\mathrm{C}$). Amphoteric alumina dissolves as aluminate while basic $\ce{Fe2O3}$ ("red mud") stays insoluble and is filtered off:
$$\ce{Al2O3(s) + 2 OH-(aq) + 3 H2O(l) -> 2 [Al(OH)4]^-(aq)}$$
Cooling and seeding reprecipitates pure $\ce{Al(OH)3(s)}$, which is calcined at $1100^\circ\mathrm{C}$ to pure white $\ce{Al2O3}$.
- **Stage 2: The Hall-Héroult Process (Cryolite Electrolysis):** Pure $\ce{Al2O3}$ melts at an impractical $2050^\circ\mathrm{C}$, so it is dissolved ($2\text{ to }8\%$) in molten **cryolite** ($\ce{Na3AlF6}$) at $950^\circ\mathrm{C}$ and electrolyzed at $4.0\text{ to }4.5\;\mathrm{V}$ and $100\text{ to }300\;\mathrm{kA}$ using sacrificial carbon anodes:
$$\ce{2 Al2O3(dissolved) + 3 C(s) -> 4 Al(l) + 3 CO2(g)} \qquad (n = 12\;e^-\text{ per }4\;\ce{Al},\;\text{i.e., }3\;e^-\text{ per }\ce{Al})$$
Because primary smelting consumes $\sim 13.5\;\mathrm{kWh\cdot kg^{-1}}$ of electricity, **recycling aluminum scrap** (requiring only remelting at $660^\circ\mathrm{C}$) saves **$95\%$** of the energy cost.

Aluminum's intense oxophilicity also drives the **Goldschmidt thermite reaction**, generating molten iron above $2500^\circ\mathrm{C}$ for welding railway tracks:
$$\ce{2 Al(s) + Fe2O3(s) -> Al2O3(s) + 2 Fe(l)}, \qquad \Delta_{\mathrm{r}} H^\circ = -851.5\;\mathrm{kJ\cdot mol^{-1}}$$`,
        },
        {
          id: 'chem-21-4-b2',
          heading: String.raw`2. Aqueous Aluminum Acidity, Amphoterism, $\ce{Al2Cl6}$, and $\ce{LiAlH4}$`,
          bodyTex: String.raw`In water, small trivalent $\ce{Al^{3+}}$ ($r = 53.5\;\mathrm{pm}$) forms the octahedral hexaaqua complex $\ce{[Al(H2O)6]^{3+}}$, whose strong electrostatic pull weakens coordinated $\ce{O-H}$ bonds enough to make $\ce{AlCl3}$ solutions as acidic as acetic acid ($\mathrm{p}K_a = 4.97$, $K_a = 1.1 \times 10^{-5}$):
$$\ce{[Al(H2O)6]^{3+}(aq) + H2O(l) <=> [Al(H2O)5(OH)]^{2+}(aq) + H3O+(aq)}$$
Raising $\mathrm{pH}$ between $\sim 4$ and $9$ precipitates gelatinous **amphoteric** $\ce{Al(OH)3(s)}$, which redissolves in both acid and strong base ($\ce{Al(OH)3(s) + OH-(aq) -> [Al(OH)4]^-(aq)}$). Similarly, metallic aluminum (ordinarily protected by a $4\;\mathrm{nm}$ $\ce{Al2O3}$ passive film) dissolves briskly in both $\ce{HCl}$ and $\ce{NaOH}$ releasing $\ce{H2}$:
$$\ce{2 Al(s) + 2 OH-(aq) + 6 H2O(l) -> 2 [Al(OH)4]^-(aq) + 3 H2(g)}$$

Anhydrous $\ce{AlCl3}$ exists in the gas phase and nonpolar solvents as the chloro-bridged dimer **$\ce{Al2Cl6}$**, a powerhouse **Lewis acid catalyst** in Friedel-Crafts alkylation/acylation ($\ce{R-Cl + AlCl3 -> R+ + AlCl4-}$). Unlike $\ce{B2H6}$, its $\ce{Al-Cl-Al}$ bridges are ordinary $\mathrm{2c}$-$\mathrm{2e}$ coordinate bonds donated by $\ce{Cl}$ lone pairs. The anionic hydride **lithium aluminum hydride ($\ce{LiAlH4}$)** is a far stronger, less selective hydride donor than $\ce{NaBH4}$ because the longer, more polar $\ce{Al-H}$ bond ($160\;\mathrm{pm}$) carries higher hydridic character than $\ce{B-H}$ ($125\;\mathrm{pm}$).`,
        },
        {
          id: 'chem-21-4-b3',
          heading: String.raw`3. Heavier Group 13 Anomalies: $d$-Block Contraction, III-V Semiconductors, and Thallium $\mathrm{Tl^+}$`,
          bodyTex: String.raw`Descending from $\ce{Al}$ to $\ce{Ga}$, $\ce{In}$, and $\ce{Tl}$ introduces two profound periodic anomalies:
- **The $d$-Block (Scandide) Contraction in Gallium:** Gallium ($[\mathrm{Ar}]3d^{10}4s^2 4p^1$) immediately follows the first transition series. Because ten diffuse $3d$ electrons shield the $+10$ extra nuclear protons poorly, $Z_{\mathrm{eff}}$ jumps sharply, pulling $\ce{Ga}$'s covalent radius ($122\;\mathrm{pm}$) **below** aluminum's ($121\text{ to }125\;\mathrm{pm}$) and pushing its first ionization energy ($579\;\mathrm{kJ\cdot mol^{-1}}$) and electronegativity ($1.81$) **above** aluminum's ($577\;\mathrm{kJ\cdot mol^{-1}}$, $1.61$). Gallium also exhibits an extraordinary liquid range ($\mathrm{mp} = 29.8^\circ\mathrm{C}$, melting in the hand; $\mathrm{bp} = 2400^\circ\mathrm{C}$).
- **III-V Compound Semiconductors:** Pairing Group 13 cations with Group 15 anions ($\ce{GaAs}$, $\ce{GaP}$, $\ce{InP}$, $\ce{GaN}$) gives $8$-valence-electron zinc-blende/wurtzite crystals isoelectronic with $\ce{Si}$ and $\ce{Ge}$. Unlike indirect-bandgap silicon, **direct-bandgap** $\ce{GaAs}$ ($E_g = 1.42\;\mathrm{eV}$, infrared/high-speed radar chips) and **$\ce{GaN}$** ($E_g = 3.4\;\mathrm{eV}$, Nobel Prize-winning blue and white LEDs) emit photons with near-unit efficiency.
- **The $6s^2$ Inert-Pair Effect in Thallium:** Following the $4f^{14}$ lanthanides and $5d^{10}$ transition series, relativistic stabilization and poor shielding bind thallium's $6s^2$ electrons tightly. Whereas $\ce{Al^{3+}}$ and $\ce{Ga^{3+}}$ dominate, **$\ce{Tl+}$ is far more stable than $\ce{Tl^{3+}}$**: $E^\circ(\ce{Tl^{3+}/Tl+}) = +1.25\;\mathrm{V}$ makes $\ce{Tl^{3+}}$ a powerful two-electron oxidant. Notably, black crystalline **$\ce{TlI3}$** is *not* thallium(III) iodide; because $\ce{Tl^{3+}}$ oxidizes $\ce{I-}$ to $\ce{I3-}$, it is **thallium(I) triiodide**, $\ce{Tl+(I3^-)}$. Because $\ce{Tl+}$ ($r = 150\;\mathrm{pm}$) closely mimics $\ce{K+}$ ($138\;\mathrm{pm}$), it disrupts cellular $\mathrm{Na^+/K^+}$-ATPase pumps, causing severe toxicity.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-21-4-ex1',
          number: '21.4.1',
          title: String.raw`Hall-Héroult Pot Production Rate, Carbon Anode Burn, and Specific Energy`,
          promptTex: String.raw`A Hall-Héroult aluminum reduction pot runs continuously at $I = 1.50 \times 10^5\;\mathrm{A}$ and $V = 4.20\;\mathrm{V}$ with $92.0\%$ current efficiency ($\varepsilon_I = 0.920$) for $24.0\;\mathrm{h}$. Calculate (a) the kilograms of molten $\ce{Al}$ ($M = 26.98\;\mathrm{g\cdot mol^{-1}}$) produced per day, (b) the stoichiometric kilograms of carbon anode ($M = 12.011\;\mathrm{g\cdot mol^{-1}}$) oxidized to $\ce{CO2}$, and (c) the electrical energy consumed in $\mathrm{kWh\cdot kg^{-1}\;\ce{Al}}$.`,
          stepsNote: String.raw`Use $n = 3$ for $\ce{Al}$, stoichiometric ratio $\dfrac{3}{4}\;\mathrm{mol}\;\ce{C}$ per $\mathrm{mol}\;\ce{Al}$ from $\ce{2 Al2O3 + 3 C -> 4 Al + 3 CO2}$, and $1\;\mathrm{kWh} = 3.60 \times 10^6\;\mathrm{J}$.`,
          solutionTex: String.raw`Total charge per day ($t = 86{,}400\;\mathrm{s}$):
$$Q = (1.50 \times 10^5\;\mathrm{A})(86{,}400\;\mathrm{s}) = 1.296 \times 10^{10}\;\mathrm{C}$$
**(a) Daily Aluminum Yield:**
$$m_{\ce{Al}} = \dfrac{(0.920)(1.296 \times 10^{10})(26.98)}{(3)(96{,}485)} = 1.111 \times 10^6\;\mathrm{g} = 1{,}111\;\mathrm{kg}$$
**(b) Stoichiometric Carbon Anode Consumed:**
$$n_{\ce{Al}} = \dfrac{1.111 \times 10^6}{26.98} = 4.118 \times 10^4\;\mathrm{mol} \implies m_{\ce{C}} = \dfrac{3}{4}(4.118 \times 10^4)(12.011) = 3.71 \times 10^5\;\mathrm{g} = 371\;\mathrm{kg}$$
**(c) Specific Electrical Energy Consumption:**
$$w_e = \dfrac{V Q}{(3.60 \times 10^6\;\mathrm{J\cdot kWh^{-1}})\,m_{\ce{Al}}} = \dfrac{(4.20)(1.296 \times 10^{10})}{(3.60 \times 10^6)(1{,}111)} = 13.6\;\mathrm{kWh\cdot kg^{-1}\;\ce{Al}}$$`,
        },
        {
          id: 'chem-21-4-ex2',
          number: '21.4.2',
          title: String.raw`Thermite Reaction Limiting-Reactant Stoichiometry and Heat Release`,
          promptTex: String.raw`A railway welding charge mixes $50.0\;\mathrm{g}$ of powdered aluminum ($26.98\;\mathrm{g\cdot mol^{-1}}$) with $120.0\;\mathrm{g}$ of hematite ($\ce{Fe2O3}$, $159.69\;\mathrm{g\cdot mol^{-1}}$) for the thermite reaction $\ce{2 Al(s) + Fe2O3(s) -> Al2O3(s) + 2 Fe(s)}$. Given $\Delta_f H^\circ(\ce{Al2O3}) = -1675.7$ and $\Delta_f H^\circ(\ce{Fe2O3}) = -824.2\;\mathrm{kJ\cdot mol^{-1}}$, determine $\Delta_{\mathrm{r}} H^\circ$, the limiting reactant, the heat released, and the mass of molten iron ($55.845\;\mathrm{g\cdot mol^{-1}}$) formed.`,
          stepsNote: String.raw`Compare $\dfrac{n_{\ce{Al}}}{2}$ against $n_{\ce{Fe2O3}}$ to identify the limiting reagent.`,
          solutionTex: String.raw`Standard enthalpy of the thermite reaction:
$$\Delta_{\mathrm{r}} H^\circ = -1675.7 - (-824.2) = -851.5\;\mathrm{kJ\cdot mol^{-1}}$$
Initial moles:
$$n_{\ce{Al}} = \dfrac{50.0}{26.98} = 1.853\;\mathrm{mol}, \qquad n_{\ce{Fe2O3}} = \dfrac{120.0}{159.69} = 0.7515\;\mathrm{mol}$$
Since $0.7515\;\mathrm{mol}\;\ce{Fe2O3}$ requires $2(0.7515) = 1.503\;\mathrm{mol}\;\ce{Al}$ (and $1.853\;\mathrm{mol}$ is present), **$\ce{Fe2O3}$ is the limiting reactant**.
Heat released and iron formed:
$$|q| = (0.7515\;\mathrm{mol})(851.5\;\mathrm{kJ\cdot mol^{-1}}) = 640\;\mathrm{kJ}$$
$$m_{\ce{Fe}} = 2(0.7515\;\mathrm{mol})(55.845\;\mathrm{g\cdot mol^{-1}}) = 83.9\;\mathrm{g}\;\ce{Fe}$$`,
        },
        {
          id: 'chem-21-4-ex3',
          number: '21.4.3',
          title: String.raw`Thermodynamic Proof That $\ce{TlI3}$ Is Thallium(I) Triiodide, $\ce{Tl+(I3^-)}$`,
          promptTex: String.raw`Using $E^\circ(\ce{Tl^{3+}/Tl+}) = +1.25\;\mathrm{V}$ and $E^\circ(\ce{I3^-/I-}) = +0.536\;\mathrm{V}$, compute $E^\circ_{\mathrm{cell}}$ and $\Delta_{\mathrm{r}} G^\circ$ for $\ce{Tl^{3+}(aq) + 3 I-(aq) -> Tl+(aq) + I3^-(aq)}$ ($n = 2$), explaining why solid $\ce{TlI3}$ contains $\ce{Tl+}$ and linear $\ce{I3^-}$ rather than $\ce{Tl^{3+}}$ and $3\;\ce{I-}$.`,
          stepsNote: String.raw`Evaluate $E^\circ_{\mathrm{cell}} = E^\circ_{\mathrm{cathode}} - E^\circ_{\mathrm{anode}}$ and $\Delta_{\mathrm{r}} G^\circ = -n F E^\circ_{\mathrm{cell}}$.`,
          solutionTex: String.raw`$$E^\circ_{\mathrm{cell}} = E^\circ(\ce{Tl^{3+}/Tl+}) - E^\circ(\ce{I3^-/I-}) = +1.25 - 0.536 = +0.714\;\mathrm{V}$$
$$\Delta_{\mathrm{r}} G^\circ = -(2)(96{,}485)(0.714) = -1.38 \times 10^5\;\mathrm{J\cdot mol^{-1}} = -138\;\mathrm{kJ\cdot mol^{-1}}$$
Because the $6s^2$ inert-pair effect pushes $E^\circ(\ce{Tl^{3+}/Tl+})$ far above the iodide couple, $\ce{Tl^{3+}}$ spontaneously oxidizes $\ce{I-}$ to $\ce{I3^-}$, stabilizing $\ce{Tl+(I3^-)}$ (isostructural with $\ce{CsI3}$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-21-4-pp1',
          number: '21.4.1',
          title: String.raw`Balancing Bayer Alumina Dissolution and Amphoteric $\ce{Al(OH)3}$ Reactions`,
          difficulty: 'Foundational',
          promptTex: String.raw`Write balanced net ionic equations for (a) $\ce{Al2O3(s)}$ dissolving in hot aqueous $\ce{NaOH}$ (Bayer step), (b) solid $\ce{Al(OH)3}$ dissolving in aqueous $\ce{HCl}$, and (c) metallic aluminum reacting with aqueous $\ce{NaOH}$ to evolve hydrogen gas.`,
          hintTex: String.raw`Aluminum forms $\ce{[Al(H2O)6]^{3+}}$ in strong acid and $\ce{[Al(OH)4]^-}$ in strong base.`,
          solutionTex: String.raw`- (a) $\ce{Al2O3(s) + 2 OH-(aq) + 3 H2O(l) -> 2 [Al(OH)4]^-(aq)}$
- (b) $\ce{Al(OH)3(s) + 3 H3O+(aq) -> [Al(H2O)6]^{3+}(aq)}$
- (c) $\ce{2 Al(s) + 2 OH-(aq) + 6 H2O(l) -> 2 [Al(OH)4]^-(aq) + 3 H2(g)}$`,
        },
        {
          id: 'chem-21-4-pp2',
          number: '21.4.2',
          title: String.raw`Explaining Gallium's Radius and Ionization Anomaly vs. Aluminum`,
          difficulty: 'Standard',
          promptTex: String.raw`Although gallium ($Z = 31$, Period 4) has one full extra principal electron shell beyond aluminum ($Z = 13$, Period 3), its covalent radius ($122\;\mathrm{pm}$) is virtually identical to aluminum's ($121\;\mathrm{pm}$) and its first ionization energy ($579\;\mathrm{kJ\cdot mol^{-1}}$) actually exceeds aluminum's ($577\;\mathrm{kJ\cdot mol^{-1}}$). Explain this anomaly using subshell shielding and effective nuclear charge $Z_{\mathrm{eff}}$.`,
          hintTex: String.raw`Examine the $10$ electrons added between $\ce{Ca}$ ($Z = 20$) and $\ce{Ga}$ ($Z = 31$).`,
          solutionTex: String.raw`Between $\ce{Al}$ and $\ce{Ga}$, the $3d^{10}$ subshell fills across the first transition series ($Z = 21\text{ to }30$). Because diffuse $3d$ orbitals penetrate poorly toward the nucleus, they screen the $+10$ additional nuclear protons inefficiently (Slater shielding constant $\sigma < 1$ per $3d$ electron). The resulting surge in $Z_{\mathrm{eff}}$ contracts $\ce{Ga}$'s $4s$ and $4p$ orbitals (**$d$-block / scandide contraction**), canceling the expected shell expansion and elevating $I_1(\ce{Ga})$ above $I_1(\ce{Al})$.`,
        },
        {
          id: 'chem-21-4-pp3',
          number: '21.4.3',
          title: String.raw`Calculating the Acidic $\mathrm{pH}$ of Aqueous Aluminum Chloride`,
          difficulty: 'Derivation',
          promptTex: String.raw`Using $K_a = 1.1 \times 10^{-5}$ for the first hydrolysis of $\ce{[Al(H2O)6]^{3+}}$, compute the equilibrium $\mathrm{pH}$ and percentage hydrolysis of a $0.100\;\mathrm{M}\;\ce{AlCl3}$ aqueous solution, verifying that the small-$x$ approximation is valid.`,
          hintTex: String.raw`Solve $\dfrac{x^2}{0.100 - x} = 1.1 \times 10^{-5}$ for $x = [\ce{H3O+}]$.`,
          solutionTex: String.raw`For $\ce{[Al(H2O)6]^{3+} + H2O <=> [Al(H2O)5(OH)]^{2+} + H3O+}$:
$$x = [\ce{H3O+}] \approx \sqrt{(1.1 \times 10^{-5})(0.100)} = 1.05 \times 10^{-3}\;\mathrm{M}$$
Percentage hydrolysis $= \dfrac{1.05 \times 10^{-3}}{0.100} \times 100\% = 1.05\% < 5\%$ (validating the small-$x$ approximation), giving:
$$\mathrm{pH} = -\log_{10}(1.05 \times 10^{-3}) = 2.98$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Hall-Héroult Overall Smelting Reaction',
          formulaTex: String.raw`\ce{2 Al2O3(dissolved) + 3 C(s) -> 4 Al(l) + 3 CO2(g)} \qquad (3\;e^-\text{ per }\ce{Al})`,
          conditionNote: String.raw`Electrolyzed in molten cryolite ($\ce{Na3AlF6}$) at $950^\circ\mathrm{C}$; recycling saves $95\%$ of energy.`,
        },
        {
          name: 'Goldschmidt Thermite Reaction',
          formulaTex: String.raw`\ce{2 Al(s) + Fe2O3(s) -> Al2O3(s) + 2 Fe(l)}, \qquad \Delta_{\mathrm{r}} H^\circ = -851.5\;\mathrm{kJ\cdot mol^{-1}}`,
          conditionNote: String.raw`Driven by the immense stability of $\ce{Al2O3}$ ($\Delta_f H^\circ = -1675.7\;\mathrm{kJ\cdot mol^{-1}}$).`,
        },
        {
          name: 'Thallium Inert-Pair Redox Driving Force',
          formulaTex: String.raw`E^\circ(\ce{Tl^{3+}/Tl+}) = +1.25\;\mathrm{V} \implies \ce{TlI3} \equiv \ce{Tl+(I3^-)}`,
          conditionNote: String.raw`Relativistic $6s^2$ stabilization makes $+1$ the dominant oxidation state of thallium.`,
        },
      ],
      commonMistakes: [
        String.raw`Describing $\ce{Al2Cl6}$ as electron-deficient with $\mathrm{3c}$-$\mathrm{2e}$ bridges like $\ce{B2H6}$; $\ce{Al2Cl6}$ bridges are conventional $\mathrm{2c}$-$\mathrm{2e}$ dative $\ce{Cl -> Al}$ lone-pair bonds.`,
        String.raw`Assigning oxidation state $+3$ to thallium in $\ce{TlI3}$; because $\ce{Tl^{3+}}$ oxidizes $\ce{I-}$, the compound is actually $\ce{Tl+(I3^-)}$.`,
        String.raw`Assuming neutral $\ce{AlCl3(aq)}$ solutions have $\mathrm{pH} = 7$; high-charge $\ce{[Al(H2O)6]^{3+}}$ hydrolyzes strongly to give $\mathrm{pH} \approx 3$.`,
      ],
    },
    {
      id: 'chem-21-5',
      chapterNumber: 21,
      sectionCode: '21.5',
      title: String.raw`Group 14 Part I (Carbon): Allotropes, Nanocarbons, Euler Fullerene Topology, Carbides, and Inorganic Oxides`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-11-6', 'chem-12-5', 'chem-13-2'],
      toolConnections: [
        {
          pageId: 'huckel-mo',
          label: 'Hückel π Orbitals, Frost Circles & Bands',
          context: String.raw`Visualize delocalized $sp^2$ $\pi$-bands underlying graphite conductivity and graphene Dirac cones.`,
        },
      ],
      learningObjectives: [
        String.raw`Contrast the hybridization, thermodynamics, and electronic transport of **diamond**, **graphite**, **graphene**, **fullerenes ($\ce{C60}$)**, and **carbon nanotubes**, and compute the equilibrium graphite-to-diamond conversion pressure.`,
        String.raw`Apply **Euler's polyhedron theorem** ($V - E + F = 2$ for $V$ vertices, $E$ edges, and $F$ faces) to prove that every closed trivalent $V$-vertex fullerene cage contains **exactly $12$ pentagons** and $\dfrac{V - 20}{2}$ hexagons.`,
        String.raw`Classify **ionic (methanide/acetylide)**, **covalent network**, and **interstitial metallic carbides**, and analyze the bonding and industrial chemistry of $\ce{CO}$, $\ce{CO2}$, and pseudohalides ($\ce{CN-}$, $\ce{OCN-}$, $\ce{SCN-}$).`,
      ],
      overviewTex: String.raw`Carbon ($2s^2 2p^2$) stands unmatched across the periodic table in **catenation** (forming stable chains, rings, and cages) and strong **$2p_\pi$-$2p_\pi$ multiple bonding** ($\ce{C=C}$, $\ce{C#C}$, $\ce{C=O}$, $\ce{C#N}$), bridging inorganic solid-state materials with all of organic chemistry. From $3\mathrm{D}$ insulating diamond and $2\mathrm{D}$ conducting graphene to geodesic $\ce{C60}$ cages, refractory tungsten carbide, and $\pi$-acceptor carbon monoxide, carbon's bonding versatility defines modern materials science.`,
      lectureBlocks: [
        {
          id: 'chem-21-5-b1',
          heading: String.raw`1. Carbon Allotropes, Diamond-Graphite Thermodynamics, and Euler Fullerene Topology`,
          bodyTex: String.raw`Because carbon readily adopts $sp^3$, $sp^2$, and $sp$ hybridizations, it forms structurally and electronically distinct allotropes:
- **Graphite ($sp^2$):** Planar honeycomb sheets ($d_{\ce{C-C}} = 141.5\;\mathrm{pm}$) stacked $335\;\mathrm{pm}$ apart via weak dispersion forces. Delocalized $2p_z$ orbitals form a zero-gap semimetallic $\pi$-band yielding high **in-plane** electrical conductivity and lubricating cleavage. Graphite is the **thermodynamic standard state** at $298.15\;\mathrm{K}$ and $1\;\mathrm{bar}$ ($\Delta_f G^\circ \equiv 0$).
- **Diamond ($sp^3$):** Infinite $3\mathrm{D}$ tetrahedral network ($d_{\ce{C-C}} = 154.5\;\mathrm{pm}$, $\rho = 3.515\;\mathrm{g\cdot cm^{-3}}$ vs. graphite $2.267\;\mathrm{g\cdot cm^{-3}}$). A wide band gap ($E_g = 5.5\;\mathrm{eV}$) makes pure diamond an electrical insulator, while stiff covalent bonds give it the highest room-temperature thermal conductivity of any bulk solid. Diamond is **metastable** at $1\;\mathrm{bar}$ ($\Delta_f G^\circ = +2.90\;\mathrm{kJ\cdot mol^{-1}}$), persisting indefinitely only due to a high activation barrier. Because $\Delta V_m = V_m(\text{diamond}) - V_m(\text{graphite}) = -1.88\;\mathrm{cm^3\cdot mol^{-1}} < 0$, high pressure stabilizes diamond via $\left(\dfrac{\partial \Delta G}{\partial P}\right)_T = \Delta V_m$:
$$\Delta G(P) = \Delta G^\circ + \Delta V_m (P - P^\circ) = 0 \implies P_{\mathrm{eq}} \approx 1.54\;\mathrm{GPa}\;\;(298\;\mathrm{K})$$
- **Graphene, Fullerenes ($\ce{C60}$), and Nanotubes:** A single exfoliated sheet of graphite (**graphene**) displays relativistic massless Dirac-cone electron transport. Rolling graphene into seamless cylinders forms **carbon nanotubes ($\mathrm{CNTs}$)** whose chirality vector $(n, m)$ tunes them between metallic ($n - m$ divisible by $3$) and semiconducting. Wrapping an $sp^2$ sheet into a closed cage requires positive curvature introduced by $5$-membered rings: by **Euler's theorem** ($V - E + F = 2$ for $V$ vertices, $E$ edges, and $F$ faces) for any trivalent cage ($2E = 3V$) built solely of $F_5$ pentagons and $F_6$ hexagons, **$F_5 = 12$ always** and $F_6 = \dfrac{V - 20}{2}$ (yielding $12$ pentagons + $20$ hexagons for icosahedral buckminsterfullerene $\ce{C60}$, the smallest cage satisfying the isolated-pentagon rule).`,
        },
        {
          id: 'chem-21-5-b2',
          heading: String.raw`2. Classification and Reactivity of Binary Carbides`,
          bodyTex: String.raw`Depending on the electronegativity and atomic radius of its partner element, carbon forms three sharp classes of binary **carbides**:
- **Ionic (Salt-Like) Carbides (Groups 1, 2, 13):** Contain discrete anionic carbon units that hydrolyze vigorously as ultra-strong Brønsted bases:
  - **Methanides ($\ce{C^{4-}}$):** $\ce{Al4C3}$ and $\ce{Be2C}$ liberate pure methane ($\ce{Al4C3(s) + 12 H2O(l) -> 4 Al(OH)3(s) + 3 CH4(g)}$).
  - **Acetylides ($\ce{C2^{2-}}$, isoelectronic with $\ce{N2}$):** $\ce{CaC2}$ (manufactured via $\ce{CaO + 3 C ->[2000^\circ\mathrm{C}] CaC2 + CO}$) liberates acetylene gas ($\ce{CaC2(s) + 2 H2O(l) -> Ca(OH)2(aq) + C2H2(g)}$).
  - **Allylenides ($\ce{C3^{4-}}$):** $\ce{Mg2C3}$ yields propyne ($\ce{CH3-C#CH}$).
- **Covalent Network Carbides (Metalloids $\ce{Si, B}$):** Silicon carbide ($\ce{SiC}$, carborundum, diamond-like $sp^3$ network, $\mathrm{mp} > 2700^\circ\mathrm{C}$) and boron carbide ($\ce{B4C}$, tank armor and neutron absorber) are chemically inert, ultra-hard abrasives.
- **Interstitial Metallic Carbides (Early Transition Metals $\ce{Ti, W, Ta}$):** Small carbon atoms occupy octahedral holes in close-packed metal lattices ($\ce{TiC}$, $\ce{WC}$), retaining metallic conductivity while soaring to extreme hardness and melting points ($> 2800^\circ\mathrm{C}$, industrial drill bits and cutting inserts).`,
        },
        {
          id: 'chem-21-5-b3',
          heading: String.raw`3. Carbon Oxides ($\ce{CO}$, $\ce{CO2}$) and Pseudohalides ($\ce{CN-}$, $\ce{OCN-}$, $\ce{SCN-}$)`,
          bodyTex: String.raw`**Carbon Monoxide ($\ce{CO}$):** Isoelectronic with $\ce{N2}$ ($10$ valence $e^-$, bond order $3$, $D_0 = 1072\;\mathrm{kJ\cdot mol^{-1}}$, the strongest known chemical bond), $\ce{CO}$ carries its HOMO localized primarily on the less electronegative carbon atom ($\ce{^-C#O^+}$). This allows $\ce{CO}$ to donate a carbon $\sigma$ lone pair to transition metals while accepting $d_\pi \to \pi^*$ **synergistic back-bonding** (forming metal carbonyls like $\ce{Ni(CO)4}$ and $\ce{Fe(CO)5}$, and fatally binding heme $\ce{Fe^{2+}}$ over $200\times$ more tightly than $\ce{O2}$). Industrially, $\ce{CO + H2}$ (**synthesis gas / syngas**) drives methanol synthesis, Fischer-Tropsch fuels, and the **water-gas shift reaction**:
$$\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}, \qquad \Delta_{\mathrm{r}} H^\circ = -41.2\;\mathrm{kJ\cdot mol^{-1}}$$

**Carbon Dioxide ($\ce{CO2}$):** Linear nonpolar $sp$ molecule ($d_{\ce{C=O}} = 116\;\mathrm{pm}$), supercritical fluid above $T_c = 31.0^\circ\mathrm{C}$ and $P_c = 73.8\;\mathrm{bar}$ (green solvent for decaffeination), and Earth's primary long-lived greenhouse gas via its IR-active asymmetric stretch ($2349\;\mathrm{cm^{-1}}$) and bending ($667\;\mathrm{cm^{-1}}$) modes.

**Pseudohalides ($\ce{CN-}$, $\ce{OCN-}$, $\ce{SCN-}$):** Polyatomic anions that mimic halide ($\ce{X-}$) chemistry by forming volatile hydrides ($\ce{HCN}$), insoluble silver salts ($\ce{AgCN}$, $\ce{AgSCN}$), and dimers (cyanogen $\ce{(CN)2}$, analogous to $\ce{Cl2}$). Cyanide ($\ce{CN-}$, isoelectronic with $\ce{CO}$) is a potent strong-field ligand used in gold cyanidation ($\ce{4 Au + 8 CN- + O2 + 2 H2O -> 4 [Au(CN)2]- + 4 OH-}$) and a lethal cytochrome-$c$-oxidase inhibitor.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-21-5-ex1',
          number: '21.5.1',
          title: String.raw`Equilibrium Pressure for Thermodynamic Graphite-to-Diamond Conversion`,
          promptTex: String.raw`At $298.15\;\mathrm{K}$ and $1\;\mathrm{bar}$, $\Delta_{\mathrm{r}} G^\circ = +2.90\;\mathrm{kJ\cdot mol^{-1}}$ for $\ce{C(graphite) -> C(diamond)}$. Using densities $\rho_{\mathrm{graphite}} = 2.267\;\mathrm{g\cdot cm^{-3}}$ and $\rho_{\mathrm{diamond}} = 3.515\;\mathrm{g\cdot cm^{-3}}$ ($M = 12.011\;\mathrm{g\cdot mol^{-1}}$), calculate the minimum equilibrium pressure $P_{\mathrm{eq}}$ (in $\mathrm{GPa}$) at $298.15\;\mathrm{K}$ above which diamond becomes thermodynamically favored.`,
          stepsNote: String.raw`Compute molar volumes $V_m = \dfrac{M}{\rho}$ in $\mathrm{m^3\cdot mol^{-1}}$ and solve $\Delta G^\circ + \Delta V_m \Delta P = 0$.`,
          solutionTex: String.raw`Molar volumes of both allotropes:
$$V_m(\text{graphite}) = \dfrac{12.011}{2.267} = 5.298\;\mathrm{cm^3\cdot mol^{-1}}, \qquad V_m(\text{diamond}) = \dfrac{12.011}{3.515} = 3.417\;\mathrm{cm^3\cdot mol^{-1}}$$
$$\Delta V_m = 3.417 - 5.298 = -1.881\;\mathrm{cm^3\cdot mol^{-1}} = -1.881 \times 10^{-6}\;\mathrm{m^3\cdot mol^{-1}}$$
Setting $\Delta G(P_{\mathrm{eq}}) = \Delta G^\circ + \Delta V_m (P_{\mathrm{eq}} - 10^5\;\mathrm{Pa}) = 0$:
$$P_{\mathrm{eq}} \approx -\dfrac{\Delta G^\circ}{\Delta V_m} = \dfrac{2{,}900\;\mathrm{J\cdot mol^{-1}}}{1.881 \times 10^{-6}\;\mathrm{m^3\cdot mol^{-1}}} = 1.54 \times 10^9\;\mathrm{Pa} = 1.54\;\mathrm{GPa}$$
(Industrial HPHT synthesis uses $5\text{ to }6\;\mathrm{GPa}$ and $1400^\circ\mathrm{C}$ with a molten $\ce{Fe}/\ce{Ni}$ catalyst to overcome the steep kinetic activation barrier.)`,
        },
        {
          id: 'chem-21-5-ex2',
          number: '21.5.2',
          title: String.raw`Applying Euler's Theorem to Fullerene ($\ce{C60}$ and $\ce{C70}$) Ring Counts`,
          promptTex: String.raw`Using Euler's polyhedron formula $V - E + F = 2$ for a closed trivalent carbon cage built exclusively from $F_5$ pentagonal faces and $F_6$ hexagonal faces, determine the exact numbers of edges $E$, pentagons $F_5$, and hexagons $F_6$ in (a) $\ce{C60}$ and (b) $\ce{C70}$.`,
          stepsNote: String.raw`Each vertex touches $3$ edges ($3V = 2E$), and each edge borders $2$ faces ($2E = 5F_5 + 6F_6$).`,
          solutionTex: String.raw`From $V - E + F = 2$ with $F = F_5 + F_6$, $2E = 3V$, and $2E = 5F_5 + 6F_6$, multiplying Euler's formula by $6$ yields:
$$6V - 6E + 6F_5 + 6F_6 = 12$$
Substituting $6V = 4E$ and $6F_6 = 2E - 5F_5$:
$$4E - 6E + 6F_5 + (2E - 5F_5) = 12 \implies F_5 = 12$$
Then $6F_6 = 3V - 5(12) = 3V - 60 \implies F_6 = \dfrac{V - 20}{2}$.
- **(a) $\ce{C60}$ ($V = 60$):** $E = \dfrac{3(60)}{2} = 90$ bonds, $F_5 = 12$ pentagons, $F_6 = \dfrac{60 - 20}{2} = 20$ hexagons ($F = 32$ faces).
- **(b) $\ce{C70}$ ($V = 70$):** $E = \dfrac{3(70)}{2} = 105$ bonds, $F_5 = 12$ pentagons, $F_6 = \dfrac{70 - 20}{2} = 25$ hexagons ($F = 37$ faces).`,
        },
        {
          id: 'chem-21-5-ex3',
          number: '21.5.3',
          title: String.raw`Hydrolysis Gas Yields of Calcium Carbide ($\ce{CaC2}$) vs. Aluminum Carbide ($\ce{Al4C3}$)`,
          promptTex: String.raw`Equal $10.0\;\mathrm{g}$ samples of pure $\ce{CaC2}$ ($M = 64.10\;\mathrm{g\cdot mol^{-1}}$) and pure $\ce{Al4C3}$ ($M = 143.96\;\mathrm{g\cdot mol^{-1}}$) are treated with excess water at $298.15\;\mathrm{K}$ and $1.00\;\mathrm{bar}$. Write both balanced hydrolysis equations and compute the volume of hydrocarbon gas released by each sample.`,
          stepsNote: String.raw`One mole of $\ce{CaC2}$ yields $1\;\mathrm{mol}\;\ce{C2H2}$, whereas $1\;\mathrm{mol}\;\ce{Al4C3}$ yields $3\;\mathrm{mol}\;\ce{CH4}$.`,
          solutionTex: String.raw`**Calcium Carbide (Acetylide):** $\ce{CaC2(s) + 2 H2O(l) -> Ca(OH)2(aq) + C2H2(g)}$
$$n_{\ce{C2H2}} = \dfrac{10.0}{64.10} = 0.1560\;\mathrm{mol} \implies V_{\ce{C2H2}} = \dfrac{(0.1560)(0.083145)(298.15)}{1.00} = 3.87\;\mathrm{L}$$

**Aluminum Carbide (Methanide):** $\ce{Al4C3(s) + 12 H2O(l) -> 4 Al(OH)3(s) + 3 CH4(g)}$
$$n_{\ce{CH4}} = 3\left(\dfrac{10.0}{143.96}\right) = 0.2084\;\mathrm{mol} \implies V_{\ce{CH4}} = \dfrac{(0.2084)(0.083145)(298.15)}{1.00} = 5.17\;\mathrm{L}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-21-5-pp1',
          number: '21.5.1',
          title: String.raw`Predicting Hydrocarbon Products from Ionic Carbide Hydrolysis`,
          difficulty: 'Foundational',
          promptTex: String.raw`Write the Lewis structure of the carbide anion present in (a) $\ce{Be2C}$, (b) $\ce{CaC2}$, and (c) $\ce{Mg2C3}$, and identify the organic gas released when each solid reacts with excess water.`,
          hintTex: String.raw`Protonate each carbon anion to electrical neutrality without breaking any carbon-carbon bonds.`,
          solutionTex: String.raw`- (a) $\ce{Be2C}$ contains $\ce{C^{4-}}$ $\implies$ releases **methane** ($\ce{CH4}$).
- (b) $\ce{CaC2}$ contains $\ce{[:C#C:]^{2-}}$ $\implies$ releases **acetylene** ($\ce{H-C#C-H}$).
- (c) $\ce{Mg2C3}$ contains linear $\ce{[:C=C=C:]^{4-}}$ (resonance with $\ce{[:-C-C#C:]^{4-}}$) $\implies$ releases **propyne** ($\ce{CH3-C#CH}$).`,
        },
        {
          id: 'chem-21-5-pp2',
          number: '21.5.2',
          title: String.raw`Acetylene Yield from Technical-Grade Calcium Carbide`,
          difficulty: 'Standard',
          promptTex: String.raw`A $12.8\;\mathrm{g}$ sample of technical-grade calcium carbide containing $80.0\%$ pure $\ce{CaC2}$ by mass ($M = 64.10\;\mathrm{g\cdot mol^{-1}}$) reacts completely with excess water. Calculate the volume of acetylene ($\ce{C2H2}$) collected at $298.15\;\mathrm{K}$ and $1.00\;\mathrm{bar}$.`,
          hintTex: String.raw`First compute pure mass $m_{\ce{CaC2}} = 0.800 \times 12.8\;\mathrm{g}$, then apply $V = \dfrac{nRT}{P}$.`,
          solutionTex: String.raw`$$n_{\ce{C2H2}} = n_{\ce{CaC2}} = \dfrac{(0.800)(12.8\;\mathrm{g})}{64.10\;\mathrm{g\cdot mol^{-1}}} = 0.1598\;\mathrm{mol}$$
$$V_{\ce{C2H2}} = \dfrac{(0.1598)(0.083145)(298.15)}{1.00} = 3.96\;\mathrm{L}$$`,
        },
        {
          id: 'chem-21-5-pp3',
          number: '21.5.3',
          title: String.raw`Proving Why $\ce{C20}$ Is the Smallest Possible Fullerene and $\ce{C22}$ Cannot Exist`,
          difficulty: 'Derivation',
          promptTex: String.raw`Using $F_5 = 12$ and $F_6 = \dfrac{V - 20}{2}$ for trivalent cages of pentagons and hexagons, prove that (a) the smallest possible fullerene is $\ce{C20}$ (dodecahedron), (b) every fullerene must have an **even** number of carbon atoms, and (c) explain geometrically why a single hexagon ($F_6 = 1$, corresponding to $\ce{C22}$) cannot be embedded cleanly inside a closed $12$-pentagon cage.`,
          hintTex: String.raw`Check $F_6 \ge 0$ and the parity of $V = 20 + 2 F_6$.`,
          solutionTex: String.raw`- (a) Since $F_6 \ge 0$, $V = 20 + 2 F_6 \ge 20$. At $F_6 = 0$, $V = 20$ with $12$ pentagons gives the regular **dodecahedron ($\ce{C20}$)**.
- (b) Because $3V = 2E$ (or directly $V = 20 + 2 F_6$), $V$ is strictly **even** for every closed trivalent fullerene.
- (c) Attempting to cap one hexagon ($F_6 = 1$) with $12$ pentagons creates incompatible edge counts around the opposing cap, making $\ce{C22}$ mathematically impossible as a fullerene (all even $V \ge 24$ exist).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Euler Fullerene Topology',
          formulaTex: String.raw`V - E + F = 2 \implies F_5 = 12, \qquad F_6 = \dfrac{V - 20}{2}, \qquad E = \dfrac{3V}{2}`,
          conditionNote: String.raw`Holds for every closed $sp^2$ trivalent carbon cage built of pentagons and hexagons.`,
        },
        {
          name: 'High-Pressure Allotrope Stability',
          formulaTex: String.raw`\Delta G(P) = \Delta G^\circ + \Delta V_m(P - P^\circ), \qquad P_{\mathrm{eq}} \approx -\dfrac{\Delta G^\circ}{\Delta V_m}`,
          conditionNote: String.raw`Diamond ($\rho = 3.515\;\mathrm{g\cdot cm^{-3}}$) becomes thermodynamically favored over graphite above $1.54\;\mathrm{GPa}$ at $298\;\mathrm{K}$.`,
        },
        {
          name: 'Water-Gas Shift Equilibrium',
          formulaTex: String.raw`\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)} \qquad (\Delta_{\mathrm{r}} H^\circ = -41.2\;\mathrm{kJ\cdot mol^{-1}})`,
          conditionNote: String.raw`Adjusts $\ce{H2}:\ce{CO}$ syngas ratios for Haber ammonia and Fischer-Tropsch synthesis.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming diamond is thermodynamically more stable than graphite at ambient conditions; graphite is lower in Gibbs energy by $2.90\;\mathrm{kJ\cdot mol^{-1}}$ at $1\;\mathrm{bar}$ and $298\;\mathrm{K}$.`,
        String.raw`Assuming $\ce{CO}$ coordinates to metals through its more electronegative oxygen atom; $\ce{CO}$ binds almost universally through **carbon**, where the $\sigma$-donor HOMO is concentrated.`,
        String.raw`Confusing methanides ($\ce{Al4C3} \to \ce{CH4}$) with acetylides ($\ce{CaC2} \to \ce{C2H2}$).`,
      ],
    },
    {
      id: 'chem-21-6',
      chapterNumber: 21,
      sectionCode: '21.6',
      title: String.raw`Group 14 Part II ($\ce{Si, Ge, Sn, Pb}$): Silicates, Zeolites, Silicones, Semiconductor Silicon, and the Inert-Pair Effect`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-12-5', 'chem-19-1', 'chem-21-5'],
      learningObjectives: [
        String.raw`Prove via bond enthalpies why $\ce{CO2}$ is a discrete molecular gas while $\ce{SiO2}$ forms a $3\mathrm{D}$ covalent quartz network, explain rapid $\ce{SiCl4}$ hydrolysis vs. inert $\ce{CCl4}$, and trace ultrapure **Siemens/Czochralski silicon** refining.`,
        String.raw`Classify all major **silicate** architectures (orthosilicates, pyrosilicates, pyroxene chains, amphibole double chains, mica sheets, $3\mathrm{D}$ quartz, and aluminosilicate **zeolites**) via corner-shared oxygen counting ($\dfrac{\mathrm{O}}{\mathrm{Si}} = N_{\mathrm{term}} + \dfrac{1}{2}N_{\mathrm{bridge}}$), and describe **silicone** polymers.`,
        String.raw`Explain the **$6s^2$ inert-pair effect** governing tin versus lead redox chemistry ($\ce{Sn^{2+}}$ mild reductant vs. $\ce{PbO2}$ strong oxidant), tin allotropy, and mixed-valence $\ce{Pb3O4}$.`,
      ],
      overviewTex: String.raw`Moving just one row down Group 14 from carbon to silicon transforms the chemistry of Earth's crust: weak $3p_\pi$-$2p_\pi$ overlap replaces molecular $\ce{CO2}$ with vast $3\mathrm{D}$ **silicate**, **aluminosilicate zeolite**, and **silicone** frameworks built from corner-sharing $\ce{SiO4}$ tetrahedra. Descending further through **germanium**, **tin**, and **lead**, metallic character rises steadily while relativistic $6s^2$ contraction reverses redox stability, making $\ce{Pb^{IV}O2}$ a powerful oxidant that powers every lead-acid automotive battery.`,
      lectureBlocks: [
        {
          id: 'chem-21-6-b1',
          heading: String.raw`1. Why $\ce{CO2}$ Is a Gas While $\ce{SiO2}$ Polymerizes, Hypervalent Silicon, and Ultrapure Silicon`,
          bodyTex: String.raw`Carbon forms strong $2p_\pi$-$2p_\pi$ double bonds ($E(\ce{C=O}) = 799\;\mathrm{kJ\cdot mol^{-1}}$ in $\ce{CO2}$, more than **twice** $E(\ce{C-O}) = 358\;\mathrm{kJ\cdot mol^{-1}}$), so discrete $\ce{O=C=O}$ beats a hypothetical single-bonded $(\ce{CO2})_n$ network by $166\;\mathrm{kJ\cdot mol^{-1}}$. Silicon's larger, more diffuse $3p$ orbitals form poor $\pi$ overlap with oxygen $2p$ ($E(\ce{Si=O}) \approx 640\;\mathrm{kJ\cdot mol^{-1}}$), whereas its polar $\ce{Si-O}$ $\sigma$ bond is exceptionally strong ($E(\ce{Si-O}) = 452\;\mathrm{kJ\cdot mol^{-1}}$). Four single $\ce{Si-O}$ bonds ($1808\;\mathrm{kJ\cdot mol^{-1}}$) crush two $\ce{Si=O}$ double bonds ($1280\;\mathrm{kJ\cdot mol^{-1}}$) by **$528\;\mathrm{kJ\cdot mol^{-1}}$**, locking $\ce{SiO2}$ permanently into a refractory $3\mathrm{D}$ tetrahedral **quartz** network ($\mathrm{mp} = 1713^\circ\mathrm{C}$).

Similarly, $\ce{CCl4}$ is kinetically inert to water because four bulky $\ce{Cl}$ atoms sterically block carbon and carbon cannot expand beyond $4$-coordination. Larger silicon readily forms $5$- and $6$-coordinate hypervalent intermediates (e.g., $\ce{SiF6^{2-}}$ when $\ce{HF}$ etches glass: $\ce{SiO2 + 6 HF -> H2SiF6 + 2 H2O}$), causing $\ce{SiCl4}$ to fume and hydrolyze explosively on contact with moisture:
$$\ce{SiCl4(l) + 2 H2O(l) -> SiO2(s) + 4 HCl(g)}$$

**Electronic-Grade Silicon Refining ($99.9999999\%$ / "9N" purity):**
- **Carbothermic reduction:** $\ce{SiO2(s) + 2 C(s) ->[1900^\circ\mathrm{C}] Si(l) + 2 CO(g)}$ produces $98\%$ metallurgical-grade $\ce{Si}$.
- **Siemens process:** Conversion to volatile trichlorosilane ($\ce{Si + 3 HCl ->[300^\circ\mathrm{C}] SiHCl3 + H2}$, $\mathrm{bp} = 31.8^\circ\mathrm{C}$), fractional distillation, and $\ce{H2}$ reduction on heated silicon rods ($\ce{SiHCl3 + H2 ->[1100^\circ\mathrm{C}] Si(s) + 3 HCl}$).
- **Czochralski crystal pulling / zone refining:** Produces dislocation-free single-crystal boules sliced into microelectronics wafers (band gap $E_g = 1.12\;\mathrm{eV}$ for $\ce{Si}$, $0.67\;\mathrm{eV}$ for $\ce{Ge}$).`,
        },
        {
          id: 'chem-21-6-b2',
          heading: String.raw`2. Systematic Silicate Taxonomy, Aluminosilicate Zeolites, and Silicones`,
          bodyTex: String.raw`Over $90\%$ of Earth's crust consists of **silicates** constructed from tetrahedral $\ce{SiO4}$ building blocks linked exclusively by **sharing corners** (sharing edges or faces brings highly charged $\ce{Si^{4+}}$ centers too close). Letting $N_{\mathrm{bridge}}$ denote the average number of oxygen corners shared between two tetrahedra and $N_{\mathrm{term}} = 4 - N_{\mathrm{bridge}}$ the unshared terminal oxygens per $\ce{Si}$, each bridging oxygen counts $\dfrac{1}{2}$ per $\ce{Si}$ while each terminal oxygen carries $-1$ charge, fixing the oxygen-to-silicon ratio $\dfrac{\mathrm{O}}{\mathrm{Si}}$ and the average anionic charge per silicon atom $z_{\ce{Si}}$:
$$\dfrac{\mathrm{O}}{\mathrm{Si}} = N_{\mathrm{term}} + \dfrac{1}{2}N_{\mathrm{bridge}} = 4 - \dfrac{1}{2}N_{\mathrm{bridge}}, \qquad z_{\ce{Si}} = -N_{\mathrm{term}} = -(4 - N_{\mathrm{bridge}})$$

$$\begin{array}{lllll}
\hline
\textbf{Silicate Class} & N_{\mathrm{bridge}} & \textbf{Repeating Anion} & \textbf{Dimensionality} & \textbf{Minerals} \\
\hline
\text{Orthosilicates (Neso-)} & 0 & \ce{SiO4^{4-}} & 0\mathrm{D}\text{ discrete} & \text{Olivine }(\ce{Mg2SiO4}),\;\text{zircon} \\
\text{Pyrosilicates (Soro-)} & 1 & \ce{Si2O7^{6-}} & 0\mathrm{D}\text{ dimer} & \text{Thortveitite }(\ce{Sc2Si2O7}) \\
\text{Pyroxenes / Rings} & 2 & (\ce{SiO3^{2-}})_n,\;\ce{Si6O18^{12-}} & 1\mathrm{D}\text{ single chain / ring} & \text{Spodumene, beryl (emerald)} \\
\text{Amphiboles} & 2.5 & (\ce{Si4O11^{6-}})_n & 1\mathrm{D}\text{ double chain} & \text{Tremolite, asbestos} \\
\text{Phyllosilicates} & 3 & (\ce{Si2O5^{2-}})_n & 2\mathrm{D}\text{ sheet} & \text{Talc, mica, kaolinite clay} \\
\text{Tectosilicates} & 4 & (\ce{SiO2})_n & 3\mathrm{D}\text{ network} & \text{Quartz, feldspars, zeolites} \\
\hline
\end{array}$$

**Aluminosilicates and Zeolites:** Substituting $\ce{Al^{3+}}$ for a fraction of $\ce{Si^{4+}}$ centers in a $3\mathrm{D}$ $(\ce{SiO2})_n$ network introduces $-1$ framework charge per $\ce{Al}$, balanced by mobile extra-framework cations ($\ce{Na+, K+, Ca^{2+}}, \ce{H+}$). Dense frameworks form **feldspars** (e.g., albite $\ce{NaAlSi3O8}$), whereas open-cage microporous frameworks with uniform $0.3\text{ to }1.0\;\mathrm{nm}$ channels form **zeolites** (e.g., $\ce{Na12[Al12Si12O48]\cdot 27 H2O}$), serving globally as ion-exchange water softeners, molecular sieves, and shape-selective solid-acid cracking catalysts (ZSM-5).

**Silicones (Polysiloxanes):** Hydrolyzing organochlorosilanes produced by the **Müller-Rochow direct process** ($\ce{2 CH3Cl + Si ->[Cu,\,300^\circ\mathrm{C}] (CH3)2SiCl2}$) builds flexible, thermally stable, hydrophobic $\ce{Si-O-Si}$ polymer chains ($\ce{-(R2SiO)_n-}$), with $\ce{R3SiCl}$ acting as chain end-cappers and $\ce{RSiCl3}$ introducing cross-linked silicone rubbers and resins.`,
        },
        {
          id: 'chem-21-6-b3',
          heading: String.raw`3. Tin, Lead, Allotropy, and the Group 14 Inert-Pair Effect`,
          bodyTex: String.raw`Descending to **tin ($\ce{Sn}$)** and **lead ($\ce{Pb}$)** marks the transition to true post-transition metals, accompanied by two classic inorganic signatures:
- **Tin Allotropy ("Tin Pest"):** Above $13.2^\circ\mathrm{C}$, tin adopts malleable, metallic **white $\beta$-$\ce{Sn}$** ($\rho = 7.31\;\mathrm{g\cdot cm^{-3}}$); prolonged cold converts it slowly into brittle, semiconducting **gray $\alpha$-$\ce{Sn}$** ($\rho = 5.77\;\mathrm{g\cdot cm^{-3}}$, diamond lattice), causing a $27\%$ volume expansion that crumbles pure tin objects into powder.
- **The $6s^2$ Inert-Pair Effect ($\ce{Sn^{2+}}$ vs. $\ce{Pb^{IV}O2}$):** In tin ($[\mathrm{Kr}]4d^{10}5s^2 5p^2$), the $+4$ oxidation state remains slightly favored over $+2$ ($E^\circ(\ce{Sn^{4+}/Sn^{2+}}) = +0.151\;\mathrm{V}$), making aqueous $\ce{Sn^{2+}}$ a useful **mild reducing agent** (e.g., reducing $\ce{Fe^{3+}}$ to $\ce{Fe^{2+}}$). In lead ($[\mathrm{Xe}]4f^{14}5d^{10}6s^2 6p^2$), poor $4f/5d$ shielding plus relativistic $6s$ orbital contraction binds the $6s^2$ pair so tightly that **$\ce{Pb^{2+}}$ dominates** and $\ce{Pb^{IV}}$ becomes a **powerful oxidizing agent**:
$$E^\circ(\ce{PbO2/Pb^{2+}}) = +1.455\;\mathrm{V}\;(\text{acid}), \qquad E^\circ(\ce{PbO2/PbSO4}) = +1.690\;\mathrm{V}\;(\ce{H2SO4})$$
This high $\ce{Pb^{IV} -> Pb^{II}}$ driving force powers the cathode of the **lead-acid storage battery** (Chapter 19.5) and explains why $\ce{PbCl4}$ decomposes readily to $\ce{PbCl2 + Cl2}$ while $\ce{PbI4}$ does not exist.
- **Mixed-Valence Red Lead ($\ce{Pb3O4}$):** Structurally $\ce{2 Pb^{II}O\cdot Pb^{IV}O2}$ (containing two $\ce{Pb^{2+}}$ and one $\ce{Pb^{4+}}$ per formula unit), treating $\ce{Pb3O4}$ with nitric acid selectively dissolves basic $\ce{PbO}$ while leaving insoluble brown $\ce{PbO2}$ behind:
$$\ce{Pb3O4(s) + 4 HNO3(aq) -> 2 Pb(NO3)2(aq) + PbO2(s) + 2 H2O(l)}$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-21-6-ex1',
          number: '21.6.1',
          title: String.raw`Bond-Enthalpy Proof of Molecular $\ce{CO2}$ vs. Network $\ce{SiO2}$`,
          promptTex: String.raw`Using mean bond enthalpies $E(\ce{C=O}) = 799$, $E(\ce{C-O}) = 358$, $E(\ce{Si=O}) = 640$, and $E(\ce{Si-O}) = 452\;\mathrm{kJ\cdot mol^{-1}}$, estimate the enthalpy change $\Delta_{\mathrm{poly}} H$ per mole for hypothetical polymerization of discrete double-bonded $\ce{O=E=O}$ monomers into a $3\mathrm{D}$ tetrahedral network $(\ce{EO2})_n$ (four single $\ce{E-O}$ bonds per $\ce{E}$ atom) for both $\ce{E} = \ce{C}$ and $\ce{E} = \ce{Si}$.`,
          stepsNote: String.raw`Compute $\Delta_{\mathrm{poly}} H \approx 2 E(\ce{E=O}) - 4 E(\ce{E-O})$ (bonds broken minus bonds formed per mole of $\ce{EO2}$).`,
          solutionTex: String.raw`Per mole of $\ce{EO2}$, polymerization breaks $2\;\mathrm{mol}$ of $\ce{E=O}$ double bonds and forms $4\;\mathrm{mol}$ of $\ce{E-O}$ single bonds (each bridging oxygen joins two $\ce{E}$ atoms, so $4$ single bonds per $\ce{E}$ requires only $2\;\ce{O}$ per $\ce{E}$):
- **Carbon ($\ce{CO2}$):**
$$\Delta_{\mathrm{poly}} H(\ce{CO2}) = 2(799) - 4(358) = 1598 - 1432 = +166\;\mathrm{kJ\cdot mol^{-1}}\;\;(\text{endothermic; monomers win})$$
- **Silicon ($\ce{SiO2}$):**
$$\Delta_{\mathrm{poly}} H(\ce{SiO2}) = 2(640) - 4(452) = 1280 - 1808 = -528\;\mathrm{kJ\cdot mol^{-1}}\;\;(\text{massively exothermic; network wins})$$
Thus strong $2p_\pi$-$2p_\pi$ bonding keeps $\ce{CO2}$ gaseous, whereas weak $3p_\pi$-$2p_\pi$ overlap plus ultra-strong $\ce{Si-O}$ $\sigma$ bonds forces $\ce{SiO2}$ to polymerize into solid quartz.`,
        },
        {
          id: 'chem-21-6-ex2',
          number: '21.6.2',
          title: String.raw`Deriving Repeating Formulas of Phyllosilicate Sheets and Amphibole Double Chains`,
          promptTex: String.raw`Using corner-sharing oxygen counting, derive the exact empirical repeating anion formula $(\ce{Si_xO_y})^{z-}$ for (a) a $2\mathrm{D}$ **phyllosilicate sheet** where every $\ce{SiO4}$ tetrahedron shares $3$ of its $4$ oxygen vertices ($N_{\mathrm{bridge}} = 3$), and (b) a $1\mathrm{D}$ **amphibole double chain** where half the tetrahedra share $2$ oxygens and half share $3$ oxygens ($N_{\mathrm{bridge}} = 2.5$).`,
          stepsNote: String.raw`Evaluate $\dfrac{\mathrm{O}}{\mathrm{Si}} = N_{\mathrm{term}} + \dfrac{1}{2}N_{\mathrm{bridge}}$, multiply to clear fractions, and compute net charge using $\ce{Si(+4)}$ and $\ce{O(-2)}$.`,
          solutionTex: String.raw`**(a) Phyllosilicate Sheet ($N_{\mathrm{bridge}} = 3$, $N_{\mathrm{term}} = 1$):**
$$\dfrac{\mathrm{O}}{\mathrm{Si}} = 1 + 3\left(\dfrac{1}{2}\right) = \dfrac{5}{2} \implies \ce{Si2O5}$$
Net charge $= 2(+4) + 5(-2) = -2$, giving repeating sheet anion **$(\ce{Si2O5^{2-}})_n$**.

**(b) Amphibole Double Chain ($N_{\mathrm{bridge}} = 2.5$, $N_{\mathrm{term}} = 1.5$):**
$$\dfrac{\mathrm{O}}{\mathrm{Si}} = \dfrac{3}{2} + \dfrac{5}{2}\left(\dfrac{1}{2}\right) = \dfrac{11}{4} \implies \ce{Si4O11}$$
Net charge $= 4(+4) + 11(-2) = -6$, giving repeating double-chain anion **$(\ce{Si4O11^{6-}})_n$**.`,
        },
        {
          id: 'chem-21-6-ex3',
          number: '21.6.3',
          title: String.raw`Inert-Pair Redox Contrast ($\ce{Sn^{2+}}$ vs. $\ce{PbO2}$) and $\ce{Pb3O4}$ Acid Treatment`,
          promptTex: String.raw`(a) Using $E^\circ(\ce{Sn^{4+}/Sn^{2+}}) = +0.151\;\mathrm{V}$, $E^\circ(\ce{Fe^{3+}/Fe^{2+}}) = +0.771\;\mathrm{V}$, $E^\circ(\ce{Cl2/Cl-}) = +1.358\;\mathrm{V}$, and $E^\circ(\ce{PbO2/Pb^{2+}}) = +1.455\;\mathrm{V}$, predict whether $\ce{Sn^{2+}}$ reduces $\ce{Fe^{3+}}$ and whether $\ce{PbO2}$ oxidizes $\ce{Cl-}$ to $\ce{Cl2}$ in acid. (b) Explain why treating $\ce{Pb3O4}$ with $\ce{HNO3}$ produces $\ce{PbO2}$ rather than $\ce{Pb(NO3)4}$.`,
          stepsNote: String.raw`Calculate $E^\circ_{\mathrm{cell}} = E^\circ_{\mathrm{cathode}} - E^\circ_{\mathrm{anode}}$ for each redox pair.`,
          solutionTex: String.raw`**(a) Redox Spontaneity:**
- $\ce{Sn^{2+} + 2 Fe^{3+} -> Sn^{4+} + 2 Fe^{2+}}$: $E^\circ_{\mathrm{cell}} = +0.771 - (+0.151) = +0.620\;\mathrm{V} > 0$ (**spontaneous**; $\ce{Sn^{2+}}$ readily reduces $\ce{Fe^{3+}}$).
- $\ce{PbO2 + 4 H+ + 2 Cl- -> Pb^{2+} + Cl2 + 2 H2O}$: $E^\circ_{\mathrm{cell}} = +1.455 - (+1.358) = +0.097\;\mathrm{V} > 0$ (**spontaneous**; $\ce{PbO2}$ oxidizes $\ce{HCl}$ to $\ce{Cl2}$ gas).

**(b) Mixed-Valence $\ce{Pb3O4}$:** Because $\ce{Pb3O4}$ is chemically $\ce{2 PbO\cdot PbO2}$ (not a uniform $+\dfrac{8}{3}$ oxide), $\ce{HNO3}$ protonates and dissolves the two basic $\ce{PbO}$ units as $\ce{Pb(NO3)2(aq)}$, leaving the acid-insoluble $\ce{Pb^{IV}O2}$ component intact.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-21-6-pp1',
          number: '21.6.1',
          title: String.raw`Aluminosilicate Feldspar and Zeolite Charge Balancing`,
          difficulty: 'Foundational',
          promptTex: String.raw`Starting from a neutral $3\mathrm{D}$ $\ce{Si4O8}$ quartz cell, determine the framework charge and required balancing cation stoichiometry when (a) $1$ of the $4$ $\ce{Si^{4+}}$ ions is replaced by $\ce{Al^{3+}}$ (balanced by $\ce{Na+}$), and (b) $2$ of the $4$ $\ce{Si^{4+}}$ ions are replaced by $\ce{Al^{3+}}$ (balanced by $\ce{Ca^{2+}}$).`,
          hintTex: String.raw`Each $\ce{Al^{3+}}$ substituting for $\ce{Si^{4+}}$ adds $-1$ charge to the framework.`,
          solutionTex: String.raw`- (a) Replacing $1\;\ce{Si^{4+}}$ gives $(\ce{AlSi3O8})^-$, balanced by $1\;\ce{Na+} \implies$ **$\ce{NaAlSi3O8}$** (albite feldspar).
- (b) Replacing $2\;\ce{Si^{4+}}$ gives $(\ce{Al2Si2O8})^{2-}$, balanced by $1\;\ce{Ca^{2+}} \implies$ **$\ce{CaAl2Si2O8}$** (anorthite feldspar).`,
        },
        {
          id: 'chem-21-6-pp2',
          number: '21.6.2',
          title: String.raw`Identifying Silicate Architecture of Beryl and Talc`,
          difficulty: 'Standard',
          promptTex: String.raw`Determine the silicate anion charge, $\dfrac{\mathrm{O}}{\mathrm{Si}}$ ratio, $N_{\mathrm{bridge}}$, and structural class for (a) beryl, $\ce{Be3Al2Si6O18}$, and (b) talc, $\ce{Mg3Si4O10(OH)2}$.`,
          hintTex: String.raw`In (b), exclude the two non-silicate $\ce{OH-}$ ions before computing the silicate anion $\ce{Si4O10}^{z-}$.`,
          solutionTex: String.raw`- **(a) Beryl ($\ce{Be3Al2Si6O18}$):** Cations supply $3(+2) + 2(+3) = +12$, so the silicate unit is **$\ce{Si6O18^{12-}}$** ($\dfrac{\mathrm{O}}{\mathrm{Si}} = 3.0$, $N_{\mathrm{bridge}} = 2$, $6$-membered **cyclosilicate ring**).
- **(b) Talc ($\ce{Mg3Si4O10(OH)2}$):** Three $\ce{Mg^{2+}}$ ($+6$) minus two $\ce{OH-}$ ($-2$) leave $+4$, so the silicate unit is **$\ce{Si4O10^{4-}} = 2(\ce{Si2O5^{2-}})$** ($\dfrac{\mathrm{O}}{\mathrm{Si}} = 2.5$, $N_{\mathrm{bridge}} = 3$, **$2\mathrm{D}$ phyllosilicate sheet**, explaining talc's extreme softness).`,
        },
        {
          id: 'chem-21-6-pp3',
          number: '21.6.3',
          title: String.raw`Deriving the General Corner-Sharing Silicate Charge Formula`,
          difficulty: 'Derivation',
          promptTex: String.raw`Prove that for any silicate framework composed exclusively of corner-sharing $\ce{SiO4}$ tetrahedra with an average of $N_{\mathrm{bridge}}$ shared oxygen vertices per silicon atom ($0 \le N_{\mathrm{bridge}} \le 4$), the average net negative charge per silicon atom is $z_{\ce{Si}} = -(4 - N_{\mathrm{bridge}}) = -N_{\mathrm{term}}$.`,
          hintTex: String.raw`Substitute $\dfrac{\mathrm{O}}{\mathrm{Si}} = N_{\mathrm{term}} + \dfrac{1}{2}N_{\mathrm{bridge}}$ into $z_{\ce{Si}} = (+4) + (-2)\left(\dfrac{\mathrm{O}}{\mathrm{Si}}\right)$ using $N_{\mathrm{term}} + N_{\mathrm{bridge}} = 4$.`,
          solutionTex: String.raw`Since each $\ce{Si}$ has formal oxidation state $+4$ and each $\ce{O}$ has $-2$, the average net charge per silicon atom is:
$$z_{\ce{Si}} = +4 - 2\left(\dfrac{\mathrm{O}}{\mathrm{Si}}\right) = +4 - 2\left(N_{\mathrm{term}} + \dfrac{1}{2}N_{\mathrm{bridge}}\right) = 4 - 2 N_{\mathrm{term}} - N_{\mathrm{bridge}}$$
Using $N_{\mathrm{bridge}} = 4 - N_{\mathrm{term}}$:
$$z_{\ce{Si}} = 4 - 2 N_{\mathrm{term}} - (4 - N_{\mathrm{term}}) = -N_{\mathrm{term}} = -(4 - N_{\mathrm{bridge}})$$
Physically, every bridging oxygen ($\ce{Si-O-Si}$) is electrically neutral ($2$ covalent bonds), while every terminal oxygen ($\ce{Si-O-}$) carries exactly $-1$ formal charge.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Silicate Corner-Sharing Stoichiometry',
          formulaTex: String.raw`\dfrac{\mathrm{O}}{\mathrm{Si}} = 4 - \dfrac{1}{2}N_{\mathrm{bridge}}, \qquad z_{\ce{Si}} = -(4 - N_{\mathrm{bridge}}) = -N_{\mathrm{term}}`,
          conditionNote: String.raw`Generates $\ce{SiO4^{4-}}$ ($0$), $\ce{Si2O7^{6-}}$ ($1$), $\ce{SiO3^{2-}}$ ($2$), $\ce{Si4O11^{6-}}$ ($2.5$), $\ce{Si2O5^{2-}}$ ($3$), $\ce{SiO2}$ ($4$).`,
        },
        {
          name: 'Siemens Ultrapure Silicon Refining',
          formulaTex: String.raw`\ce{Si + 3 HCl -> SiHCl3 + H2}, \qquad \ce{SiHCl3 + H2 ->[1100^\circ\mathrm{C}] Si(s) + 3 HCl}`,
          conditionNote: String.raw`Fractional distillation of $\ce{SiHCl3}$ ($\mathrm{bp} = 31.8^\circ\mathrm{C}$) achieves $99.9999999\%$ purity.`,
        },
        {
          name: 'Group 14 Inert-Pair Redox Contrast',
          formulaTex: String.raw`E^\circ(\ce{Sn^{4+}/Sn^{2+}}) = +0.151\;\mathrm{V} \quad \text{vs.} \quad E^\circ(\ce{PbO2/Pb^{2+}}) = +1.455\;\mathrm{V}`,
          conditionNote: String.raw`$\ce{Sn^{2+}}$ is a mild reducing agent ($\ce{Sn^{4+}}$ favored), whereas $\ce{Pb^{IV}O2}$ is a powerful oxidant ($\ce{Pb^{2+}}$ favored).`,
        },
      ],
      commonMistakes: [
        String.raw`Drawing $\ce{SiO2}$ as discrete linear $\ce{O=Si=O}$ molecules like $\ce{CO2}$; $\ce{SiO2}$ is a $3\mathrm{D}$ corner-sharing network of $\ce{SiO4}$ tetrahedra.`,
        String.raw`Forgetting to subtract non-silicate $\ce{OH-}$ or $\ce{F-}$ ions when determining the silicate class of minerals like talc ($\ce{Mg3Si4O10(OH)2}$) or muscovite mica.`,
        String.raw`Assuming $\ce{Pb^{4+}}$ is stable like $\ce{C^{4+}}$ and $\ce{Si^{4+}}$; relativistic $6s^2$ stabilization makes $\ce{Pb^{2+}}$ dominant and $\ce{PbO2}$ a strong oxidant.`,
      ],
    },
  ],
};

export default chapter;
