import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
    number: 2,
    title: 'Complex Numbers',
    subtitle: 'Argand geometry, Euler identity, roots of unity, and complex oscillatory representations.',
    sections: [
      {
        id: '2-1',
        chapterNumber: 2,
        sectionCode: '2.1',
        title: 'The Complex Plane, Modulus, and Conjugate Algebra',
        status: 'published',
        estimatedMinutes: 25,
        prerequisites: ['1-4'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Quantum Particle in a Box',
            context: 'Complex time-evolution phase factors and probability densities |psi|^2 = psi* psi.',
          },
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Complex spherical harmonics Y_l^m vs. real p_x and p_y linear combinations.',
          },
        ],
        learningObjectives: [
          String.raw`Operate fluently in rectangular form $z = x + iy$ and interpret complex addition as vector addition in the Argand plane.`,
          String.raw`Compute complex conjugates $z^*$ and moduli $|z| = \sqrt{z z^*}$, and rationalize complex quotients cleanly.`,
          String.raw`Convert between rectangular $(x, y)$ and polar $(r, \theta)$ coordinates while tracking the quadrant of $\arg z$.`,
          String.raw`Apply conjugate algebra and the triangle inequality to quantum superposition intensities $|\Psi|^2$.`,
        ],
        overviewTex: String.raw`Extending the real numbers by a single imaginary unit $i$ satisfying $i^2 = -1$ closes every polynomial equation and turns two-dimensional plane geometry into scalar algebra. In quantum chemistry, wavefunctions $\psi(\mathbf{r}, t)$ and scattering amplitudes are inherently complex, even though every measurable observable, such as electron probability density $\rho = |\psi|^2$, is real.

Mastering complex numbers begins with treating $z = x + i y$ simultaneously as a single algebraic number and as a point $(x, y)$ in the \textbf{Argand plane}, equipped with reflection symmetry across the real axis ($z \mapsto z^*$) and Euclidean distance from the origin ($|z|$).`,
        lectureBlocks: [
          {
            id: 'sec-2-1-argand',
            heading: '1. Rectangular Algebra and the Argand Plane',
            bodyTex: String.raw`A \textbf{complex number} $z \in \mathbb{C}$ is an expression of the form
$$z = x + i y, \qquad x, y \in \mathbb{R},$$
where $i^2 = -1$. We call $x = \operatorname{Re} z$ the \textbf{real part} and $y = \operatorname{Im} z$ the \textbf{imaginary part} (note that $\operatorname{Im} z$ is itself a \emph{real} number, without $i$).

\begin{definition}[Argand Geometry & Arithmetic]
Representing $z = x + i y$ by the point $(x, y)$ in the plane with horizontal real axis and vertical imaginary axis produces the \textbf{Argand plane}. For $z_1 = x_1 + i y_1$ and $z_2 = x_2 + i y_2$:
\begin{itemize}
  \item \textbf{Equality:} $z_1 = z_2 \iff x_1 = x_2 \text{ and } y_1 = y_2$.
  \item \textbf{Addition:} $z_1 + z_2 = (x_1 + x_2) + i(y_1 + y_2)$ (identical to 2D vector addition).
  \item \textbf{Multiplication:} Expand distributively using $i^2 = -1$:
  $$z_1 z_2 = (x_1 x_2 - y_1 y_2) + i(x_1 y_2 + y_1 x_2).$$
\end{itemize}
\end{definition}

Because $i^2 = -1$, powers of $i$ cycle with period $4$:
$$i^0 = 1, \quad i^1 = i, \quad i^2 = -1, \quad i^3 = -i, \quad i^4 = 1,$$
and multiplying by $i$ rotates any point $(x, y)$ counterclockwise by $90^\circ$ to $(-y, x)$. Moreover, $\dfrac{1}{i} = \dfrac{i}{i^2} = -i$.`,
          },
          {
            id: 'sec-2-1-conjugate',
            heading: '2. Complex Conjugation, Modulus, and Division',
            bodyTex: String.raw`The single most important symmetry operation on $\mathbb{C}$ is reflecting across the real axis ($y \mapsto -y$).

\begin{definition}[Complex Conjugate & Modulus]
For $z = x + i y$:
\begin{enumerate}
  \item The \textbf{complex conjugate} of $z$ (written $z^*$ in physics and chemistry, or $\bar{z}$ in pure mathematics) is
  $$z^* = x - i y.$$
  \item The \textbf{modulus} (or absolute value) of $z$ is the Euclidean distance from the origin:
  $$|z| = \sqrt{x^2 + y^2} \ge 0.$$
\end{enumerate}
\end{definition}

Multiplying any complex number by its conjugate destroys the cross term $+ixy - ixy$ and yields a strictly real, nonnegative square:
\begin{equation}
z z^* = (x + i y)(x - i y) = x^2 - i^2 y^2 = x^2 + y^2 = |z|^2.
\end{equation}
This immediately gives the algebraic recipe for dividing by a nonzero complex number $w$: multiply numerator and denominator by $w^*$ so the denominator becomes the real number $|w|^2$:
$$\dfrac{z}{w} = \dfrac{z w^*}{w w^*} = \dfrac{z w^*}{|w|^2}, \qquad w^{-1} = \dfrac{w^*}{|w|^2}.$$

\begin{theorem}[Conjugate and Modulus Identities]
For all $z, w \in \mathbb{C}$:
\begin{enumerate}
  \item $\operatorname{Re} z = \dfrac{z + z^*}{2}$ and $\operatorname{Im} z = \dfrac{z - z^*}{2i}$.
  \item Conjugation distributes over sums, products, and quotients: $(z + w)^* = z^* + w^*$, $(z w)^* = z^* w^*$, and $(z / w)^* = z^* / w^*$.
  \item Multiplicativity of modulus: $|z w| = |z|\,|w|$ and $\left|\dfrac{z}{w}\right| = \dfrac{|z|}{|w|}$.
  \item \textbf{Triangle Inequality:} $\big||z| - |w|\big| \le |z + w| \le |z| + |w|$.
\end{enumerate}
\end{theorem}

\begin{proof}[Proof of Multiplicativity and the Triangle Inequality]
Using $|u|^2 = u u^*$ and $(zw)^* = z^* w^*$:
$$|z w|^2 = (z w)(z w)^* = (z z^*)(w w^*) = |z|^2 |w|^2 \implies |z w| = |z|\,|w|.$$
Similarly, for the sum $z + w$:
\begin{align*}
|z + w|^2 &= (z + w)(z^* + w^*) \\
&= |z|^2 + |w|^2 + (z w^* + z^* w) \\
&= |z|^2 + |w|^2 + 2\operatorname{Re}(z w^*).
\end{align*}
Since $\operatorname{Re}(u) \le |u|$ for every complex number $u$, we have $2\operatorname{Re}(z w^*) \le 2|z w^*| = 2|z|\,|w|$, giving
$$|z + w|^2 \le |z|^2 + 2|z|\,|w| + |w|^2 = (|z| + |w|)^2.$$
Taking nonnegative square roots yields $|z + w| \le |z| + |w|$. Applying this to $z = (z + w) + (-w)$ gives the lower bound $\big||z| - |w|\big| \le |z + w|$.
\end{proof}

Notice how the cross term $2\operatorname{Re}(\psi_1^* \psi_2)$ in $|\psi_1 + \psi_2|^2$ is literally \textbf{quantum interference}: probabilities add linearly ($|\psi_1|^2 + |\psi_2|^2$) only when the two complex amplitudes are orthogonal or averaged over random phases.`,
          },
          {
            id: 'sec-2-1-polar',
            heading: '3. Polar Coordinates and the Principal Argument',
            bodyTex: String.raw`Instead of horizontal and vertical offsets $(x, y)$, we can locate any nonzero point $z \neq 0$ by its radial distance $r = |z| > 0$ and its counterclockwise angle $\theta$ from the positive real axis:

\begin{theorem}[Polar Form & Principal Argument]
Every nonzero complex number $z = x + i y$ can be written in \textbf{polar form} as
\begin{equation}
z = r(\cos\theta + i\sin\theta), \qquad r = |z| = \sqrt{x^2 + y^2},
\end{equation}
where $x = r\cos\theta$ and $y = r\sin\theta$. Because adding any integer multiple of $2\pi$ leaves $\cos\theta$ and $\sin\theta$ unchanged, the angle $\arg z = \theta + 2\pi k$ ($k \in \mathbb{Z}$) is multi-valued. Choosing the unique representative in $(-\pi, \pi]$ defines the \textbf{principal argument} $\operatorname{Arg} z \in (-\pi, \pi]$.
\end{theorem}

\textbf{Quadrant Warning:} Never blindly set $\theta = \arctan\!\left(\dfrac{y}{x}\right)$! The standard $\arctan$ function returns values only in $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ (Quadrants I and IV). When $x < 0$, the point lies in Quadrant II or III, so you must shift by $\pi$:
$$\operatorname{Arg}(x + i y) = \begin{cases} \arctan(y/x), & x > 0, \\ \arctan(y/x) + \pi, & x < 0,\; y \ge 0, \\ \arctan(y/x) - \pi, & x < 0,\; y < 0. \end{cases}$$`,
          },
        ],
        visualId: 'argand-conjugate-geometry',
        workedExamples: [
          {
            id: 'ex-2-1-1',
            number: 'Example 2.1.1',
            title: 'Rationalizing a Complex Quotient and Cycling Powers of i',
            promptTex: String.raw`Express $\displaystyle z = \dfrac{3 + 4i}{1 - 2i} + i^{27}$ in standard rectangular form $x + i y$, and find its modulus $|z|$.`,
            stepsNote: String.raw`Multiply numerator and denominator by the conjugate of $1 - 2i$, and reduce $27 \pmod 4$.`,
            solutionTex: String.raw`\textbf{Step 1: Rationalize the fraction.}
Multiply top and bottom by $(1 - 2i)^* = 1 + 2i$:
\begin{align*}
\dfrac{3 + 4i}{1 - 2i} &= \dfrac{(3 + 4i)(1 + 2i)}{(1 - 2i)(1 + 2i)} \\
&= \dfrac{3 + 6i + 4i + 8i^2}{1^2 + 2^2} = \dfrac{-5 + 10i}{5} = -1 + 2i.
\end{align*}

\textbf{Step 2: Reduce $i^{27}$.}
Divide $27$ by $4$: $27 = 4(6) + 3$, so
$$i^{27} = (i^4)^6 i^3 = (1)^6 (-i) = -i.$$

\textbf{Step 3: Combine and compute the modulus.}
Adding the two pieces gives
$$z = (-1 + 2i) + (-i) = -1 + i.$$
Its modulus is
$$|z| = \sqrt{(-1)^2 + 1^2} = \sqrt{2}.$$`,
          },
          {
            id: 'ex-2-1-2',
            number: 'Example 2.1.2',
            title: 'Quadrant-Safe Conversion from Rectangular to Polar Form',
            promptTex: String.raw`Find the modulus $r$ and principal argument $\theta = \operatorname{Arg} z \in (-\pi, \pi]$ for $\displaystyle z = -2\sqrt{3} - 2i$, and verify $z^*$ in polar form.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the modulus $r = |z|$.}
$$r = \sqrt{(-2\sqrt{3})^2 + (-2)^2} = \sqrt{12 + 4} = \sqrt{16} = 4.$$

\textbf{Step 2: Locate the quadrant before computing $\theta$.}
Both $x = -2\sqrt{3} < 0$ and $y = -2 < 0$, so $z$ lies in \textbf{Quadrant III}. The reference angle is
$$\arctan\!\left(\dfrac{y}{x}\right) = \arctan\!\left(\dfrac{-2}{-2\sqrt{3}}\right) = \arctan\!\left(\dfrac{1}{\sqrt{3}}\right) = \dfrac{\pi}{6},$$
which would falsely point into Quadrant I! Subtracting $\pi$ moves the angle into Quadrant III inside $(-\pi, \pi]$:
$$\theta = \dfrac{\pi}{6} - \pi = -\dfrac{5\pi}{6}.$$
Thus $z = 4\!\left[\cos\!\left(-\dfrac{5\pi}{6}\right) + i\sin\!\left(-\dfrac{5\pi}{6}\right)\right]$.

\textbf{Step 3: Conjugate in polar form.}
Because $(x, y) \mapsto (x, -y)$ negates the polar angle, $z^* = -2\sqrt{3} + 2i$ has the same radius $r = 4$ and principal argument $\operatorname{Arg}(z^*) = -\theta = +\dfrac{5\pi}{6}$ (Quadrant II).`,
          },
          {
            id: 'ex-2-1-3',
            number: 'Example 2.1.3',
            title: 'Physical Application: Complex Wavefunction Normalization & Interference',
            promptTex: String.raw`A normalized two-state quantum superposition has spatial wavefunction $\displaystyle \Psi(x) = c_1 \phi_1(x) + c_2 \phi_2(x)$ with complex amplitudes $\displaystyle c_1 = \dfrac{1 + i}{2}$ and $\displaystyle c_2 = \dfrac{1 - i}{\sqrt{2}}$, where $\phi_1, \phi_2$ are orthonormal real orbitals. Verify that $\displaystyle \int |\Psi(x)|^2\,dx \neq 1$, compute the true total norm, and write the normalized superposition.`,
            solutionTex: String.raw`\textbf{Step 1: Expand $|\Psi(x)|^2 = \Psi^*(x)\Psi(x)$.}
$$\int |\Psi|^2\,dx = |c_1|^2 \int \phi_1^2\,dx + |c_2|^2 \int \phi_2^2\,dx + 2\operatorname{Re}\!\left(c_1^* c_2 \int \phi_1 \phi_2\,dx\right).$$
Because $\phi_1$ and $\phi_2$ are orthonormal ($\int \phi_i \phi_j\,dx = \delta_{ij}$), the overlap integral vanishes, leaving $|c_1|^2 + |c_2|^2$.

\textbf{Step 2: Compute $|c_1|^2$ and $|c_2|^2$ using $c c^* = |c|^2$.}
\begin{align*}
|c_1|^2 &= \left(\dfrac{1 + i}{2}\right)\left(\dfrac{1 - i}{2}\right) = \dfrac{1 + 1}{4} = \dfrac{1}{2}, \\
|c_2|^2 &= \left(\dfrac{1 - i}{\sqrt{2}}\right)\left(\dfrac{1 + i}{\sqrt{2}}\right) = \dfrac{1 + 1}{2} = 1.
\end{align*}
Hence $|c_1|^2 + |c_2|^2 = \dfrac{1}{2} + 1 = \dfrac{3}{2} \neq 1$.

\textbf{Step 3: Rescale by $1/\sqrt{3/2} = \sqrt{2/3}$.}
The properly normalized wavefunction is
$$\Psi_{\text{norm}}(x) = \sqrt{\dfrac{2}{3}}\left(\dfrac{1 + i}{2}\,\phi_1(x) + \dfrac{1 - i}{\sqrt{2}}\,\phi_2(x)\right),$$
giving state probabilities $P_1 = \dfrac{1}{3}$ and $P_2 = \dfrac{2}{3}$ summing to $1$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-2-1-1',
            number: '2.1.1',
            title: 'Complex Quotient & Modulus Algebra',
            difficulty: 'Foundational',
            promptTex: String.raw`Simplify $\displaystyle z = \dfrac{(2 - i)^2}{3 + 4i}$ to $x + i y$ form and compute $|z|$ in two independent ways (directly from $x + i y$, and via the quotient modulus rule).`,
            hintTex: String.raw`Expand $(2 - i)^2$ first, then multiply numerator and denominator by $3 - 4i$. Check $\dfrac{|2 - i|^2}{|3 + 4i|}$.`,
            solutionTex: String.raw`First expand the numerator:
$$(2 - i)^2 = 4 - 4i + i^2 = 3 - 4i.$$
Now divide by $3 + 4i$ by multiplying top and bottom by $(3 + 4i)^* = 3 - 4i$:
\begin{align*}
z &= \dfrac{(3 - 4i)^2}{(3 + 4i)(3 - 4i)} \\
&= \dfrac{9 - 24i + 16i^2}{9 + 16} = \dfrac{-7 - 24i}{25} = -\dfrac{7}{25} - \dfrac{24}{25}i.
\end{align*}
Computing $|z|$ directly:
$$|z| = \sqrt{\left(-\dfrac{7}{25}\right)^2 + \left(-\dfrac{24}{25}\right)^2} = \dfrac{\sqrt{49 + 576}}{25} = \dfrac{25}{25} = 1.$$
Checking via modulus multiplicativity:
$$|z| = \dfrac{|2 - i|^2}{|3 + 4i|} = \dfrac{(\sqrt{4 + 1})^2}{\sqrt{9 + 16}} = \dfrac{5}{5} = 1.$$`,
          },
          {
            id: 'prob-2-1-2',
            number: '2.1.2',
            title: 'Solving a Linear Conjugate Equation',
            difficulty: 'Standard',
            promptTex: String.raw`Find all complex numbers $z = x + i y$ satisfying $\displaystyle z + 2 z^* = 6 - 3i$.`,
            hintTex: String.raw`Substitute $z = x + iy$ and $z^* = x - iy$, then equate real and imaginary parts separately.`,
            solutionTex: String.raw`Substitute $z = x + i y$ and $z^* = x - i y$:
$$(x + i y) + 2(x - i y) = 3x - i y = 6 - 3i.$$
Equating real and imaginary components independently gives
$$3x = 6 \implies x = 2, \qquad -y = -3 \implies y = 3.$$
Therefore the unique solution is $z = 2 + 3i$.`,
          },
          {
            id: 'prob-2-1-3',
            number: '2.1.3',
            title: 'Moduli and Principal Arguments of Quotients',
            difficulty: 'Standard',
            promptTex: String.raw`Let $z_1 = -1 + i$ and $z_2 = 1 - \sqrt{3}\,i$. Find $|z_1 z_2|$ and compute the rectangular form and principal argument of $\displaystyle \dfrac{z_1}{z_2}$.`,
            solutionTex: String.raw`\textbf{Step 1: Moduli.}
We have $|z_1| = \sqrt{(-1)^2 + 1^2} = \sqrt{2}$ and $|z_2| = \sqrt{1^2 + (-\sqrt{3})^2} = 2$. Hence
$$|z_1 z_2| = |z_1|\,|z_2| = 2\sqrt{2}.$$

\textbf{Step 2: Rectangular quotient.}
$$\dfrac{z_1}{z_2} = \dfrac{(-1 + i)(1 + \sqrt{3}\,i)}{1^2 + (\sqrt{3})^2} = \dfrac{(-1 - \sqrt{3}) + i(1 - \sqrt{3})}{4}.$$

\textbf{Step 3: Principal argument from polar angles.}
In Quadrant II, $\operatorname{Arg}(-1 + i) = \dfrac{3\pi}{4}$; in Quadrant IV, $\operatorname{Arg}(1 - \sqrt{3}\,i) = -\dfrac{\pi}{3}$. Subtracting angles (modulo $2\pi$ inside $(-\pi, \pi]$):
$$\theta = \dfrac{3\pi}{4} - \left(-\dfrac{\pi}{3}\right) = \dfrac{13\pi}{12} \equiv \dfrac{13\pi}{12} - 2\pi = -\dfrac{11\pi}{12} \in (-\pi, \pi].$$
Notice that both real and imaginary parts of $\dfrac{z_1}{z_2}$ are negative (Quadrant III), matching $-\dfrac{11\pi}{12}$!`,
          },
          {
            id: 'prob-2-1-4',
            number: '2.1.4',
            title: 'Parallelogram Law from Conjugate Algebra',
            difficulty: 'Derivation',
            promptTex: String.raw`Using only the identity $|u|^2 = u u^*$, prove the \textbf{Parallelogram Law}
$$\displaystyle |z + w|^2 + |z - w|^2 = 2\left(|z|^2 + |w|^2\right)$$
for all $z, w \in \mathbb{C}$, and state its geometric meaning in the Argand plane.`,
            solutionTex: String.raw`Expand both squared moduli using $|u|^2 = u u^*$:
\begin{align*}
|z + w|^2 &= (z + w)(z^* + w^*) = |z|^2 + |w|^2 + z w^* + z^* w, \\
|z - w|^2 &= (z - w)(z^* - w^*) = |z|^2 + |w|^2 - z w^* - z^* w.
\end{align*}
Adding the two equations cancels the cross terms $\pm(z w^* + z^* w)$ identically:
$$|z + w|^2 + |z - w|^2 = 2\left(|z|^2 + |w|^2\right).$$
Geometrically, $z + w$ and $z - w$ are the two diagonals of the parallelogram spanned by the vectors $z$ and $w$ in the Argand plane, so the sum of the squares of the diagonals equals the sum of the squares of all four sides.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Real & Imaginary Parts',
            formulaTex: String.raw`\displaystyle \operatorname{Re} z = \dfrac{z + z^*}{2}, \quad \operatorname{Im} z = \dfrac{z - z^*}{2i}`,
            conditionNote: String.raw`Extracts rectangular components from $z = x + i y$ and $z^* = x - i y$`,
          },
          {
            name: 'Modulus & Reciprocal',
            formulaTex: String.raw`\displaystyle |z|^2 = z z^* = x^2 + y^2, \quad z^{-1} = \dfrac{z^*}{|z|^2}`,
            conditionNote: String.raw`Reciprocal defined for all $z \neq 0$`,
          },
          {
            name: 'Multiplicativity of Modulus',
            formulaTex: String.raw`\displaystyle |z w| = |z|\,|w|, \quad \left|\dfrac{z}{w}\right| = \dfrac{|z|}{|w|}`,
            conditionNote: String.raw`Quotient requires $w \neq 0$`,
          },
          {
            name: 'Triangle Inequality',
            formulaTex: String.raw`\displaystyle \big||z| - |w|\big| \le |z + w| \le |z| + |w|`,
            conditionNote: String.raw`Upper equality holds when $z$ and $w$ share the same ray`,
          },
          {
            name: 'Polar Representation',
            formulaTex: String.raw`\displaystyle z = r(\cos\theta + i\sin\theta), \quad r = \sqrt{x^2 + y^2}`,
            conditionNote: String.raw`Principal argument $\operatorname{Arg} z \in (-\pi, \pi]$ requires quadrant check`,
          },
        ],
        commonMistakes: [
          String.raw`Writing $|z|^2 = z^2$ instead of $z z^*$; remember $(x + i y)^2 = x^2 - y^2 + 2i x y$ is generally complex, whereas $z z^* = x^2 + y^2$ is real.`,
          String.raw`Evaluating $\arg(x + i y)$ blindly as $\arctan(y/x)$ when $x < 0$ (Quadrants II and III), which misses a $\pm\pi$ half-turn.`,
          String.raw`Applying the real square-root identity $\sqrt{ab} = \sqrt{a}\sqrt{b}$ to negative numbers (which would falsely give $-1 = i^2 = \sqrt{-1}\sqrt{-1} = \sqrt{1} = 1$).`,
          String.raw`Forgetting to conjugate complex scalar coefficients when taking $(c_1 \psi_1 + c_2 \psi_2)^* = c_1^* \psi_1^* + c_2^* \psi_2^*$.`,
        ],
      },
      {
        id: '2-2',
        chapterNumber: 2,
        sectionCode: '2.2',
        title: "Euler's Formula, De Moivre's Theorem, and Roots of Unity",
        status: 'published',
        estimatedMinutes: 30,
        prerequisites: ['2-1', '1-4'],
        chemistryConnections: [
          {
            pageId: 'huckel-mo',
            label: 'Hückel MO Solver',
            context: 'Frost circles and cyclic polyene energy levels derived from n-th roots of unity.',
          },
          {
            pageId: 'particle-box',
            label: 'Quantum Particle in a Box',
            context: 'Traveling exponential waves exp(+-ikx) vs. standing-wave sine/cosine eigenfunctions.',
          },
        ],
        learningObjectives: [
          String.raw`Prove Euler's formula $e^{i\theta} = \cos\theta + i\sin\theta$ directly from Maclaurin power series.`,
          String.raw`Multiply, divide, and exponentiate complex numbers using $z = r e^{i\theta}$ and De Moivre's Theorem.`,
          String.raw`Use Euler's inverse formulas for $\cos\theta$ and $\sin\theta$ to derive trigonometric and power-reduction identities.`,
          String.raw`Compute all $n$ distinct complex $n$-th roots and relate the $n$-th roots of unity to cyclic Hückel $\pi$-systems.`,
        ],
        overviewTex: String.raw`In § 1.4 we saw that $e^x$, $\sin x$, and $\cos x$ converge for all real $x$ via Maclaurin series. Substituting a pure imaginary exponent $i\theta$ into the exponential series unites trigonometry and exponentials into one compact relation: \textbf{Euler's formula}, $e^{i\theta} = \cos\theta + i\sin\theta$.

This identity converts planar rotation into ordinary exponent arithmetic. Multiplying two complex numbers adds their angles, raising to a power scales the angle, and solving $z^n = 1$ yields a regular $n$-gon on the unit circle whose projections directly generate Hückel molecular orbital energies for cyclic conjugated molecules.`,
        lectureBlocks: [
          {
            id: 'sec-2-2-euler',
            heading: "1. Maclaurin Derivation of Euler's Formula",
            bodyTex: String.raw`Because the power series $\sum_{n=0}^{\infty} \dfrac{w^n}{n!}$ converges absolutely for every complex number $w \in \mathbb{C}$, we can rearrange its even and odd terms safely (by § 1.3) to define the complex exponential $e^w$:

\begin{theorem}[Euler's Formula]
For every real angle $\theta \in \mathbb{R}$,
\begin{equation}
e^{i\theta} = \cos\theta + i\sin\theta.
\end{equation}
In particular, $|e^{i\theta}| = \sqrt{\cos^2\theta + \sin^2\theta} = 1$, so $e^{i\theta}$ traces the unit circle as $\theta$ varies, and setting $\theta = \pi$ gives $e^{i\pi} + 1 = 0$.
\end{theorem}

\begin{proof}
Substitute $w = i\theta$ into the Maclaurin series $e^w = \sum_{n=0}^{\infty} \dfrac{w^n}{n!}$:
$$e^{i\theta} = 1 + i\theta + \dfrac{(i\theta)^2}{2!} + \dfrac{(i\theta)^3}{3!} + \dfrac{(i\theta)^4}{4!} + \dfrac{(i\theta)^5}{5!} + \cdots.$$
Evaluate $i^n$ ($i^2 = -1$, $i^3 = -i$, $i^4 = 1$, $i^5 = i$) and group the purely real even terms and purely imaginary odd terms (valid by absolute convergence):
\begin{align*}
e^{i\theta} &= \left(1 - \dfrac{\theta^2}{2!} + \dfrac{\theta^4}{4!} - \cdots\right) + i\left(\theta - \dfrac{\theta^3}{3!} + \dfrac{\theta^5}{5!} - \cdots\right) \\
&= \cos\theta + i\sin\theta.
\end{align*}
\end{proof}

Replacing $\theta$ with $-\theta$ gives the conjugate identity $e^{-i\theta} = \cos\theta - i\sin\theta$. Adding and subtracting these two equations yields \textbf{Euler's inverse formulas} for cosine and sine:
\begin{equation}
\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}.
\end{equation}
For a general complex number $z = x + i y$, Euler's formula extends directly to $e^{x + iy} = e^x(\cos y + i\sin y)$, which has modulus $|e^z| = e^x$ and argument $y$.`,
          },
          {
            id: 'sec-2-2-demoivre',
            heading: "2. Exponential Arithmetic and De Moivre's Theorem",
            bodyTex: String.raw`Combining polar coordinates (§ 2.1) with Euler's formula expresses every nonzero $z \in \mathbb{C}$ in \textbf{exponential form}:
$$z = r e^{i\theta}, \qquad r = |z|, \quad \theta = \arg z.$$
Products and quotients simplify immediately using $e^{i\theta_1} e^{i\theta_2} = e^{i(\theta_1 + \theta_2)}$:
$$z_1 z_2 = (r_1 r_2)\, e^{i(\theta_1 + \theta_2)}, \qquad \dfrac{z_1}{z_2} = \dfrac{r_1}{r_2}\, e^{i(\theta_1 - \theta_2)}, \qquad z^* = r e^{-i\theta}.$$
Applying the power law $(e^{i\theta})^n = e^{i n \theta}$ to unit-circle points yields:

\begin{theorem}[De Moivre's Theorem]
For every real angle $\theta$ and every integer $n \in \mathbb{Z}$,
\begin{equation}
(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta).
\end{equation}
More generally, $(r e^{i\theta})^n = r^n e^{i n \theta} = r^n\big(\cos(n\theta) + i\sin(n\theta)\big)$.
\end{theorem}

De Moivre's Theorem turns two tedious problems into one-line algebra:
\begin{itemize}
  \item \textbf{Multiple-angle identities:} Expand $(\cos\theta + i\sin\theta)^n$ by the Binomial Theorem and equate real and imaginary parts with $\cos(n\theta) + i\sin(n\theta)$.
  \item \textbf{Power reduction for integrals:} Expand $\cos^n\theta = \left(\dfrac{e^{i\theta} + e^{-i\theta}}{2}\right)^n$ and pair $e^{ik\theta} + e^{-ik\theta} = 2\cos(k\theta)$ to linearize trigonometric powers before integrating.
\end{itemize}`,
          },
          {
            id: 'sec-2-2-roots',
            heading: '3. $n$-th Roots of Unity and Hückel Frost Circles',
            bodyTex: String.raw`Because $e^{i\phi} = e^{i(\phi + 2\pi k)}$ for every integer $k$, solving $z^n = w$ in $\mathbb{C}$ produces $n$ distinct solutions rather than just one.

\begin{theorem}[Distinct Complex $n$-th Roots]
Let $w = R e^{i\phi}$ be a nonzero complex number ($R > 0$) and $n \ge 1$ an integer. The equation $z^n = w$ has \textbf{exactly $n$ distinct complex solutions}:
\begin{equation}
z_k = R^{1/n} \exp\!\left(i\,\dfrac{\phi + 2\pi k}{n}\right), \qquad k = 0, 1, \dots, n - 1,
\end{equation}
where $R^{1/n}$ denotes the unique positive real $n$-th root of $R$. Geometrically, these $n$ roots form the vertices of a regular $n$-gon inscribed on the circle $|z| = R^{1/n}$.
\end{theorem}

\begin{proof}
Write an unknown solution as $z = r e^{i\theta}$ with $r > 0$. Then $z^n = r^n e^{i n\theta} = R e^{i\phi}$. Equating moduli forces $r^n = R \implies r = R^{1/n}$. Equating angles modulo $2\pi$ gives
$$n\theta = \phi + 2\pi k \implies \theta_k = \dfrac{\phi + 2\pi k}{n}, \qquad k \in \mathbb{Z}.$$
For $k = 0, 1, \dots, n - 1$, the angles $\theta_k$ increase by $\dfrac{2\pi}{n}$ and lie within a single interval of width $2\pi$, so all $n$ points are distinct; any $k' = k + q n$ shifts $\theta_k$ by $2\pi q$ and repeats the same point.
\end{proof}

When $w = 1$ ($R = 1$, $\phi = 0$), the $n$ solutions to $z^n = 1$ are the \textbf{$n$-th roots of unity}:
$$\omega_k = e^{2\pi i k / n}, \qquad k = 0, 1, \dots, n - 1.$$
Writing $\omega = e^{2\pi i / n}$, the roots are $1, \omega, \omega^2, \dots, \omega^{n-1}$. For $n \ge 2$, the finite geometric sum (§ 1.1) with $\omega^n = 1$ and $\omega \neq 1$ gives
$$\sum_{k=0}^{n-1} \omega^k = \dfrac{1 - \omega^n}{1 - \omega} = 0,$$
meaning the centroid of any regular $n$-gon centered at the origin vanishes identically.

\begin{remark}[Frost Circles in Cyclic Conjugated Molecules]
In Hückel molecular orbital theory for a regular $n$-membered cyclic polyene (such as benzene, $n = 6$, or the cyclopentadienyl anion, $n = 5$), cyclic boundary conditions force the molecular orbital phase factor around the ring to be an $n$-th root of unity $\omega_k = e^{2\pi i k / n}$. Taking the real part gives the exact orbital energies:
$$\varepsilon_k = \alpha + 2\beta \operatorname{Re}\!\left(e^{2\pi i k / n}\right) = \alpha + 2\beta \cos\!\left(\dfrac{2\pi k}{n}\right), \qquad k = 0, 1, \dots, n - 1.$$
That is why Frost's mnemonic works: inscribing a vertex-down regular $n$-gon inside a circle of radius $2|\beta|$ directly plots $\operatorname{Re}(e^{2\pi i k / n})$ (rotated so $\beta < 0$ places the $k = 0$ totally symmetric MO lowest in energy)!
\end{remark}`,
          },
        ],
        visualId: 'euler-roots-unity',
        workedExamples: [
          {
            id: 'ex-2-2-1',
            number: 'Example 2.2.1',
            title: 'High Powers and Quotients via Exponential Form',
            promptTex: String.raw`Evaluate $\displaystyle z = \dfrac{(1 + i\sqrt{3})^6}{(-1 + i)^4}$ in both exponential and rectangular form.`,
            stepsNote: String.raw`Convert numerator and denominator bases to $r e^{i\theta}$ first, then apply exponent laws.`,
            solutionTex: String.raw`\textbf{Step 1: Write each base in exponential form.}
For $w_1 = 1 + i\sqrt{3}$ (Quadrant I):
$$r_1 = \sqrt{1 + 3} = 2, \qquad \theta_1 = \arctan(\sqrt{3}) = \dfrac{\pi}{3} \implies w_1 = 2 e^{i\pi/3}.$$
For $w_2 = -1 + i$ (Quadrant II):
$$r_2 = \sqrt{1 + 1} = \sqrt{2}, \qquad \theta_2 = \dfrac{3\pi}{4} \implies w_2 = \sqrt{2}\,e^{3\pi i / 4}.$$

\textbf{Step 2: Apply De Moivre's power laws.}
\begin{align*}
w_1^6 &= 2^6 e^{6(i\pi/3)} = 64 e^{2\pi i} = 64, \\
w_2^4 &= (\sqrt{2})^4 e^{4(3\pi i / 4)} = 4 e^{3\pi i} = 4(-1) = -4.
\end{align*}

\textbf{Step 3: Divide.}
$$z = \dfrac{64}{-4} = -16 = 16 e^{i\pi}.$$`,
          },
          {
            id: 'ex-2-2-2',
            number: 'Example 2.2.2',
            title: 'Linearizing Trigonometric Powers with Euler Inverse Formulas',
            promptTex: String.raw`Use $\displaystyle \cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$ to rewrite $\cos^3\theta$ as a sum of first-power cosines, and evaluate $\displaystyle \int_0^{\pi/2} \cos^3\theta\,d\theta$.`,
            solutionTex: String.raw`\textbf{Step 1: Expand $\cos^3\theta$ algebraically.}
\begin{align*}
\cos^3\theta &= \left(\dfrac{e^{i\theta} + e^{-i\theta}}{2}\right)^3 \\
&= \dfrac{1}{8}\left(e^{3i\theta} + 3 e^{2i\theta} e^{-i\theta} + 3 e^{i\theta} e^{-2i\theta} + e^{-3i\theta}\right) \\
&= \dfrac{1}{8}\left[(e^{3i\theta} + e^{-3i\theta}) + 3(e^{i\theta} + e^{-i\theta})\right].
\end{align*}

\textbf{Step 2: Convert exponential pairs back to cosines.}
Using $e^{ik\theta} + e^{-ik\theta} = 2\cos(k\theta)$:
$$\cos^3\theta = \dfrac{1}{8}\big(2\cos(3\theta) + 6\cos\theta\big) = \dfrac{1}{4}\cos(3\theta) + \dfrac{3}{4}\cos\theta.$$

\textbf{Step 3: Integrate trivially.}
\begin{align*}
\int_0^{\pi/2} \cos^3\theta\,d\theta &= \left[\dfrac{\sin(3\theta)}{12} + \dfrac{3\sin\theta}{4}\right]_0^{\pi/2} \\
&= -\dfrac{1}{12} + \dfrac{3}{4} = \dfrac{2}{3}.
\end{align*}`,
          },
          {
            id: 'ex-2-2-3',
            number: 'Example 2.2.3',
            title: 'Finding All Cube Roots of -8i and Plotting Hückel Benzene MOs',
            promptTex: String.raw`Find all three distinct complex roots of $\displaystyle z^3 = -8i$ in both polar and rectangular form.`,
            solutionTex: String.raw`\textbf{Step 1: Write $-8i$ in exponential form.}
The point $(0, -8)$ lies on the negative imaginary axis, so $R = 8$ and $\phi = -\dfrac{\pi}{2}$:
$$z^3 = 8 \exp\!\left(i\left(-\dfrac{\pi}{2} + 2\pi k\right)\right), \qquad k = 0, 1, 2.$$

\textbf{Step 2: Take the cube root of modulus and divide the phase by $3$.}
Since $8^{1/3} = 2$:
$$z_k = 2 \exp\!\left(i\left(-\dfrac{\pi}{6} + \dfrac{2\pi k}{3}\right)\right), \qquad k = 0, 1, 2.$$

\textbf{Step 3: Evaluate each root explicitly.}
\begin{itemize}
  \item $k = 0$: $\theta_0 = -\dfrac{\pi}{6}$, so $z_0 = 2\left(\dfrac{\sqrt{3}}{2} - \dfrac{i}{2}\right) = \sqrt{3} - i$.
  \item $k = 1$: $\theta_1 = \dfrac{\pi}{2}$, so $z_1 = 2 e^{i\pi/2} = 2i$.
  \item $k = 2$: $\theta_2 = \dfrac{7\pi}{6} \equiv -\dfrac{5\pi}{6}$, so $z_2 = 2\left(-\dfrac{\sqrt{3}}{2} - \dfrac{i}{2}\right) = -\sqrt{3} - i$.
\end{itemize}
Note that $z_0 + z_1 + z_2 = (\sqrt{3} - i) + 2i + (-\sqrt{3} - i) = 0$, confirming equilateral symmetry around the origin.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-2-2-1',
            number: '2.2.1',
            title: 'High Power in Exponential Form',
            difficulty: 'Foundational',
            promptTex: String.raw`Compute $\displaystyle (-\sqrt{3} + i)^9$ in standard rectangular form $x + i y$.`,
            hintTex: String.raw`Notice $-\sqrt{3} + i$ lies in Quadrant II with modulus $2$ and angle $\dfrac{5\pi}{6}$.`,
            solutionTex: String.raw`Convert the base $w = -\sqrt{3} + i$ (Quadrant II) to exponential form:
$$r = \sqrt{(-\sqrt{3})^2 + 1^2} = 2, \qquad \theta = \pi - \arctan\!\left(\dfrac{1}{\sqrt{3}}\right) = \dfrac{5\pi}{6}.$$
Raise $w = 2 e^{5\pi i / 6}$ to the $9$-th power:
$$w^9 = 2^9 e^{45\pi i / 6} = 512 e^{15\pi i / 2}.$$
Reduce the angle modulo $2\pi$: $\dfrac{15\pi}{2} = 6\pi + \dfrac{3\pi}{2} \equiv -\dfrac{\pi}{2}$, so $e^{15\pi i / 2} = -i$. Therefore:
$$(-\sqrt{3} + i)^9 = -512i.$$`,
          },
          {
            id: 'prob-2-2-2',
            number: '2.2.2',
            title: 'Fourth Roots and Real Polynomial Factorization',
            difficulty: 'Standard',
            promptTex: String.raw`Find all four solutions to $\displaystyle z^4 = -16$, and pair conjugate roots to factor $z^4 + 16$ into two quadratics with purely real coefficients.`,
            hintTex: String.raw`Write $-16 = 16 e^{i\pi}$, divide $\pi + 2\pi k$ by $4$, and multiply each root with its complex conjugate.`,
            solutionTex: String.raw`Write $-16 = 16 e^{i(\pi + 2\pi k)}$. Taking fourth roots ($16^{1/4} = 2$) for $k = 0, 1, 2, 3$:
$$z_k = 2 \exp\!\left(i\,\dfrac{\pi + 2\pi k}{4}\right).$$
This yields the four roots on the circle $|z| = 2$:
\begin{align*}
z_0 &= 2 e^{i\pi/4} = \sqrt{2} + i\sqrt{2}, & z_3 &= 2 e^{7i\pi/4} = \sqrt{2} - i\sqrt{2}, \\
z_1 &= 2 e^{3i\pi/4} = -\sqrt{2} + i\sqrt{2}, & z_2 &= 2 e^{5i\pi/4} = -\sqrt{2} - i\sqrt{2}.
\end{align*}
Group conjugate pairs $(z - z_0)(z - z_3)$ and $(z - z_1)(z - z_2)$ using $(z - w)(z - w^*) = z^2 - 2(\operatorname{Re} w) z + |w|^2$:
\begin{align*}
(z - z_0)(z - z_3) &= z^2 - 2\sqrt{2}\,z + 4, \\
(z - z_1)(z - z_2) &= z^2 + 2\sqrt{2}\,z + 4.
\end{align*}
Thus $z^4 + 16 = \left(z^2 - 2\sqrt{2}\,z + 4\right)\left(z^2 + 2\sqrt{2}\,z + 4\right)$.`,
          },
          {
            id: 'prob-2-2-3',
            number: '2.2.3',
            title: 'Triple-Angle Identity via De Moivre',
            difficulty: 'Standard',
            promptTex: String.raw`Use De Moivre's Theorem with $n = 3$ to prove $\displaystyle \sin(3\theta) = 3\sin\theta - 4\sin^3\theta$.`,
            solutionTex: String.raw`By De Moivre's Theorem:
$$\cos(3\theta) + i\sin(3\theta) = (\cos\theta + i\sin\theta)^3.$$
Expand the right-hand side with the binomial coefficients $1, 3, 3, 1$ and $i^2 = -1$, $i^3 = -i$:
\begin{align*}
(\cos\theta + i\sin\theta)^3 &= \cos^3\theta + 3i\cos^2\theta\sin\theta - 3\cos\theta\sin^2\theta - i\sin^3\theta \\
&= (\cos^3\theta - 3\cos\theta\sin^2\theta) + i(3\cos^2\theta\sin\theta - \sin^3\theta).
\end{align*}
Equating the imaginary parts on both sides and replacing $\cos^2\theta = 1 - \sin^2\theta$ gives:
\begin{align*}
\sin(3\theta) &= 3(1 - \sin^2\theta)\sin\theta - \sin^3\theta \\
&= 3\sin\theta - 4\sin^3\theta.
\end{align*}`,
          },
          {
            id: 'prob-2-2-4',
            number: '2.2.4',
            title: 'Vanishing Sum of Hückel Cyclic Energy Shifts',
            difficulty: 'Derivation',
            promptTex: String.raw`For any integer $n \ge 2$, use the finite geometric series of the $n$-th roots of unity to prove that
$$\displaystyle \sum_{k=0}^{n-1} \cos\!\left(\dfrac{2\pi k}{n}\right) = 0 \qquad \text{and} \qquad \sum_{k=0}^{n-1} \sin\!\left(\dfrac{2\pi k}{n}\right) = 0.$$
Explain briefly what this implies for the sum of all $\pi$-orbital energies $\sum_{k=0}^{n-1} \varepsilon_k$ in a cyclic Hückel ring.`,
            solutionTex: String.raw`Let $\omega = e^{2\pi i / n}$. Because $n \ge 2$, we have $0 < \dfrac{2\pi}{n} \le \pi$, so $\omega \neq 1$, while $\omega^n = e^{2\pi i} = 1$. Summing the finite geometric series (§ 1.1):
$$\sum_{k=0}^{n-1} e^{2\pi i k / n} = \sum_{k=0}^{n-1} \omega^k = \dfrac{1 - \omega^n}{1 - \omega} = \dfrac{1 - 1}{1 - \omega} = 0.$$
Expand each term via Euler's formula $e^{2\pi i k / n} = \cos\!\left(\dfrac{2\pi k}{n}\right) + i\sin\!\left(\dfrac{2\pi k}{n}\right)$:
$$\left[\sum_{k=0}^{n-1} \cos\!\left(\dfrac{2\pi k}{n}\right)\right] + i\left[\sum_{k=0}^{n-1} \sin\!\left(\dfrac{2\pi k}{n}\right)\right] = 0.$$
Taking real and imaginary parts proves both identities vanish identically. Consequently, the total Hückel energy of the $n$ cyclic molecular orbitals $\varepsilon_k = \alpha + 2\beta \cos\!\left(\dfrac{2\pi k}{n}\right)$ is
$$\sum_{k=0}^{n-1} \varepsilon_k = n\alpha + 2\beta \sum_{k=0}^{n-1} \cos\!\left(\dfrac{2\pi k}{n}\right) = n\alpha,$$
confirming conservation of trace ($\operatorname{Tr} H = n\alpha$): bonding stabilization and antibonding destabilization balance exactly across the complete basis.`,
          },
        ],
        formulaSheet: [
          {
            name: "Euler's Formula",
            formulaTex: String.raw`\displaystyle e^{i\theta} = \cos\theta + i\sin\theta`,
            conditionNote: String.raw`Valid for all $\theta \in \mathbb{R}$; $|e^{i\theta}| = 1$`,
          },
          {
            name: 'Exponential Cosine & Sine',
            formulaTex: String.raw`\displaystyle \cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}, \quad \sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}`,
            conditionNote: String.raw`Linearizes trig powers and products rapidly`,
          },
          {
            name: "De Moivre's Theorem",
            formulaTex: String.raw`\displaystyle (\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)`,
            conditionNote: String.raw`Exact for every integer $n \in \mathbb{Z}$`,
          },
          {
            name: 'Complex $n$-th Roots',
            formulaTex: String.raw`\displaystyle z_k = R^{1/n} \exp\!\left(i\,\dfrac{\phi + 2\pi k}{n}\right)`,
            conditionNote: String.raw`$k = 0, 1, \dots, n - 1$ for $z^n = R e^{i\phi}$ ($R > 0$)`,
          },
          {
            name: 'Roots of Unity Sum',
            formulaTex: String.raw`\displaystyle \sum_{k=0}^{n-1} e^{2\pi i k / n} = 0`,
            conditionNote: String.raw`Holds for every integer $n \ge 2$`,
          },
        ],
        commonMistakes: [
          String.raw`Reporting only the $k = 0$ principal root $R^{1/n} e^{i\phi/n}$ when solving $z^n = w$ instead of generating all $n$ rotations $k = 0, 1, \dots, n - 1$.`,
          String.raw`Raising a base in Quadrant II or III to a power using an unshifted $\arctan(y/x)$ angle rather than the true quadrant angle $\theta$.`,
          String.raw`Dropping the factor of $i$ from the denominator of $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$.`,
          String.raw`Forgetting that $e^{x + i y} = e^x e^{i y}$ has modulus $e^x$, not $1$, whenever $x = \operatorname{Re} z \neq 0$.`,
        ],
      },
      {
        id: '2-3',
        chapterNumber: 2,
        sectionCode: '2.3',
        title: 'Complex Logarithms, Hyperbolic Functions, and Phase',
        status: 'published',
        estimatedMinutes: 30,
        prerequisites: ['2-2'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Quantum Particle in a Box',
            context: 'Oscillatory wavevectors k vs. imaginary tunneling wavevectors i kappa inside barriers.',
          },
          {
            pageId: 'morse-oscillator',
            label: 'Morse Oscillator',
            context: 'Hyperbolic identities for vibrational partition functions Z = 1 / [2 sinh(beta hbar omega / 2)].',
          },
        ],
        learningObjectives: [
          String.raw`Define the multi-valued complex logarithm $\ln z$ and its principal branch $\operatorname{Ln} z = \ln|z| + i\operatorname{Arg} z$.`,
          String.raw`Evaluate general complex powers $z^w = \exp(w\ln z)$ and recognize when $z^w$ is single-valued, finitely multi-valued, or infinitely multi-valued.`,
          String.raw`Convert freely between circular and hyperbolic functions using $\cos(i z) = \cosh z$ and $\sin(i z) = i\sinh z$.`,
          String.raw`Solve complex trigonometric equations outside $[-1, 1]$ and map oscillatory wavefunctions to evanescent tunneling states.`,
        ],
        overviewTex: String.raw`In real calculus, $\ln x$ exists only for $x > 0$, and $\cos x$ is trapped inside $[-1, 1]$. Stepping into the complex plane removes both barriers. Because $e^{z + 2\pi i} = e^z$, inverting the complex exponential defines a \textbf{multi-valued logarithm} $\ln z$ whose sheets sit $2\pi i$ apart, organized by a branch cut along the negative real axis.

At the same time, Euler's formula turns hyperbolic functions $\cosh z$ and $\sinh z$ into ordinary sine and cosine rotated onto the imaginary axis. This bridge lets us solve equations like $\cos z = 2$ and connect standing quantum waves directly to exponential tunneling across energy barriers.`,
        lectureBlocks: [
          {
            id: 'sec-2-3-log',
            heading: '1. The Multi-Valued Complex Logarithm & Branch Cuts',
            bodyTex: String.raw`To define $w = \ln z$ for a nonzero complex number $z \neq 0$, we invert the exponential relation $e^w = z$. Write $w = u + i v$ in rectangular form and $z = r e^{i\theta}$ in polar form ($r = |z| > 0$, $\theta = \operatorname{Arg} z \in (-\pi, \pi]$):
$$e^u e^{i v} = r e^{i(\theta + 2\pi k)}, \qquad k \in \mathbb{Z}.$$
Equating moduli forces $e^u = r \implies u = \ln|z|$ (the ordinary real natural logarithm), while equating phases yields $v = \operatorname{Arg} z + 2\pi k$:

\begin{definition}[General & Principal Complex Logarithm]
For any $z \neq 0$, the \textbf{multi-valued complex logarithm} is
\begin{equation}
\ln z = \ln|z| + i\big(\operatorname{Arg} z + 2\pi k\big), \qquad k \in \mathbb{Z}.
\end{equation}
Setting $k = 0$ selects the \textbf{principal value} (capitalized $\operatorname{Ln} z$), whose imaginary part lies inside $(-\pi, \pi]$:
\begin{equation}
\operatorname{Ln} z = \ln|z| + i\operatorname{Arg} z, \qquad -\pi < \operatorname{Arg} z \le \pi.
\end{equation}
\end{definition}

Why must we be careful with $\operatorname{Ln} z$? As $z$ crosses the negative real axis $(-\infty, 0]$ from the upper half-plane to the lower half-plane, $\operatorname{Arg} z$ jumps discontinuously from $+\pi$ to $-\pi$. Thus the ray $(-\infty, 0]$ acts as a \textbf{branch cut} separating sheets, and $z = 0$ is a \textbf{branch point}.

\textbf{Algebra Warning:} The familiar identity $\ln(z_1 z_2) = \ln z_1 + \ln z_2$ holds for the \emph{full sets} of multi-valued logarithms, but can fail for the principal branch $\operatorname{Ln}$ by $\pm 2\pi i$ whenever $\operatorname{Arg} z_1 + \operatorname{Arg} z_2$ exits $(-\pi, \pi]$. For instance, $\operatorname{Ln}((-1)(-1)) = \operatorname{Ln}(1) = 0$, whereas $\operatorname{Ln}(-1) + \operatorname{Ln}(-1) = i\pi + i\pi = 2\pi i$.`,
          },
          {
            id: 'sec-2-3-powers',
            heading: '2. General Complex Powers',
            bodyTex: String.raw`Using $a^b = e^{b\ln a}$ for positive reals as our model, we define arbitrary complex exponents through the complex logarithm:

\begin{definition}[General Complex Power]
For $z \neq 0$ and any complex exponent $w \in \mathbb{C}$,
\begin{align}
z^w &= \exp(w \ln z) \\
&= \exp\!\Big(w\big(\ln|z| + i\operatorname{Arg} z + 2\pi i k\big)\Big), \qquad k \in \mathbb{Z},
\end{align}
with \textbf{principal value} $z^w_{\text{prin}} = \exp(w\operatorname{Ln} z)$ corresponding to $k = 0$.
\end{definition}

Look at how $k$ controls the multiplicity of $z^w$:
\begin{itemize}
  \item If $w = n \in \mathbb{Z}$, then $e^{2\pi i n k} = 1$, so all $k$ collapse to a \textbf{single} value.
  \item If $w = p/q \in \mathbb{Q}$ in lowest terms ($q > 0$), then $e^{2\pi i p k / q}$ cycles through \textbf{exactly $q$ distinct values}, reproducing the $q$-th roots from § 2.2.
  \item If $w$ is irrational or non-real, distinct integers $k$ generate \textbf{infinitely many} distinct values.
\end{itemize}
A famous surprise occurs for $i^i$: since $\ln i = i\left(\dfrac{\pi}{2} + 2\pi k\right)$, multiplying by $i$ makes every value \textbf{purely real}:
$$i^i = \exp\!\left(i \cdot i\left(\dfrac{\pi}{2} + 2\pi k\right)\right) = e^{-\pi/2 - 2\pi k}, \qquad k \in \mathbb{Z},$$
with principal value $e^{-\pi/2} \approx 0.2079$.`,
          },
          {
            id: 'sec-2-3-hyperbolic',
            heading: '3. Hyperbolic Functions as Imaginary-Angle Trigonometry',
            bodyTex: String.raw`Recall the real hyperbolic cosine, sine, and tangent functions:
\begin{align*}
\cosh z &= \dfrac{e^z + e^{-z}}{2}, & \sinh z &= \dfrac{e^z - e^{-z}}{2}, \\
\tanh z &= \dfrac{\sinh z}{\cosh z},
\end{align*}
which are defined for all $z \in \mathbb{C}$ just like $\cos z = \dfrac{e^{iz} + e^{-iz}}{2}$ and $\sin z = \dfrac{e^{iz} - e^{-iz}}{2i}$. Comparing these definitions directly gives the bridge between oscillation and exponential decay:

\begin{theorem}[Circular-Hyperbolic Bridge Identities]
For every $z \in \mathbb{C}$:
\begin{align}
\cos(i z) &= \cosh z, & \sin(i z) &= i\sinh z, \\
\cosh(i z) &= \cos z, & \sinh(i z) &= i\sin z,
\end{align}
and the fundamental hyperbolic identity holds for all $z \in \mathbb{C}$:
\begin{equation}
\cosh^2 z - \sinh^2 z = 1.
\end{equation}
\end{theorem}

\begin{proof}
Substitute $i z$ into Euler's inverse formulas (§ 2.2):
\begin{align*}
\cos(i z) &= \dfrac{e^{i(i z)} + e^{-i(i z)}}{2} = \dfrac{e^{-z} + e^{z}}{2} = \cosh z, \\
\sin(i z) &= \dfrac{e^{i(i z)} - e^{-i(i z)}}{2i} = \dfrac{e^{-z} - e^{z}}{2i} \\
&= \dfrac{i(e^z - e^{-z})}{2} = i\sinh z.
\end{align*}
Setting $z \mapsto i z$ in $\cos^2(iz) + \sin^2(iz) = 1$ immediately gives $\cosh^2 z + (i\sinh z)^2 = \cosh^2 z - \sinh^2 z = 1$.
\end{proof}

Applying the angle-addition formulas to $z = x + i y$ separates complex trigonometric functions cleanly into real and imaginary components:
\begin{align*}
\sin(x + i y) &= \sin x \cos(i y) + \cos x \sin(i y) \\
&= \sin x \cosh y + i\cos x \sinh y, \\
\cos(x + i y) &= \cos x \cos(i y) - \sin x \sin(i y) \\
&= \cos x \cosh y - i\sin x \sinh y.
\end{align*}
Because $\cosh y$ and $\sinh y$ grow like $\dfrac{1}{2}e^{|y|}$, $|\sin z|$ and $|\cos z|$ are \textbf{unbounded} on $\mathbb{C}$! Consequently, equations such as $\cos z = 2$ or $\sin z = 5$ have valid complex solutions whenever $y \neq 0$.

\begin{remark}[Oscillation vs. Quantum Tunneling]
In the 1D time-independent Schrödinger equation $-\dfrac{\hbar^2}{2m}\psi'' + V_0 \psi = E \psi$, the general solution has wavevector $k = \dfrac{\sqrt{2m(E - V_0)}}{\hbar}$. When $E > V_0$, $k$ is real and $\psi(x) = A\cos(kx) + B\sin(kx)$ oscillates. Inside a classically forbidden barrier ($E < V_0$), $k = i\kappa$ becomes purely imaginary with $\kappa = \dfrac{\sqrt{2m(V_0 - E)}}{\hbar} > 0$, and the bridge identities automatically transform the wavefunction into real decaying and growing tunneling modes:
$$\cos(i\kappa x) = \cosh(\kappa x), \qquad \sin(i\kappa x) = i\sinh(\kappa x).$$
\end{remark}`,
          },
        ],
        visualId: 'complex-log-hyperbolic',
        workedExamples: [
          {
            id: 'ex-2-3-1',
            number: 'Example 2.3.1',
            title: 'Principal & Multi-Valued Complex Logarithms and Powers',
            promptTex: String.raw`Compute the full set of values $\ln(-1 + i)$ and its principal value $\operatorname{Ln}(-1 + i)$, then evaluate the principal value of $\displaystyle (1 + i)^{1 - i}$.`,
            stepsNote: String.raw`Always convert the base to modulus $r$ and principal argument $\operatorname{Arg} z \in (-\pi, \pi]$ before taking logarithms.`,
            solutionTex: String.raw`\textbf{Step 1: Compute $\ln(-1 + i)$ and $\operatorname{Ln}(-1 + i)$.}
In Quadrant II, $z = -1 + i$ has modulus $r = \sqrt{(-1)^2 + 1^2} = \sqrt{2}$ and principal argument $\operatorname{Arg}(-1 + i) = \dfrac{3\pi}{4}$. Therefore:
$$\ln(-1 + i) = \ln\sqrt{2} + i\left(\dfrac{3\pi}{4} + 2\pi k\right) = \dfrac{1}{2}\ln 2 + i\left(\dfrac{3\pi}{4} + 2\pi k\right), \qquad k \in \mathbb{Z}.$$
Setting $k = 0$ gives the principal value $\operatorname{Ln}(-1 + i) = \dfrac{1}{2}\ln 2 + \dfrac{3\pi}{4}i$.

\textbf{Step 2: Find $\operatorname{Ln}(1 + i)$.}
For $1 + i$ (Quadrant I), $|1 + i| = \sqrt{2}$ and $\operatorname{Arg}(1 + i) = \dfrac{\pi}{4}$, so
$$\operatorname{Ln}(1 + i) = \dfrac{1}{2}\ln 2 + \dfrac{\pi}{4}i.$$

\textbf{Step 3: Exponentiate $(1 + i)^{1 - i} = \exp\!\big((1 - i)\operatorname{Ln}(1 + i)\big)$.}
Multiply the exponent carefully:
\begin{align*}
(1 - i)\left(\dfrac{1}{2}\ln 2 + \dfrac{\pi}{4}i\right) &= \left(\dfrac{1}{2}\ln 2 + \dfrac{\pi}{4}\right) + i\left(\dfrac{\pi}{4} - \dfrac{1}{2}\ln 2\right).
\end{align*}
Applying $\exp(u + iv) = e^u(\cos v + i\sin v)$ yields the principal value:
\begin{align*}
(1 + i)^{1 - i}_{\text{prin}} &= \sqrt{2}\,e^{\pi/4}\cos\!\left(\dfrac{\pi}{4} - \dfrac{1}{2}\ln 2\right) \\
&\quad + i\sqrt{2}\,e^{\pi/4}\sin\!\left(\dfrac{\pi}{4} - \dfrac{1}{2}\ln 2\right).
\end{align*}`,
          },
          {
            id: 'ex-2-3-2',
            number: 'Example 2.3.2',
            title: 'Solving a Complex Trigonometric Equation Beyond [-1, 1]',
            promptTex: String.raw`Find all complex solutions $z \in \mathbb{C}$ to $\displaystyle \cos z = 2$.`,
            solutionTex: String.raw`\textbf{Step 1: Rewrite $\cos z$ in complex exponential form.}
$$\dfrac{e^{iz} + e^{-iz}}{2} = 2 \implies e^{iz} + e^{-iz} = 4.$$

\textbf{Step 2: Multiply by $e^{iz}$ to form a quadratic in $u = e^{iz}$.}
$$u^2 - 4u + 1 = 0 \implies u = \dfrac{4 \pm \sqrt{16 - 4}}{2} = 2 \pm \sqrt{3}.$$
Notice both $2 + \sqrt{3} > 0$ and $2 - \sqrt{3} = \dfrac{1}{2 + \sqrt{3}} > 0$ are positive real numbers!

\textbf{Step 3: Take the multi-valued complex logarithm.}
Since $u > 0$, $\operatorname{Arg} u = 0$, so $\ln u = \ln(2 \pm \sqrt{3}) + 2\pi i k$ ($k \in \mathbb{Z}$). Setting $i z = \ln u$ and dividing by $i$ (using $1/i = -i$):
$$z = -i\big[\ln(2 \pm \sqrt{3}) + 2\pi i k\big] = 2\pi k \mp i\ln(2 + \sqrt{3}), \qquad k \in \mathbb{Z}.$$
Check at $k = 0$: $\cos\!\big(\pm i\ln(2 + \sqrt{3})\big) = \cosh\!\big(\ln(2 + \sqrt{3})\big) = \dfrac{(2+\sqrt{3}) + (2-\sqrt{3})}{2} = 2$.`,
          },
          {
            id: 'ex-2-3-3',
            number: 'Example 2.3.3',
            title: 'Modulus Squared of Complex Cosine and Barrier Decay',
            promptTex: String.raw`Prove that for all $x, y \in \mathbb{R}$, $\displaystyle |\cos(x + i y)|^2 = \cos^2 x + \sinh^2 y$, and locate all zeros of $\cos z$ in $\mathbb{C}$.`,
            solutionTex: String.raw`\textbf{Step 1: Expand $\cos(x + i y)$ into real and imaginary parts.}
$$\cos(x + i y) = \cos x \cosh y - i\sin x \sinh y.$$

\textbf{Step 2: Compute $|\cos(x + i y)|^2 = (\operatorname{Re}\cos z)^2 + (\operatorname{Im}\cos z)^2$.}
\begin{align*}
|\cos(x + i y)|^2 &= \cos^2 x \cosh^2 y + \sin^2 x \sinh^2 y \\
&= \cos^2 x\,(1 + \sinh^2 y) + (1 - \cos^2 x)\sinh^2 y \\
&= \cos^2 x + \cos^2 x\sinh^2 y + \sinh^2 y - \cos^2 x\sinh^2 y \\
&= \cos^2 x + \sinh^2 y.
\end{align*}

\textbf{Step 3: Find all complex zeros.}
Because $\cos^2 x \ge 0$ and $\sinh^2 y \ge 0$ are nonnegative real squares, their sum vanishes if and only if both vanish simultaneously:
$$\sinh y = 0 \implies y = 0, \qquad \cos x = 0 \implies x = \dfrac{\pi}{2} + \pi k \quad (k \in \mathbb{Z}).$$
Hence $\cos z$ has no non-real complex zeros: all zeros lie strictly on the real axis.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-2-3-1',
            number: '2.3.1',
            title: 'Principal Logarithms and Branch-Cut Discontinuity',
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate $\operatorname{Ln}(-e^3)$ and $\operatorname{Ln}(1 - i\sqrt{3})$. Then let $z_1 = -1 + i\varepsilon$ and $z_2 = -1 - i\varepsilon$ ($\varepsilon > 0$ small) and evaluate $\displaystyle \lim_{\varepsilon \to 0^+} \big(\operatorname{Ln} z_1 - \operatorname{Ln} z_2\big)$.`,
            hintTex: String.raw`Use $\operatorname{Arg} z \in (-\pi, \pi]$; as $z$ sits just above vs. just below the negative real axis, its principal argument approaches $+\pi$ vs. $-\pi$.`,
            solutionTex: String.raw`For $z = -e^3$ on the negative real axis, $|z| = e^3$ and $\operatorname{Arg}(-e^3) = \pi$:
$$\operatorname{Ln}(-e^3) = \ln(e^3) + i\pi = 3 + i\pi.$$
For $z = 1 - i\sqrt{3}$ in Quadrant IV, $|z| = \sqrt{1 + 3} = 2$ and $\operatorname{Arg} z = -\dfrac{\pi}{3}$:
$$\operatorname{Ln}(1 - i\sqrt{3}) = \ln 2 - i\dfrac{\pi}{3}.$$
Finally, as $\varepsilon \to 0^+$, $z_1 = -1 + i\varepsilon$ approaches $-1$ from Quadrant II ($\operatorname{Arg} z_1 \to +\pi$) whereas $z_2 = -1 - i\varepsilon$ approaches $-1$ from Quadrant III ($\operatorname{Arg} z_2 \to -\pi$). Therefore:
$$\lim_{\varepsilon \to 0^+} \big(\operatorname{Ln} z_1 - \operatorname{Ln} z_2\big) = (0 + i\pi) - (0 - i\pi) = 2\pi i,$$
illustrating the $2\pi i$ jump across the branch cut $(-\infty, 0]$.`,
          },
          {
            id: 'prob-2-3-2',
            number: '2.3.2',
            title: 'Multi-Valued Complex Exponentiation',
            difficulty: 'Standard',
            promptTex: String.raw`Find all values of $\displaystyle (-i)^{\sqrt{2}}$ and compute the principal value of $\displaystyle (2i)^i$.`,
            hintTex: String.raw`Write $\ln(-i) = i\!\left(-\dfrac{\pi}{2} + 2\pi k\right)$ and $\operatorname{Ln}(2i) = \ln 2 + i\dfrac{\pi}{2}$.`,
            solutionTex: String.raw`For $z = -i$, $|-i| = 1$ ($\ln 1 = 0$) and $\operatorname{Arg}(-i) = -\dfrac{\pi}{2}$, so $\ln(-i) = i\!\left(-\dfrac{\pi}{2} + 2\pi k\right)$. Multiplying by $\sqrt{2}$ and exponentiating gives infinitely many unit-modulus values:
$$(-i)^{\sqrt{2}} = \exp\!\left(i\sqrt{2}\left(-\dfrac{\pi}{2} + 2\pi k\right)\right), \qquad k \in \mathbb{Z}.$$
For the principal value of $(2i)^i$, we have $\operatorname{Ln}(2i) = \ln 2 + i\dfrac{\pi}{2}$, so
$$i \operatorname{Ln}(2i) = i\ln 2 - \dfrac{\pi}{2}.$$
Exponentiating yields
$$(2i)^i_{\text{prin}} = e^{-\pi/2}\big(\cos(\ln 2) + i\sin(\ln 2)\big).$$`,
          },
          {
            id: 'prob-2-3-3',
            number: '2.3.3',
            title: 'Hyperbolic Reflection & Complex Sine Modulus',
            difficulty: 'Standard',
            promptTex: String.raw`Prove that $\displaystyle |\sin(x + i y)|^2 = \sin^2 x + \sinh^2 y$ for all $x, y \in \mathbb{R}$, and deduce all complex solutions to $\sin z = 0$.`,
            solutionTex: String.raw`Expand $\sin(x + i y) = \sin x \cosh y + i\cos x \sinh y$. Taking the sum of squared real and imaginary parts and substituting $\cosh^2 y = 1 + \sinh^2 y$ and $\cos^2 x = 1 - \sin^2 x$:
\begin{align*}
|\sin(x + i y)|^2 &= \sin^2 x \cosh^2 y + \cos^2 x \sinh^2 y \\
&= \sin^2 x\,(1 + \sinh^2 y) + (1 - \sin^2 x)\sinh^2 y \\
&= \sin^2 x + \sinh^2 y.
\end{align*}
Since $\sin^2 x \ge 0$ and $\sinh^2 y \ge 0$, $|\sin(x + i y)|^2 = 0 \iff \sin x = 0 \text{ and } \sinh y = 0$. Thus $y = 0$ and $x = n\pi$ ($n \in \mathbb{Z}$), confirming $\sin z$ has only its real zeros.`,
          },
          {
            id: 'prob-2-3-4',
            number: '2.3.4',
            title: 'Solving Complex Hyperbolic Equations & Osborn Verification',
            difficulty: 'Derivation',
            promptTex: String.raw`Find all complex solutions $z \in \mathbb{C}$ to $\displaystyle \cosh z = \dfrac{1}{2}$, and verify the hyperbolic identity $\displaystyle \sinh(2z) = 2\sinh z \cosh z$ directly from $\sin(2i z) = 2\sin(i z)\cos(i z)$.`,
            solutionTex: String.raw`\textbf{Part 1: Solve $\cosh z = \dfrac{1}{2}$.}
Write $\cosh z = \dfrac{e^z + e^{-z}}{2} = \dfrac{1}{2}$, so $e^z + e^{-z} = 1$. Multiplying both sides by $e^z$ forms the quadratic $e^{2z} - e^z + 1 = 0$, whose roots are
$$e^z = \dfrac{1 \pm i\sqrt{3}}{2} = e^{\pm i\pi/3}.$$
Taking the multi-valued complex logarithm gives all solutions:
$$z = i\left(\pm\dfrac{\pi}{3} + 2\pi k\right), \qquad k \in \mathbb{Z}.$$

\textbf{Part 2: Derive $\sinh(2z) = 2\sinh z \cosh z$ via the circular-hyperbolic bridge.}
Start from the trigonometric identity $\sin(2w) = 2\sin w \cos w$, valid for all $w \in \mathbb{C}$, and set $w = i z$:
$$\sin(2i z) = 2\sin(i z)\cos(i z).$$
Apply $\sin(i z) = i\sinh z$, $\sin(2iz) = i\sinh(2z)$, and $\cos(i z) = \cosh z$:
$$i\sinh(2z) = 2(i\sinh z)(\cosh z).$$
Dividing both sides by $i$ gives $\sinh(2z) = 2\sinh z \cosh z$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Complex Logarithm',
            formulaTex: String.raw`\displaystyle \ln z = \ln|z| + i(\operatorname{Arg} z + 2\pi k)`,
            conditionNote: String.raw`$z \neq 0$, $k \in \mathbb{Z}$; principal $\operatorname{Ln} z$ sets $k = 0$`,
          },
          {
            name: 'General Complex Power',
            formulaTex: String.raw`\displaystyle z^w = \exp(w\ln z)`,
            conditionNote: String.raw`Principal value uses $w\operatorname{Ln} z$; single-valued if $w \in \mathbb{Z}$`,
          },
          {
            name: 'Hyperbolic Definitions',
            formulaTex: String.raw`\displaystyle \cosh z = \dfrac{e^z + e^{-z}}{2}, \quad \sinh z = \dfrac{e^z - e^{-z}}{2}`,
            conditionNote: String.raw`Satisfies $\cosh^2 z - \sinh^2 z = 1$ for all $z \in \mathbb{C}$`,
          },
          {
            name: 'Circular-Hyperbolic Bridge',
            formulaTex: String.raw`\displaystyle \cos(i z) = \cosh z, \quad \sin(i z) = i\sinh z`,
            conditionNote: String.raw`Also $\cosh(i z) = \cos z$ and $\sinh(i z) = i\sin z$`,
          },
          {
            name: 'Complex Trig Decomposition',
            formulaTex: String.raw`\displaystyle \sin(x + i y) = \sin x\cosh y + i\cos x\sinh y`,
            conditionNote: String.raw`Yields $|\sin(x + i y)|^2 = \sin^2 x + \sinh^2 y$`,
          },
        ],
        commonMistakes: [
          String.raw`Assuming $\operatorname{Ln}(z_1 z_2) = \operatorname{Ln} z_1 + \operatorname{Ln} z_2$ holds without shifting by $\pm 2\pi i$ when $\operatorname{Arg} z_1 + \operatorname{Arg} z_2$ falls outside $(-\pi, \pi]$.`,
          String.raw`Applying real power laws like $(z^a)^b = z^{ab}$ blindly to multi-valued complex powers (for example, $(i^4)^{1/4} = 1^{1/4}$ has four roots, not just $i$).`,
          String.raw`Forgetting the factor of $i$ in $\sin(i z) = i\sinh z$ or flipping the minus sign in $\cos(x + i y) = \cos x\cosh y - i\sin x\sinh y$.`,
          String.raw`Assuming $|\sin z| \le 1$ and $|\cos z| \le 1$ remain true off the real axis; for $y \neq 0$, both grow exponentially like $\dfrac{1}{2}e^{|y|}$.`,
        ],
      },
    ],
  };

export default chapter;
