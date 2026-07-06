import type { BigPicture } from "../types";

export const bigPictures: Record<string, BigPicture> = {
  EEE13: {
      courseCode: "EEE13",
      takeaway:
        "Power Systems is the backbone of modern electrical engineering — it covers how electricity is generated (power plants), transmitted (high-voltage lines), distributed (local grids), and consumed. The core idea is balancing supply and demand in real time while maintaining voltage and frequency within strict limits.",
      mainTopics: [
        "Power generation — thermal, hydro, nuclear, and renewable plants",
        "Transmission lines — AC/DC, voltage levels, tower design",
        "Load flow analysis — balancing generation and load",
        "Fault analysis — short circuits, protection systems",
        "Power system stability — frequency and voltage control",
        "Smart grids and renewable integration",
      ],
      whyMatters:
        "Every electronic device you study in other courses — microchips, antennas, sensors, electric circuits — ultimately depends on a stable power grid. Understanding power systems gives you the 'big picture' of where the energy comes from and how it reaches the end user. It also connects to renewable energy (solar, wind), smart grids, and the ongoing global transition to sustainable electricity.",
      illustration: "eee13-power-systems.png",
      illustrationAlt: "Power system single-line diagram: generation → transmission → distribution → load",
    },

    EEE12: {
      courseCode: "EEE12",
      takeaway:
        "Design of Microelectronic Circuits is about taking the theory of electronics and turning it into real, manufacturable chips. It bridges the gap between circuit analysis (EEE1–EEE6) and the physical world of silicon — covering CMOS technology, layout design, simulation, and the constraints of real fabrication.",
      mainTopics: [
        "CMOS technology — transistors, gates, and scaling",
        "Analog VLSI design — amplifiers, filters, references",
        "Digital VLSI design — logic gates, flip-flops, memory cells",
        "Layout and mask design — floorplanning, routing, design rules",
        "Circuit simulation — SPICE, timing analysis, power estimation",
        "Manufacturing — photolithography, doping, packaging, yield",
      ],
      whyMatters:
        "Every chip in your phone, laptop, and car was designed using the principles in this course. As devices shrink to nanometre scales, understanding the design flow and trade-offs (speed vs power vs area) is essential. This course also prepares you for advanced topics in VLSI, embedded systems, and semiconductor physics.",
      illustration: "eee12-microelectronic-circuits.png",
      illustrationAlt: "CMOS inverter cross-section and layout diagram showing n-well, p-well, metal layers",
    },

    EEE9: {
      courseCode: "EEE9",
      takeaway:
        "Applied Electrodynamics is the study of time-varying electromagnetic fields and their engineering applications. Building on Maxwell's equations, it explains how electromagnetic waves propagate, radiate, and interact with matter — laying the foundation for wireless communication, radar, and antenna design.",
      mainTopics: [
        "Maxwell's equations in time-varying form — displacement current",
        "Wave equation and plane wave propagation in media",
        "Reflection, refraction, and transmission at boundaries",
        "Waveguides — rectangular and circular, modes and cutoff",
        "Radiation fundamentals — dipole antennas, antenna parameters",
        "Engineering applications — wireless links, radar, microwave systems",
      ],
      whyMatters:
        "Every wireless technology — WiFi, 5G, satellite communications, radar, RFID — is built on the electrodynamics you learn here. This course directly feeds into EEE10 (Antennas) and is the physics backbone for any career in RF engineering, telecommunications, or remote sensing.",
      illustration: "eee09-applied-electrodynamics.png",
      illustrationAlt: "Electromagnetic wave propagation diagram with E and B fields oscillating in phase",
    },

    EEE6: {
      courseCode: "EEE6",
      takeaway:
        "Applied Electronics takes the fundamental circuit analysis from EEE1–EEE5 and puts it to work in real electronic systems. It covers the design and analysis of power supplies, amplifiers, filters, oscillators, and other practical building blocks that make up modern electronic equipment.",
      mainTopics: [
        "Power supply design — rectifiers, regulators, switching converters",
        "Multistage amplifiers — gain, bandwidth, coupling",
        "Active filters — low-pass, high-pass, band-pass topologies",
        "Oscillators — Wien bridge, phase shift, crystal oscillators",
        "Feedback and stability — negative feedback, compensation",
        "Practical considerations — thermal management, noise, PCB layout",
      ],
      whyMatters:
        "This course is where theory meets practice — you move from solving ideal circuit problems to designing circuits that actually work in the real world. It's the direct prerequisite for EEE12 (Microelectronic Circuits) and essential for anyone who wants to build hardware, not just analyse it.",
      illustration: "eee06-applied-electronics.jpg",
      illustrationAlt: "Block diagram of a regulated DC power supply: rectifier → filter → regulator → load",
    },

    EEE4: {
      courseCode: "EEE4",
      takeaway:
        "Digital Systems is the bridge between the analogue world of voltages and currents (EEE1–EEE3) and the discrete world of logic. It covers how to design digital circuits using logic gates, flip-flops, finite state machines, and how to describe them in hardware description languages like VHDL and Verilog.",
      mainTopics: [
        "Boolean algebra and logic gate minimization",
        "Combinational circuits — multiplexers, decoders, adders",
        "Sequential circuits — flip-flops, registers, counters",
        "Finite state machines — Moore and Mealy, state encoding",
        "Memory elements — SRAM, DRAM, ROM, registers",
        "Hardware description languages — VHDL / Verilog fundamentals",
      ],
      whyMatters:
        "Digital logic is the foundation of every computing device — from microprocessors to FPGAs to memory chips. This course directly feeds into EEE7 (Electronic Devices and Sensors) and EEE12 (Microelectronic Circuits), and is essential for understanding how software ultimately controls hardware.",
      illustration: "eee04-digital-systems.png",
      illustrationAlt: "Finite state machine diagram showing states and transitions with combinational and sequential logic blocks",
    },

    EEE3: {
      courseCode: "EEE3",
      takeaway:
        "Electronics is where you cross from passive circuit analysis to active devices — diodes, transistors (BJTs and FETs), operational amplifiers, and their practical applications. It's the first course where circuits actually amplify, switch, and regulate.",
      mainTopics: [
        "Semiconductor physics — pn junctions, doping, carrier transport",
        "Diodes — rectification, clipping, clamping, Zener regulation",
        "Bipolar Junction Transistors — biasing, amplifier configurations",
        "Field-Effect Transistors — MOSFET types, biasing, small-signal model",
        "Operational amplifiers — ideal op-amp, inverting/non-inverting, summing",
        "Practical applications — amplifiers, switches, active filters",
      ],
      whyMatters:
        "Transistors are the single most important invention of the 20th century — every electronic device contains billions of them. EEE3 gives you the mental model of how they work, which is the prerequisite for everything that follows: EEE4 (Digital Systems), EEE6 (Applied Electronics), and EEE12 (Microelectronic Circuits).",
      illustration: "eee03-electronics.png",
      illustrationAlt: "NPN bipolar junction transistor cross-section showing emitter, base, collector and biasing circuit",
    },

    EEE2: {
      courseCode: "EEE2",
      takeaway:
        "Electrical Circuits 2 extends the DC analysis from EEE1 into the world of alternating current (AC). It introduces phasors, sinusoidal steady-state analysis, power in AC circuits, frequency response, filters, and two-port network theory — the mathematical language of AC power and signal processing.",
      mainTopics: [
        "Sinusoidal steady-state analysis — phasors and impedance",
        "AC power — real, reactive, apparent power, power factor",
        "Frequency response — Bode plots, resonance, bandwidth",
        "Filters — low-pass, high-pass, band-pass, band-stop",
        "Two-port networks — Z, Y, h, ABCD parameters",
        "Three-phase circuits — Y and Δ configurations, balanced loads",
      ],
      whyMatters:
        "AC analysis is essential for understanding power systems (EEE13), signal processing (EEE5), and electromagnetic theory (EEE9). Most real-world circuits operate with AC signals, and this course gives you the tools to analyse them quantitatively.",
      illustration: "eee02-circuits-2.png",
      illustrationAlt: "Phasor diagram showing voltage and current vectors with phase angle and power triangle",
    },

    EEE1: {
      courseCode: "EEE1",
      takeaway:
        "Electrical Circuits 1 is the foundation of all electrical engineering. It introduces the basic laws (Ohm's, Kirchhoff's), circuit analysis techniques (nodal/mesh), network theorems, operational amplifiers, and transient behaviour of RC/RL circuits. Everything else in the programme builds on these concepts.",
      mainTopics: [
        "Ohm's law, Kirchhoff's voltage and current laws",
        "Nodal and mesh analysis — systematic circuit solving",
        "Network theorems — Thévenin, Norton, superposition, maximum power transfer",
        "Operational amplifiers — ideal model, inverting and non-inverting configurations",
        "Capacitors and inductors — transient response of RC and RL circuits",
        "First-order circuits — time constants, step response, natural response",
      ],
      whyMatters:
        "EEE1 is the language of electrical engineering. Without a solid grasp of circuit analysis, you cannot understand EEE2 (AC circuits), EEE3 (electronics), EEE5 (signal theory), or any of the later specialisations. It's the single most important prerequisite course in the programme.",
      illustration: "eee01-circuits-1.png",
      illustrationAlt: "Schematic diagram of a resistive circuit with voltage source, resistors, and labelled nodal analysis points",
    },

    CALC: {
      courseCode: "CALC",
      takeaway:
        "Calculus is the mathematical foundation of all engineering and physics. It introduces the core concepts of limits, derivatives, and integrals — the tools needed to model change, optimize systems, and analyse continuous phenomena in every subsequent course.",
      mainTopics: [
        "Limits and continuity — the foundation of calculus",
        "Differentiation — rules, chain rule, implicit differentiation",
        "Applications of derivatives — optimization, related rates, curve sketching",
        "Integration — definite and indefinite integrals, substitution",
        "Fundamental Theorem of Calculus — connecting derivatives and integrals",
        "Applications of integrals — area, volume, work, average value",
      ],
      whyMatters:
        "Calculus is the language in which all engineering is written — from circuit analysis (transient responses, AC analysis) to physics (Maxwell's equations, mechanics) to signal processing (Fourier transforms). It is the single most important prerequisite for almost every course in semesters 3–8.",
      illustration: "calc-derivative-integral.jpg",
      illustrationAlt: "Graph of a function f(x) with tangent line (derivative) and shaded area under curve (integral)",
    },

    COMP1: {
      courseCode: "COMP1",
      takeaway:
        "Engineering Problem Solving with Matlab teaches you to turn mathematical models into executable code. You'll learn matrix operations, data visualization, symbolic computation, and numerical methods — all within the Matlab environment that engineers use daily in industry.",
      mainTopics: [
        "Matlab environment — variables, scripts, functions, debugging",
        "Matrix and array operations — the heart of Matlab",
        "Data visualization — 2D/3D plotting, customization, export",
        "Symbolic computing — solving equations, calculus, transforms",
        "Numerical methods — root finding, integration, ODE solvers",
        "Engineering applications — data analysis, simulation, optimization",
      ],
      whyMatters:
        "Matlab is the industry-standard tool for numerical computing in electronics, signal processing, and control systems. This course gives you the computational skills to simulate circuits (EEE1–EEE6), analyse signals (EEE5), and solve engineering problems numerically — complementing the theory from MATH1–MATH7.",
      illustration: "comp1-matlab.jpg",
      illustrationAlt: "Matlab IDE showing script editor, command window, and a 3D surface plot visualization",
    },

    COMP2: {
      courseCode: "COMP2",
      takeaway:
        "Programming Language C takes you from the abstract world of algorithms to the low-level reality of memory management, pointers, and bit manipulation. C is the language of embedded systems, operating systems, and hardware-near programming — essential for understanding how software controls hardware.",
      mainTopics: [
        "Data types, operators, control flow — core C syntax",
        "Functions — scope, recursion, modular programming",
        "Pointers and memory management — malloc, free, pointer arithmetic",
        "Arrays and strings — buffer handling, standard library",
        "Data structures — structs, linked lists, dynamic allocation",
        "Embedded applications — register access, interrupts, I/O",
      ],
      whyMatters:
        "C is the language of microcontrollers, embedded systems, and device drivers — directly relevant to EEE7 (Device Control lab), EEE17 (Microprocessors), and any hardware-near engineering. Understanding pointers and memory is essential for writing efficient firmware and interfacing with hardware registers.",
      illustration: "comp2-c-programming.jpg",
      illustrationAlt: "C code snippet showing pointer arithmetic and memory allocation alongside a microcontroller block diagram",
    },

    MATH1: {
      courseCode: "MATH1",
      takeaway:
        "Mathematical Analysis extends the single-variable calculus from CALC into multi-dimensional and complex domains. It covers sequences, series, functions of several variables, multiple integrals, and introductory complex analysis — the mathematical toolkit for advanced engineering theory.",
      mainTopics: [
        "Sequences and series — convergence tests, power series",
        "Functions of several variables — partial derivatives, gradients",
        "Multiple integrals — double and triple integrals, coordinate transforms",
        "Vector calculus — line and surface integrals, Green's, Stokes', divergence theorems",
        "Complex analysis — complex numbers, analytic functions, contour integration",
        "Applications — engineering problems in 2D/3D fields and potentials",
      ],
      whyMatters:
        "MATH1 is the direct prerequisite for MATH3 (Fourier/Complex Analysis), MATH4 (Differential Equations), MATH6 (Numerical Methods I), and PHYS2 (Electromagnetism). It provides the mathematical depth needed to understand Maxwell's equations, signal transforms, and field theory in later semesters.",
      illustration: "math1-analysis.jpg",
      illustrationAlt: "3D surface plot of a multivariable function with gradient vectors shown on the surface",
    },

    MATH2: {
      courseCode: "MATH2",
      takeaway:
        "Vector and Tensor Analysis is the mathematical language of electromagnetism, fluid dynamics, and continuum mechanics. It covers the differential and integral calculus of vector fields — gradient, divergence, curl — and introduces tensor notation used in advanced physics and engineering.",
      mainTopics: [
        "Vector fields — gradient, divergence, curl — definitions and physical meaning",
        "Line, surface, and volume integrals — parameterization and evaluation",
        "Integral theorems — Green's, Stokes', divergence — connecting local and global",
        "Curvilinear coordinates — cylindrical and spherical systems",
        "Tensor fundamentals — notation, transformation laws, metric tensors",
        "Applications — electromagnetic fields, fluid flow, stress analysis",
      ],
      whyMatters:
        "MATH2 is the mathematical spine of EEE9 (Applied Electrodynamics), EEE10 (Antennas), and EEE11 (EMC). Maxwell's equations are expressed in the language of vector calculus, and tensor analysis appears in advanced materials and field theory. It's also the prerequisite for MATH5 (Probability and Statistics).",
      illustration: "math2-vector-analysis.jpg",
      illustrationAlt: "Vector field visualization showing divergence (source/sink) and curl (rotation) of a 2D vector field",
    },

    MATH3: {
      courseCode: "MATH3",
      takeaway:
        "Complex Analysis, Fourier Analysis gives you the mathematical tools to work with signals and systems in the frequency domain. Complex analysis provides powerful integration techniques, while Fourier and Laplace transforms are the foundation of modern signal processing and communication theory.",
      mainTopics: [
        "Complex functions — analyticity, Cauchy-Riemann equations",
        "Contour integration — residue theorem, evaluation of real integrals",
        "Fourier series — periodic signals, harmonics, convergence",
        "Fourier transform — non-periodic signals, spectrum, properties",
        "Laplace transform — solving ODEs, transfer functions, stability",
        "Applications — filter design, system analysis, signal processing",
      ],
      whyMatters:
        "Fourier and Laplace transforms are everywhere in electronics — from analysing amplifier frequency response (EEE2, EEE6) to understanding signal bandwidth (EEE5) and designing communication systems (EEE9, EEE10). This course gives you the mathematical language to work in both time and frequency domains.",
      illustration: "math3-fourier.png",
      illustrationAlt: "Time-domain signal and its Fourier transform showing conversion between time and frequency domains",
    },

    MATH4: {
      courseCode: "MATH4",
      takeaway:
        "Differential Equations teaches you how to model and solve dynamic systems — circuits that change over time, mechanical oscillations, electromagnetic field evolution. It's the mathematics of how things change, covering ODEs and PDEs with engineering applications.",
      mainTopics: [
        "First-order ODEs — separation, integrating factors, exact equations",
        "Higher-order linear ODEs — homogeneous and particular solutions",
        "Systems of ODEs — matrix methods, phase portraits, stability",
        "Laplace transform method — solving ODEs with initial conditions",
        "Partial differential equations — wave, heat, Laplace equations",
        "Boundary value problems — separation of variables, eigenfunctions",
      ],
      whyMatters:
        "Differential equations describe the transient behaviour of circuits (EEE1, EEE2), wave propagation (EEE9), heat dissipation in electronics (EEE6), and countless other engineering phenomena. MATH4 builds directly into MATH6 (Numerical Methods), where you learn to solve these equations computationally.",
      illustration: "math4-diff-eq.jpg",
      illustrationAlt: "Phase portrait of a damped harmonic oscillator showing spiral trajectory towards equilibrium point",
    },

    MATH5: {
      courseCode: "MATH5",
      takeaway:
        "Probability and Statistics provides the mathematical framework for dealing with uncertainty, noise, and data — essential for modern electronics, communications, and machine learning. It covers random variables, distributions, estimation, and hypothesis testing.",
      mainTopics: [
        "Probability theory — sample spaces, axioms, conditional probability",
        "Random variables — discrete and continuous, PDFs, CDFs",
        "Expected values — mean, variance, moments, moment-generating functions",
        "Sampling and estimation — confidence intervals, maximum likelihood",
        "Hypothesis testing — t-tests, chi-square, p-values",
        "Regression and correlation — linear models, least squares, residuals",
      ],
      whyMatters:
        "Statistics is essential for understanding noise in electronic systems, signal detection theory (EEE5), reliability engineering, and data analysis in any experimental context. It also forms the mathematical foundation for machine learning and AI applications in later semesters or graduate study.",
      illustration: "math5-statistics.jpg",
      illustrationAlt: "Normal distribution (bell curve) with shaded confidence intervals and a scatter plot with linear regression line",
    },

    MATH6: {
      courseCode: "MATH6",
      takeaway:
        "Numerical Methods I bridges the gap between mathematical theory and computational practice. When analytical solutions are impossible (which is most real-world cases), numerical methods provide approximate solutions through interpolation, integration, and linear system solving.",
      mainTopics: [
        "Interpolation and approximation — Lagrange, splines, least squares",
        "Numerical integration — trapezoidal, Simpson's, Gaussian quadrature",
        "Solving linear systems — LU decomposition, iterative methods",
        "Solving nonlinear equations — Newton-Raphson, bisection, fixed-point",
        "Numerical ODEs — Euler, Runge-Kutta, multistep methods",
        "Introduction to computational algorithms — accuracy, stability, complexity",
      ],
      whyMatters:
        "Numerical methods are how real engineering gets done — circuit simulators (SPICE), field solvers, and signal processing tools all rely on the algorithms taught here. MATH6 is the direct prerequisite for MATH7 (Numerical Methods II) and complements COMP1 (Matlab) with deeper algorithmic understanding.",
      illustration: "math6-numerical-1.jpg",
      illustrationAlt: "Comparison of exact analytical solution vs numerical approximation for an ODE, showing Euler and Runge-Kutta steps",
    },

    MATH7: {
      courseCode: "MATH7",
      takeaway:
        "Numerical Methods II extends computational techniques to advanced engineering problems: partial differential equations, optimization, eigenvalue problems, and computational modeling. It's where mathematics meets real simulation.",
      mainTopics: [
        "Partial differential equations — finite difference and finite element methods",
        "Eigenvalue problems — QR algorithm, power method, applications",
        "Optimization — gradient descent, constrained optimization, linear programming",
        "Advanced numerical techniques — FFT, Monte Carlo methods",
        "Computational modeling — discretization, mesh generation, convergence",
        "Engineering applications — field simulation, structural analysis, heat transfer",
      ],
      whyMatters:
        "This course prepares you for real-world simulation work — from electromagnetic field solvers (used in EEE9–EEE11) to circuit simulation and signal processing. The PDE and FFT techniques directly apply to wave propagation, antenna design, and digital signal processing in your specialisation courses.",
      illustration: "math7-numerical-2.png",
      illustrationAlt: "Finite element mesh of a turbine blade with colour-coded temperature distribution from a heat transfer simulation",
    },

    LANG1: {
      courseCode: "LANG1",
      takeaway:
        "Language 1 (English) builds the academic English skills needed to succeed in a technical university programme — reading comprehension, academic writing, research terminology, and oral presentation. It's the communication foundation for all courses.",
      mainTopics: [
        "Academic reading — technical texts, research papers, critical analysis",
        "Academic writing — essays, reports, summaries, citations (APA/IEEE)",
        "Technical vocabulary — engineering and scientific terminology",
        "Oral presentation — structuring talks, visual aids, Q&A",
        "Listening comprehension — lectures, discussions, technical podcasts",
        "Research skills — library resources, source evaluation, referencing",
      ],
      whyMatters:
        "Clear technical communication is essential for writing lab reports, project documentation, research papers, and your senior thesis. This course also prepares you for LANG2 (Advanced English) and supports every course where you need to read, write, or present in English.",
    },

    LANG2: {
      courseCode: "LANG2",
      takeaway:
        "Language 2 (English) extends your academic English to professional and technical contexts. You'll focus on scientific writing, conference presentations, technical documentation, and the specialised language of electronics and engineering.",
      mainTopics: [
        "Scientific writing — abstracts, journal articles, technical reports",
        "Conference presentation — slide design, delivery, handling questions",
        "Technical documentation — datasheets, manuals, specifications",
        "Professional correspondence — emails, proposals, cover letters",
        "Research ethics — plagiarism, citation, academic integrity",
        "IELTS/TOEFL preparation — exam strategies if needed",
      ],
      whyMatters:
        "Professional English is essential for reading datasheets, writing project documentation, presenting at conferences, and publishing research. It prepares you for the communication demands of EEE14 (Senior Project I) and EEE15 (Senior Project II).",
    },

    ICT: {
      courseCode: "ICT",
      takeaway:
        "ICT Literacy provides the digital skills foundation for all technology-driven coursework. You'll learn computer basics, operating systems, office productivity tools, and digital literacy — the practical IT competence every engineer needs.",
      mainTopics: [
        "Computer hardware basics — CPU, memory, storage, peripherals",
        "Operating systems — Windows/Linux file management, command line",
        "Office productivity — word processing, spreadsheets, presentations",
        "Internet and networking basics — browsers, email, cloud services",
        "Digital literacy — cybersecurity, data privacy, digital ethics",
        "Information retrieval — search engines, academic databases",
      ],
      whyMatters:
        "ICT skills are assumed in every subsequent course — writing reports (LANG1/LANG2), using Matlab (COMP1), and working with engineering software (EEE6, EEE14). This course ensures you have the basic digital fluency to navigate the programme.",
    },

    GEO: {
      courseCode: "GEO",
      takeaway:
        "Georgian for Academic Purposes develops advanced Georgian language skills for academic and professional settings — formal writing, research terminology, and discipline-specific vocabulary needed for technical communication in Georgian.",
      mainTopics: [
        "Advanced grammar — complex sentences, formal register",
        "Academic vocabulary — engineering and scientific terminology",
        "Research writing — abstracts, literature reviews, formal reports",
        "Formal correspondence — letters, applications, administrative texts",
        "Presentation skills — academic presentations in Georgian",
        "Technical translation — Georgian/English terminology equivalence",
      ],
      whyMatters:
        "Georgian is the language of local industry, government documentation, and professional registration. Strong academic Georgian is essential for internships, industry collaborations, and working in the Georgian engineering sector after graduation.",
    },

    PHYS1: {
      courseCode: "PHYS1",
      takeaway:
        "Applied Physics: Mechanics and Molecular Physics gives you the classical physics foundation for all engineering. It covers Newtonian mechanics (motion, forces, energy, momentum) and molecular physics (kinetic theory, thermodynamics) — the physical laws that govern all engineering systems.",
      mainTopics: [
        "Newton's laws — kinematics, dynamics, friction, circular motion",
        "Work and energy — conservation, potential/kinetic energy, power",
        "Momentum and collisions — impulse, conservation, elastic/inelastic",
        "Oscillations — simple harmonic motion, pendulums, damping",
        "Kinetic theory — ideal gases, temperature, pressure",
        "Thermodynamics — first and second laws, heat engines, entropy",
      ],
      whyMatters:
        "Mechanics and thermodynamics are the foundation of PHYS2 (Electromagnetism), PHYS3 (Optics), and PHYS4 (Atomic Physics). The problem-solving skills you develop here also transfer directly to circuit analysis (EEE1) and signal theory (EEE5). Laboratory experience is included.",
      illustration: "phys1-mechanics.jpg",
      illustrationAlt: "Free-body diagram showing forces acting on a block on an inclined plane with friction",
    },

    PHYS2: {
      courseCode: "PHYS2",
      takeaway:
        "Applied Physics: Electromagnetism covers the theory of electric and magnetic fields at rest and in motion — electrostatics, magnetostatics, Maxwell's equations, and electromagnetic waves. It's the physics half of your electrical engineering education.",
      mainTopics: [
        "Electrostatics — Coulomb's law, electric field, Gauss's law, potential",
        "Conductors and dielectrics — capacitance, polarization, energy storage",
        "Magnetostatics — Biot-Savart, Ampere's law, magnetic materials",
        "Electromagnetic induction — Faraday's law, Lenz, inductance",
        "Maxwell's equations — integral and differential form, displacement current",
        "Electromagnetic waves — wave equation, spectrum, energy transport",
      ],
      whyMatters:
        "Electromagnetism is the physical foundation for all your EEE courses — circuits (EEE1–EEE2), electronics (EEE3), electrodynamics (EEE9), antennas (EEE10), and EMC (EEE11). Maxwell's equations are the single most important set of equations in electrical engineering.",
      illustration: "phys2-electromagnetism.jpg",
      illustrationAlt: "Illustration of electric field lines between charged plates and magnetic field lines around a current-carrying wire",
    },

    PHYS3: {
      courseCode: "PHYS3",
      takeaway:
        "Applied Physics: Optics covers the behaviour of light — reflection, refraction, diffraction, interference, and polarization. It bridges classical wave optics and modern applications in measurement, imaging, and optical communication.",
      mainTopics: [
        "Geometrical optics — ray tracing, lenses, mirrors, optical instruments",
        "Wave optics — Huygens' principle, wavefronts, coherence",
        "Interference — Young's double slit, thin films, interferometers",
        "Diffraction — single slit, gratings, resolution limits",
        "Polarization — linear, circular, elliptical, applications",
        "Optical instruments — microscopes, telescopes, spectrometers",
      ],
      whyMatters:
        "Optics is essential for understanding sensors (EEE7), laser-based measurement, fibre-optic communications, and imaging systems. It also connects to PHYS4 (Atomic Physics) through spectroscopy and quantum optics.",
      illustration: "phys3-optics.png",
      illustrationAlt: "Ray diagram showing refraction through a convex lens with focal point and image formation",
    },

    PHYS4: {
      courseCode: "PHYS4",
      takeaway:
        "Applied Physics: Atomic Physics takes you inside the atom — from the Bohr model to quantum mechanics, atomic spectra, and solid-state physics. It explains the quantum behaviour that underpins all modern semiconductor electronics.",
      mainTopics: [
        "Bohr model — atomic structure, energy levels, quantization",
        "Quantum mechanics basics — wave-particle duality, Schrödinger equation",
        "Atomic spectra — absorption/emission, hydrogen spectrum",
        "Solid-state physics — crystal structure, band theory, Fermi level",
        "Semiconductor physics — doping, carriers, pn junctions",
        "Applications — LEDs, lasers, photodetectors, solar cells",
      ],
      whyMatters:
        "Atomic physics is the bridge between classical physics and the quantum world of semiconductors. It directly feeds into EEE8 (Electronic Materials and Devices) and is essential for understanding how transistors, LEDs, and lasers work at the fundamental level.",
      illustration: "phys4-atomic.jpg",
      illustrationAlt: "Bohr model of the atom with electron energy levels and photon emission transitions",
    },

    EEE5: {
      courseCode: "EEE5",
      takeaway:
        "Linear Systems and Signal Theory is the mathematical backbone of modern electronics and communications. It covers continuous and discrete-time signals, time and frequency domain analysis, convolution, Fourier/Laplace transforms, and the fundamentals of digital signal processing.",
      mainTopics: [
        "Signal classification — continuous/discrete, periodic, energy/power",
        "Linear time-invariant (LTI) systems — impulse response, convolution",
        "Fourier analysis — series, transform, frequency response",
        "Laplace transform — transfer functions, poles/zeros, stability",
        "Sampling theorem — Nyquist rate, aliasing, reconstruction",
        "Introduction to DSP — digital filters, FFT, applications",
      ],
      whyMatters:
        "Signal theory is the language of communications, audio processing, and control systems. It's the direct prerequisite for understanding EEE9 (Electrodynamics), EEE10 (Antennas), and every course involving frequency-domain analysis. The mathematical tools here are used throughout the rest of the programme.",
      illustration: "eee05-signal-theory.png",
      illustrationAlt: "Block diagram of an LTI system showing input signal, impulse response, and output via convolution",
    },

    EEE7: {
      courseCode: "EEE7",
      takeaway:
        "Laboratory: Electronic Devices and Sensors Systems is the hands-on application of everything you've learned in EEE1–EEE6. You'll work with real measurement equipment, sensors, actuators, data acquisition systems, and learn how to integrate electronic components into working systems.",
      mainTopics: [
        "Measurement techniques — oscilloscope, multimeter, signal generator",
        "Sensor fundamentals — temperature, pressure, light, magnetic, motion",
        "Actuators — motors, solenoids, relays, piezoelectric devices",
        "Data acquisition — ADC/DAC, sampling, interfacing, logging",
        "Signal conditioning — amplification, filtering, isolation",
        "System integration — combining sensors, processing, and actuation",
      ],
      whyMatters:
        "This is the lab course where theory becomes practice — you'll physically build and test circuits, work with sensors, and integrate systems. The skills are directly applicable to EEE14 (Senior Project I), EEE15 (Senior Project II), and any industrial engineering role.",
      illustration: "eee07-sensors-lab.jpg",
      illustrationAlt: "Laboratory setup with oscilloscope, breadboard circuit, and various sensors connected to a data acquisition module",
    },

    EEE8: {
      courseCode: "EEE8",
      takeaway:
        "Electronic Materials and Devices explores the materials science behind electronic components — semiconductors, dielectrics, conductors, and magnetic materials. It explains how material properties determine device behaviour and why we use specific materials for specific applications.",
      mainTopics: [
        "Semiconductor physics — band structure, carriers, doping",
        "Dielectric materials — polarization, breakdown, capacitors",
        "Conductor materials — resistivity, skin effect, interconnect metals",
        "Magnetic materials — hysteresis, ferrites, transformers, inductors",
        "Device physics — pn junctions, Schottky barriers, heterojunctions",
        "Optoelectronic materials — LEDs, lasers, photodetectors, solar cells",
      ],
      whyMatters:
        "Understanding materials is essential for EEE12 (Microelectronic Circuit Design) and for any career in semiconductor manufacturing, device engineering, or advanced electronics. It connects the physics from PHYS4 (Atomic Physics) to the practical device world.",
      illustration: "eee08-materials.png",
      illustrationAlt: "Cross-section of a silicon wafer showing different doped regions, metal layers, and dielectric insulation layers",
    },

    EEE10: {
      courseCode: "EEE10",
      takeaway:
        "Antennas and EM Wave Propagation covers the theory and practice of antennas — basic parameters, antenna arrays, common antenna types — and how electromagnetic waves propagate through different media. It's the culmination of your electromagnetics sequence.",
      mainTopics: [
        "Antenna fundamentals — radiation pattern, gain, directivity, impedance",
        "Basic antenna types — dipole, monopole, patch, horn, parabolic",
        "Antenna arrays — beamforming, phased arrays, grating lobes",
        "Wave propagation — free space, ground wave, sky wave, fading",
        "Guided waves — transmission lines, waveguides, impedance matching",
        "Wireless systems — link budget, Friis equation, system design",
      ],
      whyMatters:
        "Antennas are the interface between electronic circuits and the wireless world. This course is essential for any career in telecommunications, radar, satellite communications, IoT, or wireless sensor networks. It builds directly on EEE9 (Applied Electrodynamics).",
      illustration: "eee10-antennas.png",
      illustrationAlt: "Radiation pattern diagram of a half-wave dipole antenna showing 3D polar plot with gain lobes",
    },

    EEE11: {
      courseCode: "EEE11",
      takeaway:
        "Basics of Electromagnetic Compatibility (EMC) teaches you how to design electronic systems that don't interfere with each other. It covers interference sources, coupling mechanisms, shielding, grounding, and filtering — essential knowledge for any practising electronics engineer.",
      mainTopics: [
        "EMC fundamentals — interference sources, susceptibility, coupling",
        "Conducted emissions — power line noise, common-mode, differential-mode",
        "Radiated emissions — antenna coupling, crosstalk, shielding effectiveness",
        "Grounding techniques — single-point, multi-point, ground planes",
        "Filtering — EMI filters, ferrite beads, decoupling capacitors",
        "EMC standards — FCC, CISPR, MIL-STD, testing and certification",
      ],
      whyMatters:
        "EMC is a legal requirement for all electronic products sold globally. Every practising electronics engineer must understand EMC principles to pass certification and ensure their designs don't interfere with other devices. This is highly relevant for Senior Project (EEE14/EEE15) designs.",
      illustration: "eee11-emc.png",
      illustrationAlt: "Diagram showing coupling paths between a noise source and victim circuit: conducted, radiated, capacitive, and inductive coupling",
    },

    EEE14: {
      courseCode: "EEE14",
      takeaway:
        "Pre-Senior Design Project is the first phase of your capstone — where you define an engineering problem, research existing solutions, develop a design methodology, simulate your approach, and create a preliminary implementation plan. It's the transition from student to engineer.",
      mainTopics: [
        "Problem definition — needs assessment, requirements specification",
        "Literature review — prior work, standards, patents, best practices",
        "System design — block diagrams, component selection, architecture",
        "Simulation — circuit simulation, system modelling, verification",
        "Project planning — timeline, budget, resources, risk assessment",
        "Documentation — design document, progress reports, presentations",
      ],
      whyMatters:
        "This course prepares you for EEE15 (Senior Design Project II), where you'll build and test your design. The capstone project is the culmination of your entire programme and a key portfolio piece for employers.",
      illustration: "eee14-senior-project-1.png",
      illustrationAlt: "Engineering design process flowchart: requirements → research → design → simulate → prototype → test",
    },

    EEE15: {
      courseCode: "EEE15",
      takeaway:
        "Senior Design Project is the final phase of your capstone — you build, test, and present the system you designed in EEE14. This is the culmination of your entire engineering education, demonstrating all the skills you've developed across eight semesters.",
      mainTopics: [
        "Implementation — PCB design, assembly, firmware development, integration",
        "Testing — unit testing, system testing, performance verification",
        "Troubleshooting — debugging hardware and software, iteration",
        "Documentation — final report, schematics, user manual",
        "Presentation — final demo, poster, oral defence",
        "Reflection — lessons learned, future improvements, professional growth",
      ],
      whyMatters:
        "The senior project is your capstone achievement — it demonstrates your competence as an engineer to employers, graduate schools, and professional bodies. It integrates knowledge from every course in the programme and is often the centrepiece of your professional portfolio.",
      illustration: "eee15-senior-project-2.jpg",
      illustrationAlt: "Completed prototype PCB on a workbench with oscilloscope probes connected, showing the final working system",
    },
};