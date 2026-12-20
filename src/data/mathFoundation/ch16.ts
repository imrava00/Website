import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
    number: 16,
    title: 'Probability, Statistical Mechanics, and Error Analysis',
    subtitle: 'Combinatorics, Bayes inference, discrete and continuous distributions, limit theorems, Boltzmann entropy, error propagation, and least-squares fitting.',
    sections: [
      {
        id: '16-1',
        chapterNumber: 16,
        sectionCode: '16.1',
        title: "Combinatorics, Probability Axioms, Conditional Probability, and Bayes' Theorem",
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['1-1', '12-1'],
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Boltzmann Microstates & Mixing Entropy',
            context: 'Connecting multinomial lattice and conformational counts directly to configurational entropy S = k_B ln(Omega).',
          },
          {
            pageId: 'speciation-equilibria',
            label: 'Bayesian Diagnostic & Spectral Inference',
            context: 'Updating chemical species or impurity hypotheses from spectroscopic assay likelihoods via Bayes rule.',
          },
        ],
        learningObjectives: [
          String.raw`Count distinguishable and indistinguishable particle arrangements using permutations, combinations, and multinomial microstate weights $\Omega(\{n_i\})$.`,
          String.raw`Apply Kolmogorov's axioms, inclusion–exclusion, and complement rules to compute compound event probabilities cleanly.`,
          String.raw`Compute conditional probabilities, test statistical independence, and decompose events via the Law of Total Probability.`,
          String.raw`Update prior beliefs against noisy measurements using Bayes' Theorem and interpret base-rate effects accurately.`,
        ],
        overviewTex: String.raw`Probability theory translates microstate counting and incomplete experimental information into quantitative predictions. In statistical thermodynamics, macroscopic equilibrium states maximize the **multinomial multiplicity** $\Omega = \dfrac{N!}{\prod_i n_i!}$ of indistinguishable molecular arrangements, grounding Boltzmann's entropy $S = k_B \ln\Omega$.

When measurements or diagnostic assays are noisy, **conditional probability** and **Bayes' Theorem** invert cause-and-effect likelihoods $P(E \mid H)$ into posterior probabilities $P(H \mid E)$ conditioned on observed data, protecting against base-rate fallacies in analytical chemistry and spectroscopy.`,
        lectureBlocks: [
          {
            id: '16-1-counting-multinomial',
            heading: 'Permutations, Combinations, and Multinomial Microstate Weights',
            bodyTex: String.raw`When choosing $k$ objects from $n$ distinct items without replacement:
1. **Ordered Arrangements (Permutations)**: $P(n, k) = \dfrac{n!}{(n - k)!}$.
2. **Unordered Subsets (Combinations)**: $\binom{n}{k} = \dfrac{n!}{k!\,(n - k)!}$, symmetric under $k \leftrightarrow n - k$ and appearing in the binomial theorem $(a + b)^n = \sum_{k=0}^n \binom{n}{k}a^k b^{n-k}$.
3. **Multinomial Partitions (Statistical Weights)**: Partitioning $N$ labeled objects or lattice sites into $m$ energy or state groups of sizes $n_1, n_2, \dots, n_m$ ($\sum_{i=1}^m n_i = N$) yields the thermodynamic weight
$$\Omega(\{n_i\}) = \dfrac{N!}{n_1!\,n_2!\cdots n_m!}.$$
Taking the logarithm and applying Stirling's approximation (§ 12.4) transforms $\ln\Omega$ directly into the mixing and Boltzmann entropy $S = -N k_B \sum_i p_i \ln p_i$ ($p_i = n_i/N$).`,
          },
          {
            id: '16-1-axioms-conditional',
            heading: 'Kolmogorov Axioms, Inclusion–Exclusion, and Conditional Probability',
            bodyTex: String.raw`A probability space $(\mathcal{S}, \mathcal{F}, P)$ assigns real numbers to events satisfying three axioms: (i) $P(A) \ge 0$, (ii) $P(\mathcal{S}) = 1$, and (iii) for mutually disjoint events $A_1, A_2, \dots$, $P\!\left(\bigcup_i A_i\right) = \sum_i P(A_i)$. From these follow $P(A^c) = 1 - P(A)$ and the two-event / three-event **inclusion–exclusion** formulas:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$

Restricting the sample space to an observed event $B$ with $P(B) > 0$ defines the **conditional probability**:
$$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)} \implies P(A \cap B) = P(A \mid B)\,P(B).$$
Events $A$ and $B$ are **statistically independent** iff $P(A \cap B) = P(A)P(B)$ (equivalently $P(A \mid B) = P(A)$). Caution: *mutually exclusive* events ($P(A \cap B) = 0$) with nonzero probabilities are strongly **dependent**, never independent!`,
          },
          {
            id: '16-1-bayes',
            heading: "Law of Total Probability and Bayes' Theorem",
            bodyTex: String.raw`Let $\{H_1, H_2, \dots, H_m\}$ be mutually exclusive, exhaustive hypotheses partitioning $\mathcal{S}$ ($\bigsqcup_i H_i = \mathcal{S}$). For any observed evidence $E$, summing across disjoint slices $E \cap H_i$ gives the **Law of Total Probability**, and dividing $P(H_i \cap E)$ by $P(E)$ yields **Bayes' Theorem**:

\begin{theorem}[Bayes' Theorem]
$$P(H_i \mid E) = \dfrac{P(E \mid H_i)\,P(H_i)}{P(E)}, \qquad P(E) = \sum_{j=1}^{m} P(E \mid H_j)\,P(H_j).$$
Here $P(H_i)$ is the **prior probability**, $P(E \mid H_i)$ is the **likelihood** of observing $E$ under hypothesis $H_i$, and $P(H_i \mid E)$ is the updated **posterior probability**.
\end{theorem}`,
          },
        ],
        visualId: 'prob-combinatorics-bayes',
        workedExamples: [
          {
            id: 'ex-16-1-1',
            number: 'Example 16.1.1',
            title: String.raw`Multinomial Microstate Weight of a $10$-Segment Polymer Chain`,
            promptTex: String.raw`A conformational model treats a $10$-bond alkane segment with $5$ *trans*, $3$ *gauche*$(+)$, and $2$ *gauche*$(-)$ bonds along distinguishable backbone positions. Compute the conformational multiplicity $\Omega$ and configurational molar entropy contribution $R\ln\Omega / N_A$ per chain (in units of $k_B$).`,
            solutionTex: String.raw`\textbf{Step 1: Compute the multinomial coefficient.}
With $N = 10$ and occupation numbers $(n_1, n_2, n_3) = (5, 3, 2)$:
$$\Omega = \dfrac{10!}{5!\,3!\,2!} = \dfrac{3{,}628{,}800}{120 \times 6 \times 2} = \dfrac{3{,}628{,}800}{1{,}440} = 2{,}520.$$

\textbf{Step 2: Evaluate the Boltzmann entropy $S / k_B = \ln\Omega$.}
$$S/k_B = \ln(2{,}520) \approx 7.832.$$
(Stirling's continuous estimate $-N\sum p_i\ln p_i = -10(0.5\ln 0.5 + 0.3\ln 0.3 + 0.2\ln 0.2) \approx 10.296$ differs at $N = 10$ primarily because of the $\ln\sqrt{2\pi N}$ prefactors in finite-size $N!$ terms, converging closely as $N \to 10^{23}$!)`,
          },
          {
            id: 'ex-16-1-2',
            number: 'Example 16.1.2',
            title: String.raw`Bayes' Theorem in Trace Impurity Screening`,
            promptTex: String.raw`A pharmaceutical batch has a true trace-impurity rate (prior) of $P(D) = 0.02$ ($2\%$). A rapid HPLC assay detects an impurity with sensitivity $P(+ \mid D) = 0.95$ and false-positive rate $P(+ \mid D^c) = 0.04$. If a sample tests positive ($+$), what is the probability it genuinely contains the impurity?`,
            solutionTex: String.raw`\textbf{Step 1: Compute the total probability of a positive test $P(+)$.}
Using $P(D^c) = 1 - 0.02 = 0.98$:
$$P(+) = P(+ \mid D)P(D) + P(+ \mid D^c)P(D^c) = (0.95)(0.02) + (0.04)(0.98) = 0.0190 + 0.0392 = 0.0582.$$

\textbf{Step 2: Apply Bayes' Theorem.}
$$P(D \mid +) = \dfrac{P(+ \mid D)P(D)}{P(+)} = \dfrac{0.0190}{0.0582} = \dfrac{95}{291} \approx 0.3265 \quad (32.65\%).$$
Even with a $95\%$ sensitive test, two-thirds of positive hits are false alarms because the rare base rate ($2\%$) supplies far more clean samples ($0.98$) than contaminated ones!`,
          },
          {
            id: 'ex-16-1-3',
            number: 'Example 16.1.3',
            title: String.raw`Three-Event Inclusion–Exclusion in Multi-Sensor Fault Detection`,
            promptTex: String.raw`Three laboratory sensors monitor temperature ($A_1$), pressure ($A_2$), and flow ($A_3$). Over a run, each individual fault occurs with $P(A_i) = 0.25$, every pair coincides with $P(A_i \cap A_j) = 0.08$ ($i \neq j$), and all three coincide with $P(A_1 \cap A_2 \cap A_3) = 0.03$. Find the probability that *at least one* sensor triggers a fault, and the probability that *no* fault occurs.`,
            solutionTex: String.raw`\textbf{Step 1: Apply three-event inclusion–exclusion.}
$$P(A_1 \cup A_2 \cup A_3) = \sum_{i=1}^3 P(A_i) - \sum_{i<j} P(A_i \cap A_j) + P(A_1 \cap A_2 \cap A_3).$$
Substituting the given values:
$$P(A_1 \cup A_2 \cup A_3) = 3(0.25) - 3(0.08) + 0.03 = 0.75 - 0.24 + 0.03 = 0.54.$$

\textbf{Step 2: Compute the complement probability of zero faults.}
$$P\bigl((A_1 \cup A_2 \cup A_3)^c\bigr) = 1 - 0.54 = 0.46.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-16-1-1',
            number: '16.1',
            title: String.raw`Quantum Degeneracy of Spinless Bosons vs Fermions`,
            difficulty: 'Foundational',
            promptTex: String.raw`Three identical particles must occupy $5$ distinct single-particle quantum orbitals. Compute the number of multi-particle microstates if the particles are (a) spin-polarized fermions (at most one per orbital), (b) bosons (any occupancy per orbital via stars-and-bars $\binom{N + M - 1}{N}$), and (c) distinguishable classical particles.`,
            hintTex: String.raw`For $N = 3$ and $M = 5$: fermions use $\binom{M}{N}$, bosons use $\binom{N + M - 1}{N}$, and distinguishable classical particles give $M^N$.`,
            solutionTex: String.raw`(a) Fermions (Pauli exclusion): $\Omega_{\text{FD}} = \binom{5}{3} = \dfrac{5!}{3!\,2!} = 10$.
(b) Bosons (stars and bars): $\Omega_{\text{BE}} = \binom{3 + 5 - 1}{3} = \binom{7}{3} = \dfrac{7 \times 6 \times 5}{6} = 35$.
(c) Distinguishable classical particles: $\Omega_{\text{MB}} = 5^3 = 125$. Notice Bose–Einstein statistics favors clustering relative to distinguishable particles (diagonal terms weighted relatively higher!).`,
          },
          {
            id: 'prob-16-1-2',
            number: '16.2',
            title: String.raw`Sequential Bayesian Updating with Two Independent Tests`,
            difficulty: 'Standard',
            promptTex: String.raw`Returning to Example 16.1.2 ($P(D) = 0.02$, $P(+ \mid D) = 0.95$, $P(+ \mid D^c) = 0.04$), suppose a positive sample is re-tested using an *independent* second measurement of the same assay and tests positive ($+$) a **second** time. Compute the updated posterior probability $P(D \mid +, +)$.`,
            hintTex: String.raw`Either feed the first posterior $P(D \mid +) = 95/291$ as the new prior into Bayes' theorem, or multiply conditional likelihoods $P(+, + \mid D) = (0.95)^2$ and $P(+, + \mid D^c) = (0.04)^2$.`,
            solutionTex: String.raw`Using conditional independence given $D$ or $D^c$:
$$P(+, + \mid D) = (0.95)^2 = 0.9025, \qquad P(+, + \mid D^c) = (0.04)^2 = 0.0016.$$
By Bayes' Theorem from the original prior $P(D) = 0.02$:
$$P(D \mid +, +) = \dfrac{(0.9025)(0.02)}{(0.9025)(0.02) + (0.0016)(0.98)} = \dfrac{0.01805}{0.01805 + 0.001568} = \dfrac{0.01805}{0.019618} \approx 0.9201 \quad (92.0\%).$$`,
          },
          {
            id: 'prob-16-1-3',
            number: '16.3',
            title: String.raw`Ideal Lattice Gas Mixing Weight`,
            difficulty: 'Standard',
            promptTex: String.raw`A $2\text{D}$ surface catalyst lattice has $N = 12$ binding sites occupied by $4$ CO molecules, $3$ O atoms, and $5$ empty vacancies. Compute $\Omega$ and find the probability that two randomly chosen sites are *both* occupied by CO.`,
            hintTex: String.raw`The first question is a multinomial coefficient; the second draws $2$ from $4$ CO molecules out of $\binom{12}{2}$ pairs.`,
            solutionTex: String.raw`The multinomial configuration count is
$$\Omega = \dfrac{12!}{4!\,3!\,5!} = \dfrac{479{,}001{,}600}{24 \times 6 \times 120} = 27{,}720.$$
For drawing two sites without replacement, $P(\text{both CO}) = \dfrac{4}{12}\cdot\dfrac{3}{11} = \dfrac{1}{11} \approx 0.0909$ (equivalently $\binom{4}{2}/\binom{12}{2} = 6/66 = 1/11$).`,
          },
          {
            id: 'prob-16-1-4',
            number: '16.4',
            title: String.raw`Proving Stirling's Mixing Entropy Identity & Bayes Odds Ratio`,
            difficulty: 'Derivation',
            promptTex: String.raw`(a) Starting from $\Omega = \dfrac{N!}{\prod_{i=1}^m n_i!}$ with $N = \sum_i n_i$ large and $p_i = n_i/N$, apply Stirling's formula $\ln(n!) \approx n\ln n - n$ to prove $S = k_B \ln\Omega \approx -N k_B \sum_{i=1}^m p_i \ln p_i$. (b) Derive the **Bayes odds form**: $\dfrac{P(H \mid E)}{P(H^c \mid E)} = \dfrac{P(E \mid H)}{P(E \mid H^c)}\cdot \dfrac{P(H)}{P(H^c)}$.`,
            hintTex: String.raw`Substitute $n_i = N p_i$ into $N\ln N - N - \sum_i (n_i\ln n_i - n_i)$ and cancel the linear $N$ terms. For (b), divide Bayes' formula for $H$ by Bayes' formula for $H^c$.`,
            solutionTex: String.raw`(a) Applying $\ln(n!) \approx n\ln n - n$:
$$\ln\Omega \approx (N\ln N - N) - \sum_{i=1}^{m} (n_i \ln n_i - n_i) = N\ln N - \sum_{i=1}^{m} N p_i \ln(N p_i),$$
since $-N + \sum_i n_i = 0$. Expanding $\ln(N p_i) = \ln N + \ln p_i$ and using $\sum_i p_i = 1$:
$$\ln\Omega \approx N\ln N - N\ln N \sum_{i=1}^{m} p_i - N\sum_{i=1}^{m} p_i \ln p_i = -N\sum_{i=1}^{m} p_i \ln p_i \implies S = k_B\ln\Omega = -N k_B \sum_{i=1}^{m} p_i \ln p_i.$$

(b) Dividing $P(H \mid E) = \dfrac{P(E \mid H)P(H)}{P(E)}$ by $P(H^c \mid E) = \dfrac{P(E \mid H^c)P(H^c)}{P(E)}$ cancels $P(E)$ directly:
$$\underbrace{\dfrac{P(H \mid E)}{P(H^c \mid E)}}_{\text{posterior odds}} = \underbrace{\dfrac{P(E \mid H)}{P(E \mid H^c)}}_{\text{Bayes factor}} \times \underbrace{\dfrac{P(H)}{P(H^c)}}_{\text{prior odds}}.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Multinomial Microstate Weight',
            formulaTex: String.raw`\Omega(\{n_i\}) = \dfrac{N!}{n_1!\,n_2!\cdots n_m!}, \qquad S = k_B\ln\Omega \approx -N k_B \sum_{i=1}^{m} p_i\ln p_i`,
            conditionNote: String.raw`Total count $N = \sum_i n_i$, fractions $p_i = n_i/N$`,
          },
          {
            name: 'Conditional Probability & Independence',
            formulaTex: String.raw`P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}, \qquad P(A \cap B) = P(A)P(B) \text{ (if independent)}`,
            conditionNote: String.raw`Requires $P(B) > 0$; disjoint nonzero events are NOT independent`,
          },
          {
            name: "Bayes' Theorem & Odds Form",
            formulaTex: String.raw`P(H_i \mid E) = \dfrac{P(E \mid H_i)P(H_i)}{\sum_j P(E \mid H_j)P(H_j)}, \qquad \dfrac{P(H \mid E)}{P(H^c \mid E)} = \dfrac{P(E \mid H)}{P(E \mid H^c)}\dfrac{P(H)}{P(H^c)}`,
            conditionNote: String.raw`Updates prior probabilities with likelihood evidence`,
          },
        ],
        commonMistakes: [
          String.raw`Confusing $P(A \mid B)$ with $P(B \mid A)$ (prosecutor's fallacy): high sensitivity $P(+ \mid D)$ does not mean high $P(D \mid +)$ when the prior $P(D)$ is small!`,
          String.raw`Treating mutually exclusive events ($A \cap B = \emptyset$) as independent ($P(A \cap B) = P(A)P(B) \neq 0$): mutual exclusion guarantees $B$ *cannot* happen once $A$ occurs.`,
          String.raw`Forgetting to divide by $n_1!\cdots n_m!$ when counting indistinguishable states in a lattice or polymer.`,
        ],
      },
      {
        id: '16-2',
        chapterNumber: 16,
        sectionCode: '16.2',
        title: 'Discrete & Continuous Distributions, Moments, and Characteristic Functions',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['1-4', '4-3', '8-4', '12-1', '16-1'],
        chemistryConnections: [
          {
            pageId: 'gas-laws',
            label: 'Maxwell–Boltzmann Molecular Speeds',
            context: 'Deriving v_mp, mean speed, and v_rms from the 3D Gaussian molecular velocity density.',
          },
          {
            pageId: 'kinetics-lab',
            label: 'Poisson Photon Counting & Exponential Dwell Times',
            context: 'Modeling stochastic reaction waiting times and single-molecule fluorescence counts.',
          },
        ],
        learningObjectives: [
          String.raw`Compute expectations $\langle X \rangle$, variances $\sigma^2 = \langle X^2 \rangle - \langle X \rangle^2$, and covariances $\operatorname{Cov}(X, Y)$ for discrete and continuous random variables.`,
          String.raw`Apply Binomial, Poisson, Exponential, Gaussian, and Maxwell–Boltzmann distributions to physical and chemical counting/velocity problems.`,
          String.raw`Show how the Poisson distribution arises as the rare-event limit ($N \to \infty, p \to 0, Np = \lambda$) of the Binomial distribution.`,
          String.raw`Extract moments and prove additivity of independent sums using Moment Generating Functions, Cumulant Generating Functions, and Characteristic Functions.`,
        ],
        overviewTex: String.raw`Random variables map outcomes to real numbers, organized by **probability mass functions** $P(X = k)$ in discrete problems (photon counts, chemical spin states) or **probability density functions** $f(x)$ in continuous problems (molecular speeds, spectral line shapes, measurement noise). Expectational moments quantify typical values ($\mu = \langle X \rangle$) and fluctuation widths ($\sigma^2 = \langle (\Delta X)^2 \rangle$).

Transform techniques unify the whole subject: the **Characteristic Function** $\varphi_X(k) = \langle e^{i k X} \rangle$ (a Fourier transform of $f$) and the **Moment/Cumulant Generating Function** $K_X(t) = \ln\langle e^{t X} \rangle$ turn convolution of independent random variables into simple multiplication (or addition of cumulants!), immediately revealing why means and variances add for independent fluctuations.`,
        lectureBlocks: [
          {
            id: '16-2-moments-variance',
            heading: 'Random Variables, Expectation, Variance, and Covariance',
            bodyTex: String.raw`For a discrete variable $X$ with PMF $p_k = P(X = x_k)$ ($\sum_k p_k = 1$) or a continuous variable with PDF $f(x) \ge 0$ ($\int_{-\infty}^\infty f(x)\,dx = 1$, CDF $F(x) = P(X \le x) = \int_{-\infty}^x f(t)\,dt$), the **expectation** of $g(X)$ is
$$\langle g(X) \rangle = \begin{cases} \sum_k g(x_k)p_k & \text{(discrete)}, \\[4pt] \int_{-\infty}^{\infty} g(x)\,f(x)\,dx & \text{(continuous)}. \end{cases}$$
Expectation is **linear**: $\langle a X + b Y \rangle = a\langle X \rangle + b\langle Y \rangle$ for *all* variables (even dependent!). The **variance** and **covariance** satisfy
$$\sigma_X^2 = \operatorname{Var}(X) = \left\langle (X - \mu)^2 \right\rangle = \langle X^2 \rangle - \langle X \rangle^2, \qquad \operatorname{Cov}(X, Y) = \langle X Y \rangle - \langle X \rangle\langle Y \rangle,$$
giving the bilinear variance law $\operatorname{Var}(aX + bY) = a^2\operatorname{Var}(X) + b^2\operatorname{Var}(Y) + 2ab\operatorname{Cov}(X, Y)$. When $X$ and $Y$ are independent, $\langle XY \rangle = \langle X \rangle\langle Y \rangle$ so $\operatorname{Cov}(X, Y) = 0$ and variances add directly.`,
          },
          {
            id: '16-2-key-distributions',
            heading: 'Binomial, Poisson, Exponential, Gaussian, and Maxwell–Boltzmann Distributions',
            bodyTex: String.raw`Five canonical distributions govern chemistry, spectroscopy, and kinetics:
1. **Binomial** $X \sim B(N, p)$ ($N$ independent trials, success probability $p$):
$$P(X = k) = \binom{N}{k}p^k(1 - p)^{N - k}, \qquad \mu = Np, \qquad \sigma^2 = Np(1 - p).$$
2. **Poisson** $X \sim \operatorname{Pois}(\lambda)$ (rare-event limit $N \to \infty, p \to 0$ with $Np = \lambda$ fixed):
$$P(X = k) = \dfrac{\lambda^k e^{-\lambda}}{k!} \quad (k = 0, 1, 2, \dots), \qquad \mu = \lambda, \qquad \sigma^2 = \lambda.$$
3. **Exponential** $T \sim \operatorname{Exp}(\lambda)$ (memoryless decay / kinetic reaction waiting time $P(T > t + s \mid T > t) = P(T > s)$):
$$f(t) = \lambda e^{-\lambda t} \quad (t \ge 0), \qquad \mu = \dfrac{1}{\lambda}, \qquad \sigma^2 = \dfrac{1}{\lambda^2}.$$
4. **Gaussian (Normal)** $X \sim \mathcal{N}(\mu, \sigma^2)$:
$$f(x) = \dfrac{1}{\sqrt{2\pi\sigma^2}}\exp\!\left[-\dfrac{(x - \mu)^2}{2\sigma^2}\right], \qquad \mu_4 = 3\sigma^4 \text{ (excess kurtosis } = 0\text{)}.$$
5. **Maxwell–Boltzmann Speed** ($3\text{D}$ kinetic gas in $\mathbb{R}^3$, $f_{\text{vel}}(\mathbf{v}) \propto e^{-m|\mathbf{v}|^2/(2k_B T)}$ integrated over angles $4\pi v^2\,dv$):
$$f(v) = 4\pi\left(\dfrac{m}{2\pi k_B T}\right)^{3/2} v^2 \exp\!\left(-\dfrac{m v^2}{2 k_B T}\right) \qquad (v \ge 0).$$`,
          },
          {
            id: '16-2-mgf-characteristic',
            heading: 'Moment Generating, Cumulant, and Characteristic Functions',
            bodyTex: String.raw`Define the **Moment Generating Function (MGF)** $M_X(t) = \langle e^{t X} \rangle$, the **Cumulant Generating Function (CGF)** $K_X(t) = \ln M_X(t)$, and the **Characteristic Function** $\varphi_X(k) = \langle e^{i k X} \rangle$ (which *always* exists for every distribution because $|e^{i k X}| = 1$!).

\begin{theorem}[Moment Extraction & Additivity Under Independent Sums]
Provided derivatives exist at $0$, raw moments and **cumulants** $\kappa_n$ obey
$$\langle X^n \rangle = M_X^{(n)}(0) = (-i)^n \varphi_X^{(n)}(0), \qquad \kappa_n = K_X^{(n)}(0) \quad (\kappa_1 = \mu,\; \kappa_2 = \sigma^2).$$
If $S = X + Y$ with $X, Y$ **independent**, then $M_S(t) = M_X(t)M_Y(t)$, $\varphi_S(k) = \varphi_X(k)\varphi_Y(k)$, and $K_S(t) = K_X(t) + K_Y(t)$ (cumulants are strictly additive!).
\end{theorem}

By Fourier inversion (§ 8.4), the PDF of a sum $X + Y$ is the **convolution** $(f_X * f_Y)(s) = \int_{-\infty}^\infty f_X(x)f_Y(s - x)\,dx$.`,
          },
        ],
        visualId: 'prob-distributions-moments',
        workedExamples: [
          {
            id: 'ex-16-2-1',
            number: 'Example 16.2.1',
            title: String.raw`Maxwell–Boltzmann Characteristic Speeds ($v_{\text{mp}}, \langle v \rangle, v_{\text{rms}}$)`,
            promptTex: String.raw`Using $f(v) = \dfrac{4\alpha^{3/2}}{\sqrt{\pi}} v^2 e^{-\alpha v^2}$ ($v \ge 0$, $\alpha = \dfrac{m}{2k_B T}$) and the Gamma–Gaussian integral $\int_0^\infty v^n e^{-\alpha v^2}\,dv = \dfrac{1}{2}\alpha^{-(n+1)/2}\Gamma\!\left(\dfrac{n+1}{2}\right)$, derive $v_{\text{mp}}$, $\langle v \rangle$, and $v_{\text{rms}} = \sqrt{\langle v^2 \rangle}$.`,
            solutionTex: String.raw`\textbf{Step 1: Find the most probable speed $v_{\text{mp}}$ by maximizing $f(v)$.}
Differentiating $v^2 e^{-\alpha v^2}$ with respect to $v$:
$$\dfrac{d}{dv}\left(v^2 e^{-\alpha v^2}\right) = (2v - 2\alpha v^3)e^{-\alpha v^2} = 0 \implies v_{\text{mp}} = \dfrac{1}{\sqrt{\alpha}} = \sqrt{\dfrac{2k_B T}{m}}.$$

\textbf{Step 2: Compute the mean speed $\langle v \rangle$ ($n = 3$).}
$$\langle v \rangle = \dfrac{4\alpha^{3/2}}{\sqrt{\pi}}\int_0^\infty v^3 e^{-\alpha v^2}\,dv = \dfrac{4\alpha^{3/2}}{\sqrt{\pi}}\cdot \dfrac{1}{2}\alpha^{-2}\Gamma(2) = \dfrac{2}{\sqrt{\pi\alpha}} = \sqrt{\dfrac{8 k_B T}{\pi m}}.$$

\textbf{Step 3: Compute $v_{\text{rms}}$ ($n = 4$, using $\Gamma(5/2) = \dfrac{3}{4}\sqrt{\pi}$).}
$$\langle v^2 \rangle = \dfrac{4\alpha^{3/2}}{\sqrt{\pi}}\cdot \dfrac{1}{2}\alpha^{-5/2}\Gamma\!\left(\dfrac{5}{2}\right) = \dfrac{2}{\sqrt{\pi}\alpha}\cdot\dfrac{3\sqrt{\pi}}{4} = \dfrac{3}{2\alpha} = \dfrac{3 k_B T}{m} \implies v_{\text{rms}} = \sqrt{\dfrac{3 k_B T}{m}}.$$
Notice the strict ordering $v_{\text{mp}} : \langle v \rangle : v_{\text{rms}} = \sqrt{2} : \sqrt{8/\pi} : \sqrt{3} \approx 1.414 : 1.596 : 1.732$.`,
          },
          {
            id: 'ex-16-2-2',
            number: 'Example 16.2.2',
            title: String.raw`Poisson Rare-Event Limit of the Binomial Distribution & Shot Noise`,
            promptTex: String.raw`(a) Show directly that $\lim_{N \to \infty,\, Np = \lambda} \binom{N}{k}p^k(1 - p)^{N - k} = \dfrac{\lambda^k e^{-\lambda}}{k!}$. (b) A fluorimeter detects a Poisson stream with mean $\lambda = 9$ photons per millisecond bin. Compute the standard deviation and $P(X \le 1)$.`,
            solutionTex: String.raw`\textbf{Step 1: Substitute $p = \lambda / N$ and take $N \to \infty$ at fixed $k$.}
$$\binom{N}{k}\left(\dfrac{\lambda}{N}\right)^k\left(1 - \dfrac{\lambda}{N}\right)^{N - k} = \dfrac{\lambda^k}{k!}\cdot \underbrace{\dfrac{N(N-1)\cdots(N - k + 1)}{N^k}}_{\to 1}\cdot \underbrace{\left(1 - \dfrac{\lambda}{N}\right)^N}_{\to e^{-\lambda}}\cdot \underbrace{\left(1 - \dfrac{\lambda}{N}\right)^{-k}}_{\to 1} \xrightarrow[N\to\infty]{} \dfrac{\lambda^k e^{-\lambda}}{k!}.$$

\textbf{Step 2: Evaluate Poisson shot noise for $\lambda = 9$.}
For Poisson counting, $\sigma = \sqrt{\lambda} = \sqrt{9} = 3$ photons (SNR $= \mu/\sigma = \sqrt{\lambda} = 3$), and
$$P(X \le 1) = P(0) + P(1) = e^{-9}(1 + 9) = 10 e^{-9} \approx 1.234 \times 10^{-3}.$$`,
          },
          {
            id: 'ex-16-2-3',
            number: 'Example 16.2.3',
            title: String.raw`Cumulants and Sum Closure of Independent Poisson & Gaussian Variables`,
            promptTex: String.raw`(a) Compute the MGF $M_X(t)$ and CGF $K_X(t)$ for $X \sim \operatorname{Pois}(\lambda)$, find all cumulants $\kappa_n$, and prove that if $X_1 \sim \operatorname{Pois}(\lambda_1)$ and $X_2 \sim \operatorname{Pois}(\lambda_2)$ are independent, then $X_1 + X_2 \sim \operatorname{Pois}(\lambda_1 + \lambda_2)$. (b) Repeat for Gaussian $\mathcal{N}(\mu, \sigma^2)$.`,
            solutionTex: String.raw`\textbf{Step 1: Poisson MGF and CGF.}
$$M_X(t) = \sum_{k=0}^{\infty} e^{t k}\dfrac{\lambda^k e^{-\lambda}}{k!} = e^{-\lambda}\sum_{k=0}^{\infty}\dfrac{(\lambda e^t)^k}{k!} = \exp\!\left[\lambda(e^t - 1)\right].$$
Hence $K_X(t) = \ln M_X(t) = \lambda(e^t - 1) = \sum_{n=1}^\infty \lambda \dfrac{t^n}{n!}$, so *every* cumulant equals $\kappa_n = K_X^{(n)}(0) = \lambda$. For independent $X_1 + X_2$, $M_{X_1+X_2}(t) = \exp[(\lambda_1 + \lambda_2)(e^t - 1)]$, matching $\operatorname{Pois}(\lambda_1 + \lambda_2)$!

\textbf{Step 2: Gaussian MGF and CGF.}
Completing the square inside $\langle e^{t X} \rangle$:
$$M_X(t) = \dfrac{1}{\sqrt{2\pi\sigma^2}}\int_{-\infty}^{\infty} e^{tx - (x - \mu)^2/(2\sigma^2)}\,dx = \exp\!\left(\mu t + \dfrac{1}{2}\sigma^2 t^2\right), \qquad K_X(t) = \mu t + \dfrac{1}{2}\sigma^2 t^2.$$
Thus $\kappa_1 = \mu$, $\kappa_2 = \sigma^2$, and $\kappa_n = 0$ for all $n \ge 3$. Multiplying MGFs of independent Gaussians shows $X_1 + X_2 \sim \mathcal{N}(\mu_1 + \mu_2, \sigma_1^2 + \sigma_2^2)$!`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-16-2-1',
            number: '16.5',
            title: String.raw`Exponential Decay Waiting Time & Memorylessness`,
            difficulty: 'Foundational',
            promptTex: String.raw`For a first-order excited-state decay with rate constant $k_r$, the lifetime PDF is $f(t) = k_r e^{-k_r t}$ ($t \ge 0$). Compute $\langle t \rangle$, $\langle t^2 \rangle$, standard deviation $\sigma_t$, and prove the memoryless property $P(T > t + s \mid T > t) = P(T > s)$.`,
            hintTex: String.raw`Evaluate $P(T > u) = \int_u^\infty k_r e^{-k_r \tau}\,d\tau = e^{-k_r u}$, and compute $\langle t^n \rangle$ via Gamma integration by parts.`,
            solutionTex: String.raw`The survival function is $P(T > u) = \int_u^\infty k_r e^{-k_r \tau}\,d\tau = e^{-k_r u}$. Using $\int_0^\infty u^n e^{-u}\,du = n!$:
$$\langle t \rangle = \dfrac{1}{k_r}, \qquad \langle t^2 \rangle = \dfrac{2}{k_r^2} \implies \sigma_t = \sqrt{\dfrac{2}{k_r^2} - \dfrac{1}{k_r^2}} = \dfrac{1}{k_r} = \langle t \rangle.$$
For memorylessness ($s, t \ge 0$):
$$P(T > t + s \mid T > t) = \dfrac{P(T > t + s)}{P(T > t)} = \dfrac{e^{-k_r(t + s)}}{e^{-k_r t}} = e^{-k_r s} = P(T > s).$$`,
          },
          {
            id: 'prob-16-2-2',
            number: '16.6',
            title: String.raw`Characteristic Function of a Lorentzian (Cauchy) Spectral Line`,
            difficulty: 'Standard',
            promptTex: String.raw`A lifetime-broadened Lorentzian spectral line has normalized frequency PDF $f(\omega) = \dfrac{\gamma / \pi}{\omega^2 + \gamma^2}$ ($\gamma > 0$, $-\infty < \omega < \infty$). Show that its moments $\langle \omega \rangle$ (absolute integral) and $\langle \omega^2 \rangle$ diverge, yet its characteristic function $\varphi(t) = \langle e^{i\omega t} \rangle$ is finite and equals $e^{-\gamma |t|}$!`,
            hintTex: String.raw`Compare $\int |\omega| f(\omega)\,d\omega \sim \int d\omega/|\omega|$ for divergence, and apply Example 15.4.1 (Jordan's Lemma) for $\varphi(t)$.`,
            solutionTex: String.raw`Because $|\omega|f(\omega) = \dfrac{\gamma}{\pi}\dfrac{|\omega|}{\omega^2 + \gamma^2} \sim \dfrac{\gamma}{\pi|\omega|}$ as $|\omega| \to \infty$, $\int_{-\infty}^\infty |\omega| f(\omega)\,d\omega$ diverges logarithmically, and $\langle \omega^2 \rangle = \infty$ (the MGF $M(t)$ does not exist for any $t \neq 0$!).

However, its characteristic function $\varphi(t) = \dfrac{\gamma}{\pi}\int_{-\infty}^\infty \dfrac{e^{i\omega t}}{\omega^2 + \gamma^2}\,d\omega$ converges everywhere and equals $\dfrac{\gamma}{\pi}\cdot\dfrac{\pi}{\gamma}e^{-\gamma |t|} = e^{-\gamma |t|}$ (having a sharp cusp at $t = 0$, matching its undefined moments!).`,
          },
          {
            id: 'prob-16-2-3',
            number: '16.7',
            title: String.raw`Binomial Mean & Variance via Derivative Trick`,
            difficulty: 'Standard',
            promptTex: String.raw`By differentiating the Binomial identity $(p e^t + q)^N = \sum_{k=0}^N \binom{N}{k}p^k q^{N-k}e^{t k}$ ($q = 1 - p$) with respect to $t$ at $t = 0$, prove $\mu = Np$ and $\sigma^2 = Np(1 - p)$.`,
            hintTex: String.raw`Notice $(p e^t + q)^N$ is literally the MGF $M_X(t)$ of $B(N, p)$! Compute $K_X(t) = N\ln(p e^t + q)$ for even cleaner differentiation.`,
            solutionTex: String.raw`Since $M_X(t) = (p e^t + q)^N$ with $p + q = 1$:
$$M_X'(t) = N(p e^t + q)^{N-1} p e^t \implies \mu = M_X'(0) = N p.$$
Taking the cumulant route $K_X(t) = N\ln(p e^t + q)$:
$$K_X'(t) = N\dfrac{p e^t}{p e^t + q}, \qquad K_X''(t) = N\dfrac{p e^t(p e^t + q) - (p e^t)^2}{(p e^t + q)^2} = N\dfrac{p q e^t}{(p e^t + q)^2}.$$
Evaluating at $t = 0$ (where $p + q = 1$) yields $\sigma^2 = K_X''(0) = N p q = Np(1 - p)$.`,
          },
          {
            id: 'prob-16-2-4',
            number: '16.8',
            title: String.raw`Convolution of Two Independent Exponential Lifetimes (Gamma Density)`,
            difficulty: 'Derivation',
            promptTex: String.raw`Consider a sequential reaction $A \xrightarrow{k} B \xrightarrow{k} C$ with two independent identical exponential steps $T_1, T_2 \sim \operatorname{Exp}(k)$. Find the PDF $f_T(t)$ of total time $T = T_1 + T_2$ both by (a) direct convolution $\int_0^t f(x)f(t - x)\,dx$ and (b) characteristic-function multiplication $\varphi_T(\omega) = [\varphi_{T_1}(\omega)]^2$.`,
            hintTex: String.raw`Compute $\varphi_{T_1}(\omega) = \int_0^\infty k e^{-(k - i\omega)t}\,dt = \dfrac{k}{k - i\omega}$, then invert $\left(\dfrac{k}{k - i\omega}\right)^2$.`,
            solutionTex: String.raw`(a) For $t \ge 0$:
$$f_T(t) = \int_0^t \left(k e^{-k x}\right)\left(k e^{-k(t - x)}\right)dx = k^2 e^{-k t}\int_0^t dx = k^2 t\,e^{-k t} \qquad (t \ge 0),$$
an Erlang / Gamma($2, k$) distribution!

(b) The characteristic function of one step is $\varphi_{T_1}(\omega) = \int_0^\infty k e^{-k t}e^{i\omega t}\,dt = \dfrac{k}{k - i\omega}$. By independence, $\varphi_T(\omega) = \dfrac{k^2}{(k - i\omega)^2}$. Inverting via Fourier residue at the order-$2$ pole $\omega = -i k$ (for $t > 0$, closing in the lower half-plane since $e^{-i\omega t} \to 0$ when $\operatorname{Im}\omega < 0$):
$$f_T(t) = \dfrac{1}{2\pi}\int_{-\infty}^\infty \dfrac{k^2 e^{-i\omega t}}{(k - i\omega)^2}\,d\omega = -\dfrac{1}{2\pi}\int_{-\infty}^\infty \dfrac{k^2 e^{-i\omega t}}{(\omega + i k)^2}\,d\omega = k^2 t\,e^{-k t}.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Expectation, Variance & Covariance',
            formulaTex: String.raw`\sigma_X^2 = \langle X^2 \rangle - \langle X \rangle^2, \qquad \operatorname{Var}(X + Y) = \sigma_X^2 + \sigma_Y^2 + 2\operatorname{Cov}(X, Y)`,
            conditionNote: String.raw`$\operatorname{Cov}(X, Y) = 0$ if independent`,
          },
          {
            name: 'Core Counting & Speed Distributions',
            formulaTex: String.raw`P_{\text{Pois}}(k) = \dfrac{\lambda^k e^{-\lambda}}{k!}\;(\mu=\sigma^2=\lambda), \qquad f_{\text{MB}}(v) = 4\pi\left(\dfrac{m}{2\pi k_B T}\right)^{3/2}v^2 e^{-m v^2/(2k_B T)}`,
            conditionNote: String.raw`Poisson rare-event limit $\lambda = Np$; Maxwell–Boltzmann speeds $v \ge 0$`,
          },
          {
            name: 'Moment, Cumulant & Characteristic Functions',
            formulaTex: String.raw`M_X(t) = \langle e^{tX} \rangle, \qquad K_X(t) = \ln M_X(t), \qquad \varphi_X(k) = \langle e^{ikX} \rangle`,
            conditionNote: String.raw`Independent sums multiply $M_X$ and $\varphi_X$ and add cumulants $K_X$`,
          },
        ],
        commonMistakes: [
          String.raw`Confusing the most probable speed $v_{\text{mp}} = \sqrt{2k_B T/m}$, mean speed $\langle v \rangle = \sqrt{8k_B T/(\pi m)}$, and RMS speed $v_{\text{rms}} = \sqrt{3k_B T/m}$ (note $v_{\text{mp}} < \langle v \rangle < v_{\text{rms}}$!).`,
          String.raw`Adding standard deviations linearly ($\sigma_{X+Y} = \sigma_X + \sigma_Y$) for independent variables instead of adding **variances** ($\sigma_{X+Y} = \sqrt{\sigma_X^2 + \sigma_Y^2}$).`,
          String.raw`Assuming uncorrelated ($\operatorname{Cov}(X,Y) = 0$) always implies independent (for example, $X \sim \mathcal{N}(0, 1)$ and $Y = X^2$ have $\operatorname{Cov}(X, Y) = \langle X^3 \rangle = 0$ yet are completely dependent!).`,
        ],
      },
      {
        id: '16-3',
        chapterNumber: 16,
        sectionCode: '16.3',
        title: 'Limit Theorems, Fluctuations, and Maximum-Entropy Statistical Mechanics',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['12-4', '16-2'],
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Canonical Partition Function & Fluctuations',
            context: 'Deriving the Boltzmann distribution via Lagrange MaxEnt and proving <dE^2> = k_B T^2 C_V.',
          },
          {
            pageId: 'gas-laws',
            label: 'Thermodynamic Limit & 1/sqrt(N) Fluctuations',
            context: 'Explaining why macroscopic pressure, energy, and densities exhibit negligible relative noise for Avogadro-scale N.',
          },
        ],
        learningObjectives: [
          String.raw`Bound tail probabilities without assuming a distribution shape using Markov's and Chebyshev's inequalities, and prove the Weak Law of Large Numbers.`,
          String.raw`Derive the Central Limit Theorem via characteristic-function Taylor expansion and explain universal $1/\sqrt{N}$ scaling of relative thermodynamic fluctuations.`,
          String.raw`Maximize Gibbs–Shannon entropy $S = -k_B \sum_i p_i \ln p_i$ under mean-energy normalization to derive the Boltzmann canonical distribution.`,
          String.raw`Compute ensemble energy averages, variances, and heat capacities directly as derivatives of $\ln Z(\beta)$.`,
        ],
        overviewTex: String.raw`Why do macroscopic samples of $N \sim 10^{23}$ colliding molecules exhibit razor-sharp temperature, pressure, and concentration values despite microscopic chaos? Two universal limit laws govern averages of large ensembles: the **Law of Large Numbers** pins the sample mean $\bar{X}_N$ tightly to $\mu$, while the **Central Limit Theorem (CLT)** proves that properly rescaled sums of almost *any* finite-variance variables collapse universally onto a Gaussian curve!

Equally profound is E. T. Jaynes' **Maximum Entropy (MaxEnt) Principle**: maximizing Gibbs–Shannon uncertainty $S[p] = -k_B \sum_i p_i \ln p_i$ subject only to known average energy $\langle E \rangle = U$ yields the **Boltzmann canonical distribution** $p_i = e^{-\beta E_i}/Z$ automatically, tying thermodynamic heat capacity $C_V$ directly to equilibrium energy fluctuations.`,
        lectureBlocks: [
          {
            id: '16-3-chebyshev-lln',
            heading: "Markov's Inequality, Chebyshev's Inequality, and the Law of Large Numbers",
            bodyTex: String.raw`For any nonnegative random variable $Y \ge 0$ and threshold $a > 0$, splitting expectation over $\{Y \ge a\}$ immediately gives **Markov's inequality**: $P(Y \ge a) \le \dfrac{\langle Y \rangle}{a}$. Applying Markov to $Y = (X - \mu)^2$ with $a = \varepsilon^2$ gives **Chebyshev's inequality**:
$$P\bigl(|X - \mu| \ge \varepsilon\bigr) \le \dfrac{\sigma^2}{\varepsilon^2}.$$

Now let $\bar{X}_N = \dfrac{1}{N}\sum_{i=1}^N X_i$ be the sample mean of $N$ independent, identically distributed (i.i.d.) random variables with mean $\mu$ and finite variance $\sigma^2$. Because $\operatorname{Var}(\bar{X}_N) = \dfrac{1}{N^2}(N\sigma^2) = \dfrac{\sigma^2}{N}$, Chebyshev yields the **Weak Law of Large Numbers (WLLN)**:
$$P\bigl(|\bar{X}_N - \mu| \ge \varepsilon\bigr) \le \dfrac{\sigma^2}{N \varepsilon^2} \xrightarrow[N\to\infty]{} 0 \qquad (\forall \varepsilon > 0).$$
Consequently, the **relative fluctuation** $\dfrac{\sigma_{S_N}}{\langle S_N \rangle} = \dfrac{\sqrt{N}\sigma}{N\mu} \propto \dfrac{1}{\sqrt{N}}$ vanishes as $O(10^{-11.5})$ at Avogadro's scale ($N \sim 10^{23}$).`,
          },
          {
            id: '16-3-clt',
            heading: 'The Central Limit Theorem via Characteristic Functions',
            bodyTex: String.raw`While $\bar{X}_N - \mu \to 0$, multiplying by $\sqrt{N}$ keeps the variance fixed at $\sigma^2$ and unveils a universal asymptotic shape.

\begin{theorem}[Central Limit Theorem (CLT)]
Let $X_1, X_2, \dots, X_N$ be i.i.d. with finite mean $\mu$ and variance $\sigma^2 > 0$. Define the standardized sum $Z_N = \dfrac{\sum_{i=1}^N (X_i - \mu)}{\sigma\sqrt{N}}$. Then for every $z \in \mathbb{R}$,
$$\lim_{N\to\infty} P(Z_N \le z) = \dfrac{1}{\sqrt{2\pi}}\int_{-\infty}^{z} e^{-u^2/2}\,du \qquad \bigl(\text{i.e., } Z_N \xrightarrow{d} \mathcal{N}(0, 1)\bigr).$$
\end{theorem}

\begin{proof}[Characteristic-Function Sketch]
Set $Y_i = (X_i - \mu)/\sigma$ so $\langle Y_i \rangle = 0$ and $\langle Y_i^2 \rangle = 1$. Expanding $\varphi_Y(t) = \langle e^{i t Y} \rangle = 1 + i\langle Y \rangle t - \dfrac{1}{2}\langle Y^2 \rangle t^2 + o(t^2) = 1 - \dfrac{t^2}{2} + o(t^2)$, independence of $Z_N = \dfrac{1}{\sqrt{N}}\sum_{i=1}^N Y_i$ yields
$$\varphi_{Z_N}(k) = \left[\varphi_Y\!\left(\dfrac{k}{\sqrt{N}}\right)\right]^N = \left[1 - \dfrac{k^2}{2N} + o\!\left(\dfrac{1}{N}\right)\right]^N \xrightarrow[N\to\infty]{} e^{-k^2/2},$$
which is uniquely the characteristic function of $\mathcal{N}(0, 1)$!
\end{proof}`,
          },
          {
            id: '16-3-maxent-boltzmann',
            heading: 'Gibbs–Shannon Entropy, MaxEnt Principle, and Energy Fluctuations',
            bodyTex: String.raw`Given a discrete set of microstates $\{i\}$ with energies $\{E_i\}$ and only two macroscopic constraints, normalization $\sum_i p_i = 1$ and fixed mean energy $\sum_i p_i E_i = U$, which distribution $p_i$ makes the least biased (maximum-uncertainty) assignment? Maximizing **Gibbs–Shannon entropy** $S[p] = -k_B \sum_i p_i \ln p_i$ via Lagrange multipliers (§ 5.4) yields the **Canonical Ensemble**:
$$p_i = \dfrac{e^{-\beta E_i}}{Z(\beta)}, \qquad Z(\beta) = \sum_i e^{-\beta E_i}, \qquad \beta = \dfrac{1}{k_B T}.$$
Successive derivatives of $\ln Z(\beta)$ generate both mean energy and energy variance automatically:
$$\langle E \rangle = -\dfrac{\partial \ln Z}{\partial \beta}, \qquad \left\langle (\Delta E)^2 \right\rangle = \langle E^2 \rangle - \langle E \rangle^2 = \dfrac{\partial^2 \ln Z}{\partial \beta^2} = -\dfrac{\partial \langle E \rangle}{\partial \beta} = k_B T^2 C_V.$$`,
          },
        ],
        visualId: 'prob-clt-boltzmann',
        workedExamples: [
          {
            id: 'ex-16-3-1',
            number: 'Example 16.3.1',
            title: String.raw`CLT Sample-Size Design for Photon-Counting Precision`,
            promptTex: String.raw`A weak Raman line emits a Poisson stream averaging $\lambda_1 = 2.5$ counts per millisecond. How many $1\text{ ms}$ integration bins $N$ must be accumulated so that the relative uncertainty at $95\%$ confidence ($z_{0.975} = 1.96$) is within $\pm 2\%$ of the true total count?`,
            solutionTex: String.raw`\textbf{Step 1: Compute mean and standard deviation of the $N$-bin total $S_N$.}
For $S_N = \sum_{i=1}^N X_i \sim \operatorname{Pois}(N \lambda_1)$ (and Gaussian by CLT for large $N$):
$$\mu_{S_N} = 2.5 N, \qquad \sigma_{S_N} = \sqrt{2.5 N}.$$

\textbf{Step 2: Apply the $95\%$ CLT half-width criterion.}
Require $\dfrac{1.96\,\sigma_{S_N}}{\mu_{S_N}} \le 0.02$:
$$\dfrac{1.96}{\sqrt{2.5 N}} \le 0.02 \implies \sqrt{2.5 N} \ge \dfrac{1.96}{0.02} = 98 \implies 2.5 N \ge 9{,}604.$$
Dividing by $2.5$ gives $N \ge 3{,}841.6$, so at least $N = 3{,}842\text{ ms}$ ($\approx 3.84\text{ s}$) of integration is needed (collecting $\approx 9{,}605$ photons).`,
          },
          {
            id: 'ex-16-3-2',
            number: 'Example 16.3.2',
            title: String.raw`Deriving the Canonical Boltzmann Distribution via MaxEnt`,
            promptTex: String.raw`Use Lagrange multipliers to maximize $S[p] = -k_B \sum_i p_i \ln p_i$ subject to $\sum_i p_i = 1$ and $\sum_i p_i E_i = U$, and express $S$ in terms of $\ln Z$ and $U$.`,
            solutionTex: String.raw`\textbf{Step 1: Form the Lagrangian and set $\partial\mathcal{L}/\partial p_i = 0$.}
$$\mathcal{L}(\{p_i\}, \alpha, \beta) = -k_B \sum_i p_i \ln p_i - \alpha\left(\sum_i p_i - 1\right) - \lambda\left(\sum_i p_i E_i - U\right).$$
Differentiating with respect to each $p_i$:
$$\dfrac{\partial \mathcal{L}}{\partial p_i} = -k_B(\ln p_i + 1) - \alpha - \lambda E_i = 0 \implies p_i = \exp\!\left(-1 - \dfrac{\alpha}{k_B}\right)\exp\!\left(-\dfrac{\lambda}{k_B}E_i\right).$$

\textbf{Step 2: Normalize via $Z$ and compute $S$.}
Defining $\beta = \lambda / k_B$ and fixing the prefactor via $\sum_i p_i = 1$ gives $p_i = \dfrac{e^{-\beta E_i}}{Z}$ where $Z = \sum_i e^{-\beta E_i}$. Substituting $\ln p_i = -\beta E_i - \ln Z$ back into $S$:
$$S = -k_B \sum_i p_i(-\beta E_i - \ln Z) = k_B \beta U + k_B \ln Z = \dfrac{U - F}{T} \quad (F = -k_B T \ln Z).$$`,
          },
          {
            id: 'ex-16-3-3',
            number: 'Example 16.3.3',
            title: String.raw`Two-Level Spin-$\dfrac{1}{2}$ Paramagnet: Energy Fluctuations & Schottky Heat Capacity`,
            promptTex: String.raw`A spin-$\dfrac{1}{2}$ dipole in a magnetic field has two levels $E_\pm = \pm\varepsilon$. Compute the partition function $Z(\beta)$, mean energy $\langle E \rangle$, energy variance $\langle (\Delta E)^2 \rangle$, and molar heat capacity $C_V(T)$ for $N_A$ independent spins.`,
            solutionTex: String.raw`\textbf{Step 1: Partition function and mean energy per spin.}
$$Z(\beta) = e^{\beta\varepsilon} + e^{-\beta\varepsilon} = 2\cosh(\beta\varepsilon).$$
Differentiating $\ln Z = \ln 2 + \ln\cosh(\beta\varepsilon)$:
$$\langle E \rangle = -\dfrac{\partial \ln Z}{\partial \beta} = -\varepsilon\tanh(\beta\varepsilon).$$

\textbf{Step 2: Energy variance and Schottky peak.}
Differentiating a second time:
$$\langle (\Delta E)^2 \rangle = \dfrac{\partial^2 \ln Z}{\partial \beta^2} = -\dfrac{\partial}{\partial \beta}\bigl[-\varepsilon\tanh(\beta\varepsilon)\bigr] = \varepsilon^2 \operatorname{sech}^2(\beta\varepsilon).$$
Summing over $N_A$ independent spins gives the famous **Schottky heat capacity anomaly**:
$$C_V = N_A k_B \beta^2 \langle (\Delta E)^2 \rangle = R\left(\dfrac{\varepsilon}{k_B T}\right)^2 \operatorname{sech}^2\!\left(\dfrac{\varepsilon}{k_B T}\right).$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-16-3-1',
            number: '16.9',
            title: String.raw`Chebyshev Bound vs Exact Gaussian Tail`,
            difficulty: 'Foundational',
            promptTex: String.raw`For *any* distribution with mean $\mu$ and finite standard deviation $\sigma$, what upper bound does Chebyshev's inequality give for $P(|X - \mu| \ge 3\sigma)$? Compare this distribution-free bound to the exact Gaussian probability for $\mathcal{N}(\mu, \sigma^2)$ ($0.0027$).`,
            hintTex: String.raw`Substitute $\varepsilon = 3\sigma$ into Chebyshev's inequality $P(|X - \mu| \ge \varepsilon) \le \sigma^2/\varepsilon^2$.`,
            solutionTex: String.raw`Setting $\varepsilon = 3\sigma$ in Chebyshev's inequality:
$$P(|X - \mu| \ge 3\sigma) \le \dfrac{\sigma^2}{(3\sigma)^2} = \dfrac{1}{9} \approx 0.1111 \quad (11.1\%).$$
For a Gaussian, the tails drop super-exponentially so $P(|X - \mu| \ge 3\sigma) \approx 0.0027$ ($0.27\%$). Chebyshev's bound is conservative because it holds for heavy-tailed non-Gaussian distributions too!`,
          },
          {
            id: 'prob-16-3-2',
            number: '16.10',
            title: String.raw`Harmonic Oscillator Fluctuations & Quantum-to-Classical Crossover`,
            difficulty: 'Standard',
            promptTex: String.raw`A 1D quantum harmonic oscillator has energies $E_n = \left(n + \dfrac{1}{2}\right)\hbar\omega$ ($n = 0, 1, 2, \dots$) and partition function $Z(\beta) = \dfrac{e^{-\beta\hbar\omega/2}}{1 - e^{-\beta\hbar\omega}}$. Compute $\langle E \rangle$ and $\langle (\Delta E)^2 \rangle$ via derivatives of $\ln Z$, and check their high-temperature classical limits ($k_B T \gg \hbar\omega$).`,
            hintTex: String.raw`Use $\ln Z = -\dfrac{1}{2}\beta\hbar\omega - \ln(1 - e^{-\beta\hbar\omega})$ and expand $e^{\beta\hbar\omega} - 1 \approx \beta\hbar\omega$ as $\beta\to 0$.`,
            solutionTex: String.raw`Differentiating $\ln Z = -\dfrac{1}{2}\beta\hbar\omega - \ln(1 - e^{-\beta\hbar\omega})$ with respect to $\beta$:
$$\langle E \rangle = -\dfrac{\partial \ln Z}{\partial \beta} = \dfrac{\hbar\omega}{2} + \dfrac{\hbar\omega}{e^{\beta\hbar\omega} - 1},$$
$$\langle (\Delta E)^2 \rangle = -\dfrac{\partial \langle E \rangle}{\partial \beta} = \dfrac{(\hbar\omega)^2 e^{\beta\hbar\omega}}{(e^{\beta\hbar\omega} - 1)^2} = \dfrac{(\hbar\omega)^2}{4\sinh^2(\beta\hbar\omega/2)}.$$
In the high-temperature limit ($\beta\hbar\omega \ll 1$), $\langle E \rangle \to k_B T$ (equipartition!) and $\langle (\Delta E)^2 \rangle \to (k_B T)^2$, so $\sigma_E / \langle E \rangle \to 1$ for a *single* oscillator (and $1/\sqrt{N}$ for $N$ coupled oscillators!).`,
          },
          {
            id: 'prob-16-3-3',
            number: '16.11',
            title: String.raw`Uniform Sum CLT Convergence Check`,
            difficulty: 'Standard',
            promptTex: String.raw`A digital ADC rounds voltage noise uniformly on $[-0.5, +0.5]\text{ mV}$. Compute the variance of one reading, then use the Central Limit Theorem to approximate the probability that the average of $N = 48$ independent readings deviates from $0$ by more than $0.08\text{ mV}$ (use $P(|Z| > 1.92) \approx 0.055$).`,
            hintTex: String.raw`For $\text{Uniform}[-a, a]$, $\sigma^2 = \int_{-a}^a \dfrac{x^2}{2a}\,dx = \dfrac{a^2}{3}$. Here $a = 0.5\text{ mV}$.`,
            solutionTex: String.raw`One uniform reading has $\mu = 0$ and variance $\sigma^2 = \dfrac{(0.5)^2}{3} = \dfrac{1}{12}\text{ mV}^2$. The average of $N = 48$ readings has standard error:
$$\sigma_{\bar{X}} = \sqrt{\dfrac{1/12}{48}} = \sqrt{\dfrac{1}{576}} = \dfrac{1}{24} \approx 0.04167\text{ mV}.$$
Standardizing the threshold $0.08\text{ mV}$: $z = \dfrac{0.08}{1/24} = 1.92$, so by the CLT $P(|\bar{X}| > 0.08) \approx P(|Z| > 1.92) \approx 0.055$ ($5.5\%$).`,
          },
          {
            id: 'prob-16-3-4',
            number: '16.12',
            title: String.raw`Deriving the Fluctuation–Dissipation Formula $\langle (\Delta E)^2 \rangle = k_B T^2 C_V$`,
            difficulty: 'Derivation',
            promptTex: String.raw`Directly differentiate $\langle E \rangle = \dfrac{1}{Z}\sum_i E_i e^{-\beta E_i}$ with respect to $\beta = \dfrac{1}{k_B T}$ to prove $\langle (\Delta E)^2 \rangle = \dfrac{\partial^2 \ln Z}{\partial \beta^2} = k_B T^2 C_V$, and show why thermodynamic stability requires $C_V \ge 0$.`,
            hintTex: String.raw`Apply the quotient rule to $\dfrac{\partial}{\partial \beta}\left(\dfrac{\sum E_i e^{-\beta E_i}}{Z}\right)$ and convert $\dfrac{\partial}{\partial \beta} = -k_B T^2 \dfrac{\partial}{\partial T}$.`,
            solutionTex: String.raw`Notice $-\dfrac{\partial \ln Z}{\partial \beta} = \dfrac{\sum_i E_i e^{-\beta E_i}}{Z} = \langle E \rangle$. Differentiating again with respect to $\beta$:
$$\dfrac{\partial^2 \ln Z}{\partial \beta^2} = -\dfrac{\partial \langle E \rangle}{\partial \beta} = \dfrac{\sum_i E_i^2 e^{-\beta E_i}}{Z} - \left(\dfrac{\sum_i E_i e^{-\beta E_i}}{Z}\right)\left(-\dfrac{1}{Z}\dfrac{\partial Z}{\partial \beta}\right) = \langle E^2 \rangle - \langle E \rangle^2 = \langle (\Delta E)^2 \rangle.$$
Since $\beta = (k_B T)^{-1} \implies \dfrac{d\beta}{dT} = -\dfrac{1}{k_B T^2}$, the chain rule yields:
$$C_V = \dfrac{\partial \langle E \rangle}{\partial T} = \dfrac{d\beta}{dT}\dfrac{\partial \langle E \rangle}{\partial \beta} = \dfrac{1}{k_B T^2}\langle (\Delta E)^2 \rangle \ge 0.$$
Because variance is strictly nonnegative, canonical equilibrium automatically guarantees positive heat capacity $C_V \ge 0$!`,
          },
        ],
        formulaSheet: [
          {
            name: 'Chebyshev Inequality & Weak LLN',
            formulaTex: String.raw`P(|X - \mu| \ge \varepsilon) \le \dfrac{\sigma^2}{\varepsilon^2}, \qquad P(|\bar{X}_N - \mu| \ge \varepsilon) \le \dfrac{\sigma^2}{N\varepsilon^2}`,
            conditionNote: String.raw`Distribution-free bound for finite-variance variables`,
          },
          {
            name: 'Central Limit Theorem',
            formulaTex: String.raw`\dfrac{\sum_{i=1}^N (X_i - \mu)}{\sigma\sqrt{N}} \xrightarrow[N\to\infty]{d} \mathcal{N}(0, 1), \qquad \dfrac{\sigma_{S_N}}{\langle S_N \rangle} \propto \dfrac{1}{\sqrt{N}}`,
            conditionNote: String.raw`Universal for i.i.d. sums with $0 < \sigma^2 < \infty$`,
          },
          {
            name: 'Canonical Boltzmann & Fluctuations',
            formulaTex: String.raw`p_i = \dfrac{e^{-\beta E_i}}{Z}, \qquad \langle E \rangle = -\partial_\beta\ln Z, \qquad \langle (\Delta E)^2 \rangle = \partial_\beta^2\ln Z = k_B T^2 C_V`,
            conditionNote: String.raw`Exact MaxEnt solution for fixed mean energy`,
          },
        ],
        commonMistakes: [
          String.raw`Applying the CLT to infinite-variance distributions (such as the Lorentzian/Cauchy line shape, where averages $\bar{X}_N$ retain the exact same Lorentzian width instead of narrowing as $1/\sqrt{N}$!).`,
          String.raw`Evaluating $C_V$ as $\partial \langle E \rangle / \partial \beta$ without the chain-rule factor $\dfrac{d\beta}{dT} = -\dfrac{1}{k_B T^2}$.`,
          String.raw`Confusing the width of *one* draw ($\sigma$) with the width of the *sample mean* of $N$ draws ($\sigma/\sqrt{N}$).`,
        ],
      },
      {
        id: '16-4',
        chapterNumber: 16,
        sectionCode: '16.4',
        title: 'Experimental Error Propagation, Maximum Likelihood, and Least-Squares Regression',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['3-2', '3-3', '5-1', '16-2'],
        chemistryConnections: [
          {
            pageId: 'spectrophotometry',
            label: 'Beer–Lambert Linear Regression & Uncertainty',
            context: 'Extracting molar absorptivity slope, intercept, and parameter standard errors from calibration data.',
          },
          {
            pageId: 'calorimetry',
            label: 'Error Propagation in Calorimetry & Constants',
            context: 'Combining mass, temperature, and electrical uncertainties into reliable reported confidence intervals.',
          },
        ],
        learningObjectives: [
          String.raw`Compute unbiased sample variance $s^2$ (with Bessel's $N-1$ correction) and standard error of the mean $\sigma_{\bar{x}} = s/\sqrt{N}$.`,
          String.raw`Propagate random uncertainties through arbitrary multivariable formulas $f(x_1, \dots, x_m)$ using partial derivatives and covariances.`,
          String.raw`Derive Maximum Likelihood Estimators (MLEs) and connect Gaussian likelihood maximization directly to weighted $\chi^2$ minimization.`,
          String.raw`Perform Ordinary and Weighted Least-Squares linear regression ($y = mx + b$) and compute exact slope/intercept standard errors $\sigma_m, \sigma_b$ and reduced $\chi_\nu^2$.`,
        ],
        overviewTex: String.raw`Every quantitative experiment balances finite sampling precision against parameter estimation. Reporting $T_m = 373.15 \pm 0.08\text{ K}$ or fitting Beer–Lambert absorbance $A = \varepsilon \ell c$ relies on two core mathematical tools: **Gaussian error propagation** (linearizing $f(\mathbf{x})$ via its Taylor gradient) and **Maximum Likelihood / Least-Squares estimation**.

Maximizing the joint Gaussian probability of $N$ noisy observations proves to be mathematically identical to minimizing the weighted sum of squared residuals $\chi^2$, yielding exact analytical formulas not only for the best-fit slope $m$ and intercept $b$, but also for their parameter uncertainties $\sigma_m$ and $\sigma_b$.`,
        lectureBlocks: [
          {
            id: '16-4-bessel-propagation',
            heading: "Bessel's Correction, Standard Error, and Multivariate Error Propagation",
            bodyTex: String.raw`Given $N$ independent measurements $x_1, \dots, x_N$ from a population with true mean $\mu$ and variance $\sigma^2$, the sample mean $\bar{x} = \dfrac{1}{N}\sum_{i=1}^N x_i$ has variance $\sigma_{\bar{x}}^2 = \dfrac{\sigma^2}{N}$. Because residuals $x_i - \bar{x}$ satisfy one linear constraint $\sum (x_i - \bar{x}) = 0$, only $N - 1$ degrees of freedom remain, requiring **Bessel's correction** for an unbiased variance estimator:
$$s^2 = \dfrac{1}{N - 1}\sum_{i=1}^{N} (x_i - \bar{x})^2 \quad \bigl(\langle s^2 \rangle = \sigma^2\bigr), \qquad s_{\bar{x}} = \dfrac{s}{\sqrt{N}}.$$

For a derived quantity $f(x_1, \dots, x_m)$ evaluated at $\bar{\mathbf{x}}$, Taylor expansion $\Delta f \approx \sum_i \dfrac{\partial f}{\partial x_i}\Delta x_i$ yields the **General Error Propagation Law**:
$$\sigma_f^2 \approx \sum_{i=1}^{m} \left(\dfrac{\partial f}{\partial x_i}\right)^2 \sigma_i^2 + 2\sum_{1 \le i < j \le m} \dfrac{\partial f}{\partial x_i}\dfrac{\partial f}{\partial x_j}\operatorname{Cov}(x_i, x_j).$$
When inputs are uncorrelated ($\operatorname{Cov} = 0$):
1. **Linear Combinations** ($f = a x \pm b y$): $\sigma_f = \sqrt{a^2\sigma_x^2 + b^2\sigma_y^2}$ (absolute errors add in quadrature).
2. **Products, Quotients, & Powers** ($f = c\,x^\alpha y^\beta$): $\dfrac{\sigma_f}{|f|} = \sqrt{\left(\alpha\dfrac{\sigma_x}{x}\right)^2 + \left(\beta\dfrac{\sigma_y}{y}\right)^2}$ (relative errors add in quadrature!).`,
          },
          {
            id: '16-4-mle-chisquare',
            heading: String.raw`Maximum Likelihood Estimation (MLE) and Weighted $\chi^2$`,
            bodyTex: String.raw`Suppose measurements $y_i$ ($i = 1, \dots, N$) obey $y_i = y(x_i; \boldsymbol{\theta}) + \epsilon_i$ with independent Gaussian noise $\epsilon_i \sim \mathcal{N}(0, \sigma_i^2)$. The joint probability density (**likelihood**) of the dataset as a function of unknown parameters $\boldsymbol{\theta}$ is
$$L(\boldsymbol{\theta}) = \prod_{i=1}^{N} \dfrac{1}{\sqrt{2\pi\sigma_i^2}}\exp\!\left[-\dfrac{\bigl(y_i - y(x_i; \boldsymbol{\theta})\bigr)^2}{2\sigma_i^2}\right].$$
Maximizing $\ln L(\boldsymbol{\theta})$ is *identical* to minimizing the **chi-square statistic**:
$$\chi^2(\boldsymbol{\theta}) = \sum_{i=1}^{N} \dfrac{\bigl(y_i - y(x_i; \boldsymbol{\theta})\bigr)^2}{\sigma_i^2}, \qquad \chi_\nu^2 = \dfrac{\chi^2}{\nu} \quad (\nu = N - p).$$
A good fit with $p$ fitted parameters yields a **reduced chi-square** $\chi_\nu^2 \approx 1$; $\chi_\nu^2 \gg 1$ signals either an inadequate physical model or underestimated errors, while $\chi_\nu^2 \ll 1$ suggests overestimated measurement error bars.`,
          },
          {
            id: '16-4-linear-regression',
            heading: 'Ordinary & Weighted Least-Squares Linear Regression ($y = mx + b$)',
            bodyTex: String.raw`Setting $\dfrac{\partial \chi^2}{\partial m} = 0$ and $\dfrac{\partial \chi^2}{\partial b} = 0$ for the linear model $y = m x + b$ with weights $w_i = 1/\sigma_i^2$ (or uniform $w_i = 1$ for Ordinary Least Squares, OLS) yields a $2 \times 2$ normal linear system (§ 3.2).

\begin{theorem}[OLS Linear Fit and Parameter Uncertainties]
With uniform measurement variance $s_y^2 = \dfrac{1}{N - 2}\sum_{i=1}^N (y_i - \hat{m}x_i - \hat{b})^2$ and $S_{xx} = \sum_{i=1}^N (x_i - \bar{x})^2$, $S_{xy} = \sum_{i=1}^N (x_i - \bar{x})(y_i - \bar{y})$:
$$\hat{m} = \dfrac{S_{xy}}{S_{xx}}, \qquad \hat{b} = \bar{y} - \hat{m}\bar{x}, \qquad \sigma_m = \dfrac{s_y}{\sqrt{S_{xx}}}, \qquad \sigma_b = s_y\sqrt{\dfrac{1}{N} + \dfrac{\bar{x}^2}{S_{xx}}}.$$
Notice the best-fit line always passes through the centroid $(\bar{x}, \bar{y})$, and parameter precision improves as the spread $S_{xx}$ increases!
\end{theorem}`,
          },
        ],
        visualId: 'prob-regression-errors',
        workedExamples: [
          {
            id: 'ex-16-4-1',
            number: 'Example 16.4.1',
            title: String.raw`Multivariate Error Propagation in Ideal-Gas Pressure`,
            promptTex: String.raw`Pressure is calculated from $P = \dfrac{n R T}{V}$ ($R$ exact) using independent measurements $n = 2.00 \pm 0.02\text{ mol}$, $T = 300.0 \pm 1.5\text{ K}$, and $V = 10.00 \pm 0.15\text{ L}$. Find the fractional uncertainty $\sigma_P / P$ and the absolute uncertainty $\sigma_P$ (take $P = 4.989\text{ bar}$).`,
            solutionTex: String.raw`\textbf{Step 1: Compute individual relative uncertainties.}
$$\dfrac{\sigma_n}{n} = \dfrac{0.02}{2.00} = 0.010 \;(1.0\%), \qquad \dfrac{\sigma_T}{T} = \dfrac{1.5}{300.0} = 0.005 \;(0.5\%), \qquad \dfrac{\sigma_V}{V} = \dfrac{0.15}{10.00} = 0.015 \;(1.5\%).$$

\textbf{Step 2: Combine in quadrature for $P = n^1 T^1 V^{-1} R$.}
Notice the negative exponent on $V$ squares to $+1$:
$$\dfrac{\sigma_P}{P} = \sqrt{\left(\dfrac{\sigma_n}{n}\right)^2 + \left(\dfrac{\sigma_T}{T}\right)^2 + \left(-\dfrac{\sigma_V}{V}\right)^2} = \sqrt{(0.010)^2 + (0.005)^2 + (0.015)^2} = \sqrt{0.000350} \approx 0.01871 \;(1.87\%).$$

\textbf{Step 3: Report final value with uncertainty.}
$\sigma_P = (0.01871)(4.989\text{ bar}) \approx 0.093\text{ bar}$, so $P = 4.99 \pm 0.09\text{ bar}$.`,
          },
          {
            id: 'ex-16-4-2',
            number: 'Example 16.4.2',
            title: String.raw`Maximum Likelihood Estimators for Gaussian Mean & Variance`,
            promptTex: String.raw`Given $N$ i.i.d. observations $x_1, \dots, x_N \sim \mathcal{N}(\mu, \sigma^2)$, maximize the log-likelihood $\ln L(\mu, \sigma^2)$ to find $\hat{\mu}_{\text{MLE}}$ and $\hat{\sigma}^2_{\text{MLE}}$, and explain why $\hat{\sigma}^2_{\text{MLE}}$ is slightly biased downward relative to $s^2$.`,
            solutionTex: String.raw`\textbf{Step 1: Write the log-likelihood.}
$$\ln L(\mu, \sigma^2) = -\dfrac{N}{2}\ln(2\pi) - \dfrac{N}{2}\ln(\sigma^2) - \dfrac{1}{2\sigma^2}\sum_{i=1}^{N}(x_i - \mu)^2.$$

\textbf{Step 2: Set partial derivatives with respect to $\mu$ and $\sigma^2$ to zero.}
$$\dfrac{\partial \ln L}{\partial \mu} = \dfrac{1}{\sigma^2}\sum_{i=1}^N (x_i - \mu) = 0 \implies \hat{\mu}_{\text{MLE}} = \dfrac{1}{N}\sum_{i=1}^N x_i = \bar{x}.$$
$$\dfrac{\partial \ln L}{\partial (\sigma^2)} = -\dfrac{N}{2\sigma^2} + \dfrac{1}{2(\sigma^2)^2}\sum_{i=1}^N (x_i - \bar{x})^2 = 0 \implies \hat{\sigma}^2_{\text{MLE}} = \dfrac{1}{N}\sum_{i=1}^N (x_i - \bar{x})^2.$$
Because $\langle \hat{\sigma}^2_{\text{MLE}} \rangle = \dfrac{N - 1}{N}\sigma^2 < \sigma^2$, multiplying by $\dfrac{N}{N - 1}$ gives Bessel's unbiased estimator $s^2$.`,
          },
          {
            id: 'ex-16-4-3',
            number: 'Example 16.4.3',
            title: String.raw`Beer–Lambert OLS Calibration Line and Slope Uncertainty`,
            promptTex: String.raw`Fit $y = m x + b$ by OLS to the five absorbance measurements $(x_i, y_i) = (1, 0.21), (2, 0.39), (3, 0.62), (4, 0.78), (5, 1.00)$, and compute the slope uncertainty $\sigma_m$ and intercept uncertainty $\sigma_b$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute centroids and centered sums of squares.}
Here $N = 5$, $\bar{x} = \dfrac{1+2+3+4+5}{5} = 3$, and $\bar{y} = \dfrac{0.21+0.39+0.62+0.78+1.00}{5} = 0.60$.
$$S_{xx} = (-2)^2 + (-1)^2 + 0 + 1^2 + 2^2 = 10,$$
$$S_{xy} = (-2)(-0.39) + (-1)(-0.21) + 0 + (1)(0.18) + (2)(0.40) = 0.78 + 0.21 + 0.18 + 0.80 = 1.97.$$

\textbf{Step 2: Compute $\hat{m}$, $\hat{b}$, and residual variance $s_y^2$.}
$$\hat{m} = \dfrac{1.97}{10} = 0.197, \qquad \hat{b} = 0.60 - (0.197)(3) = 0.009.$$
Residuals $r_i = y_i - (0.197x_i + 0.009)$ are $(+0.004, -0.013, +0.020, -0.017, +0.006)$, summing to $0$ with $\sum r_i^2 = 0.000910$:
$$s_y = \sqrt{\dfrac{0.000910}{5 - 2}} = \sqrt{0.00030333} \approx 0.01742.$$

\textbf{Step 3: Report parameter standard errors.}
$$\sigma_m = \dfrac{0.01742}{\sqrt{10}} \approx 0.0055, \qquad \sigma_b = 0.01742\sqrt{\dfrac{1}{5} + \dfrac{3^2}{10}} = 0.01742\sqrt{1.1} \approx 0.0183.$$
Thus $m = 0.197 \pm 0.006$ and $b = 0.009 \pm 0.018$ (consistent with zero intercept!).`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-16-4-1',
            number: '16.13',
            title: String.raw`Propagating Uncertainty Through the Arrhenius Exponential`,
            difficulty: 'Foundational',
            promptTex: String.raw`A rate constant obeys $k = A e^{-E_a / (R T)}$ with exact $A$ and $E_a/R = 6{,}000\text{ K}$. If temperature is measured as $T = 300.0 \pm 0.6\text{ K}$, compute the relative error $\sigma_k / k$.`,
            hintTex: String.raw`Differentiate $\ln k = \ln A - \dfrac{E_a}{R T}$ to relate $\dfrac{\sigma_k}{k} = \left|\dfrac{d\ln k}{dT}\right|\sigma_T$.`,
            solutionTex: String.raw`Taking the derivative of $\ln k$:
$$\dfrac{1}{k}\dfrac{dk}{dT} = \dfrac{E_a}{R T^2} \implies \dfrac{\sigma_k}{k} = \left(\dfrac{E_a}{R T^2}\right)\sigma_T = \dfrac{6{,}000}{(300.0)^2}(0.6) = \dfrac{6{,}000}{90{,}000}(0.6) = 0.040 \;(4.0\%).$$
Even a $0.2\%$ temperature error produces a $4.0\%$ rate-constant uncertainty because of the large activation energy $E_a / (RT) = 20$!`,
          },
          {
            id: 'prob-16-4-2',
            number: '16.14',
            title: String.raw`Effect of Input Correlation on Difference Uncertainty`,
            difficulty: 'Standard',
            promptTex: String.raw`Final and initial burette readings $V_2, V_1$ both have variance $\sigma^2$, and temperature drift induces positive covariance $\operatorname{Cov}(V_1, V_2) = \rho\sigma^2$ ($-1 \le \rho \le 1$). Compute the variance of the delivered volume $\Delta V = V_2 - V_1$ as a function of $\rho$, and evaluate for $\rho = 0$ vs $\rho = +0.8$.`,
            hintTex: String.raw`Use $\operatorname{Var}(V_2 - V_1) = \sigma_2^2 + \sigma_1^2 - 2\operatorname{Cov}(V_1, V_2)$.`,
            solutionTex: String.raw`Applying the bilinear variance formula with $(a, b) = (1, -1)$:
$$\operatorname{Var}(\Delta V) = \sigma^2 + \sigma^2 - 2\rho\sigma^2 = 2\sigma^2(1 - \rho).$$
For uncorrelated readings ($\rho = 0$), $\sigma_{\Delta V} = \sqrt{2}\,\sigma$. For positively correlated drift ($\rho = 0.8$), common-mode errors cancel in subtraction so $\sigma_{\Delta V} = \sqrt{0.4}\,\sigma \approx 0.632\,\sigma$!`,
          },
          {
            id: 'prob-16-4-3',
            number: '16.15',
            title: String.raw`Origin-Constrained Linear Fit ($y = m x$)`,
            difficulty: 'Standard',
            promptTex: String.raw`When physical law forces zero intercept ($y = m x$), minimize $S(m) = \sum_{i=1}^N w_i (y_i - m x_i)^2$ ($w_i = 1/\sigma_i^2$) to derive the exact weighted estimator $\hat{m}$ and its uncertainty $\sigma_m = \left(\sum w_i x_i^2\right)^{-1/2}$.`,
            hintTex: String.raw`Set $S'(m) = 0$ directly, and propagate $\sigma_m^2 = \sum_i \left(\dfrac{\partial \hat{m}}{\partial y_i}\right)^2 \sigma_i^2$.`,
            solutionTex: String.raw`Setting $\dfrac{dS}{dm} = -2\sum_{i=1}^N w_i x_i(y_i - m x_i) = 0$ immediately gives
$$\hat{m} = \dfrac{\sum_{i=1}^N w_i x_i y_i}{\sum_{i=1}^N w_i x_i^2}.$$
Because $\dfrac{\partial \hat{m}}{\partial y_i} = \dfrac{w_i x_i}{\sum_j w_j x_j^2}$ and $w_i \sigma_i^2 = 1$, error propagation gives
$$\sigma_m^2 = \sum_{i=1}^N \dfrac{w_i^2 x_i^2}{\left(\sum_j w_j x_j^2\right)^2}\,\sigma_i^2 = \dfrac{\sum_{i=1}^N w_i x_i^2}{\left(\sum_j w_j x_j^2\right)^2} = \dfrac{1}{\sum_{i=1}^N w_i x_i^2}.$$`,
          },
          {
            id: 'prob-16-4-4',
            number: '16.16',
            title: String.raw`Deriving Bessel's $N - 1$ Unbiased Variance Factor`,
            difficulty: 'Derivation',
            promptTex: String.raw`For i.i.d. variables $X_1, \dots, X_N$ with mean $\mu$ and variance $\sigma^2$, prove algebraically that $\left\langle \sum_{i=1}^N (X_i - \bar{X})^2 \right\rangle = (N - 1)\sigma^2$, establishing $\langle s^2 \rangle = \sigma^2$.`,
            hintTex: String.raw`Expand $\sum_{i=1}^N (X_i - \mu)^2 = \sum_{i=1}^N \bigl[(X_i - \bar{X}) + (\bar{X} - \mu)\bigr]^2$ and note the cross-term vanishes identically because $\sum_i (X_i - \bar{X}) = 0$!`,
            solutionTex: String.raw`Decomposing each deviation from $\mu$ as $(X_i - \bar{X}) + (\bar{X} - \mu)$:
$$\sum_{i=1}^N (X_i - \mu)^2 = \sum_{i=1}^N (X_i - \bar{X})^2 + 2(\bar{X} - \mu)\underbrace{\sum_{i=1}^N (X_i - \bar{X})}_{=\,0} + N(\bar{X} - \mu)^2.$$
Taking expectations of both sides, using $\langle (X_i - \mu)^2 \rangle = \sigma^2$ and $\langle (\bar{X} - \mu)^2 \rangle = \operatorname{Var}(\bar{X}) = \dfrac{\sigma^2}{N}$:
$$N\sigma^2 = \left\langle \sum_{i=1}^N (X_i - \bar{X})^2 \right\rangle + N\left(\dfrac{\sigma^2}{N}\right) \implies \left\langle \sum_{i=1}^N (X_i - \bar{X})^2 \right\rangle = (N - 1)\sigma^2.$$
Dividing by $N - 1$ yields $\langle s^2 \rangle = \sigma^2$ identically for every finite $N \ge 2$!`,
          },
        ],
        formulaSheet: [
          {
            name: 'Unbiased Sample Variance & Standard Error',
            formulaTex: String.raw`s^2 = \dfrac{1}{N - 1}\sum_{i=1}^{N} (x_i - \bar{x})^2, \qquad s_{\bar{x}} = \dfrac{s}{\sqrt{N}}`,
            conditionNote: String.raw`Bessel's $N - 1$ factor removes bias from estimating $\bar{x}$`,
          },
          {
            name: 'Multivariate Error Propagation',
            formulaTex: String.raw`\sigma_f^2 \approx \sum_{i=1}^{m} \left(\dfrac{\partial f}{\partial x_i}\right)^2\sigma_i^2 + 2\sum_{i<j}\dfrac{\partial f}{\partial x_i}\dfrac{\partial f}{\partial x_j}\operatorname{Cov}(x_i, x_j)`,
            conditionNote: String.raw`For $f = c\,x^\alpha y^\beta$ (uncorrelated): relative errors add in quadrature`,
          },
          {
            name: 'OLS Regression & Parameter Errors',
            formulaTex: String.raw`\hat{m} = \dfrac{S_{xy}}{S_{xx}},\quad \hat{b} = \bar{y} - \hat{m}\bar{x},\quad \sigma_m = \dfrac{s_y}{\sqrt{S_{xx}}},\quad \sigma_b = s_y\sqrt{\dfrac{1}{N} + \dfrac{\bar{x}^2}{S_{xx}}}`,
            conditionNote: String.raw`With $s_y^2 = \dfrac{1}{N - 2}\sum (y_i - \hat{m}x_i - \hat{b})^2$`,
          },
        ],
        commonMistakes: [
          String.raw`Adding uncertainties linearly ($\Delta f \approx |\partial_x f|\sigma_x + |\partial_y f|\sigma_y$) instead of in quadrature ($\sqrt{(\partial_x f\,\sigma_x)^2 + (\partial_y f\,\sigma_y)^2}$), which grossly overestimates random error.`,
          String.raw`Forgetting $\sigma_{\bar{x}} = s/\sqrt{N}$ vs single-measurement spread $s$: taking more repeats reduces the error on the *mean*, not the intrinsic spread $s$ of individual draws.`,
          String.raw`Dropping the covariance term $2(\partial_x f)(\partial_y f)\operatorname{Cov}(x,y)$ when fitted parameters ($m$ and $b$ in regression!) are strongly anticorrelated.`,
        ],
      },
    ],
  };

export default chapter;
