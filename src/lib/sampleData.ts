import type { Course, Semester } from "../types";

export const sampleCourses: Course[] = [
  // ===== SEMESTER 1 =====
  // Faculty Mandatory (Core)
  {
    id: "lang1",
    code: "LANG1",
    name: "Language 1 (English)",
    semester: 1,
    credits: 5,
    prerequisites: [],
    isCore: true,
    category: "faculty_mandatory",
    description: "General English language course focusing on academic communication, reading comprehension, and writing skills for university-level study."
  },
  {
    id: "calc",
    code: "CALC",
    name: "Calculus",
    semester: 1,
    credits: 5,
    prerequisites: [],
    isCore: true,
    category: "faculty_mandatory",
    description: "Single-variable calculus: limits, continuity, derivatives, and integrals. Applications to optimization, related rates, and area problems."
  },
  {
    id: "ict",
    code: "ICT",
    name: "ICT Literacy",
    semester: 1,
    credits: 5,
    prerequisites: [],
    isCore: true,
    category: "faculty_mandatory",
    description: "Fundamentals of information and communication technology. Computer basics, operating systems, office productivity tools, and digital literacy."
  },
  // Faculty Optional (Elective) - choose 2 in S1
  {
    id: "laag",
    code: "LAAG",
    name: "Linear Algebra and Analytic Geometry",
    semester: 1,
    credits: 5,
    prerequisites: [],
    isCore: false,
    category: "faculty_elective",
    description: "Matrix algebra, determinants, vector spaces, linear transformations, eigenvalues/eigenvectors. Analytic geometry of lines, planes, and conic sections."
  },
  {
    id: "intelec",
    code: "INTELEC",
    name: "Introduction into Electronics",
    semester: 1,
    credits: 5,
    prerequisites: [],
    isCore: false,
    category: "faculty_elective",
    description: "Fundamental concepts of electronics: basic circuit elements, Ohm's law, Kirchhoff's laws, introduction to semiconductors, and simple electronic circuits."
  },

  // ===== SEMESTER 2 =====
  // Faculty Mandatory (Core)
  {
    id: "lang2",
    code: "LANG2",
    name: "Language 2 (English)",
    semester: 2,
    credits: 5,
    prerequisites: ["lang1"],
    isCore: true,
    category: "faculty_mandatory",
    description: "Advanced English language skills for technical and scientific contexts. Professional writing, presentations, and technical terminology."
  },
  {
    id: "geo",
    code: "GEO",
    name: "Georgian for Academic Purposes",
    semester: 2,
    credits: 5,
    prerequisites: [],
    isCore: true,
    category: "faculty_mandatory",
    description: "Georgian language for academic settings: advanced grammar, academic writing, research terminology, and formal communication skills."
  },
  // Faculty Optional (Elective) - choose 2 in S2 (total 4 across S1+S2)
  {
    id: "bprog",
    code: "BPROG",
    name: "Basics of Programming",
    semester: 2,
    credits: 5,
    prerequisites: [],
    isCore: false,
    category: "faculty_elective",
    description: "Introduction to programming concepts: algorithms, control structures, functions, arrays, and problem-solving. Hands-on programming in a modern language."
  },
  {
    id: "intphys",
    code: "INTPHYS",
    name: "Introduction into Physics",
    semester: 2,
    credits: 5,
    prerequisites: ["calc"],
    isCore: false,
    category: "faculty_elective",
    description: "Foundational physics principles: kinematics, dynamics, work and energy, momentum, and rotational motion. Laboratory component included."
  },
  {
    id: "intgeo",
    code: "INTGEO",
    name: "Introduction into Geography",
    semester: 2,
    credits: 5,
    prerequisites: [],
    isCore: false,
    category: "faculty_elective",
    description: "Physical and human geography: earth systems, climate, landforms, population, cultural geography, and GIS fundamentals."
  },
  {
    id: "intbio",
    code: "INTBIO",
    name: "Introduction into Biology",
    semester: 2,
    credits: 5,
    prerequisites: [],
    isCore: false,
    category: "faculty_elective",
    description: "Basic biological concepts: cell structure, genetics, evolution, ecology, and systems biology. Emphasis on interdisciplinary applications."
  },
  {
    id: "intchem",
    code: "INTCHEM",
    name: "Introduction into Chemistry",
    semester: 2,
    credits: 5,
    prerequisites: [],
    isCore: false,
    category: "faculty_elective",
    description: "Basic chemistry: atomic structure, chemical bonding, stoichiometry, thermodynamics, acids/bases, and organic chemistry fundamentals."
  },
  {
    id: "intgeol",
    code: "INTGEOL",
    name: "Introduction into Geology",
    semester: 2,
    credits: 5,
    prerequisites: [],
    isCore: false,
    category: "faculty_elective",
    description: "Earth science: minerals, rocks, plate tectonics, earth history, geological processes, and environmental geology."
  },

  // ===== SEMESTER 3 =====
  // Specialty Mandatory (Core)
  {
    id: "math1",
    code: "MATH1",
    name: "Mathematics for Electronics: Mathematical Analysis",
    semester: 3,
    credits: 5,
    prerequisites: ["calc"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Advanced calculus for engineering: sequences, series, functions of several variables, multiple integrals, and introductory complex analysis."
  },
  {
    id: "math2",
    code: "MATH2",
    name: "Mathematics for Electronics: Vector and Tensor Analysis",
    semester: 3,
    credits: 5,
    prerequisites: ["calc"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Vector calculus: gradient, divergence, curl, line/surface integrals. Tensor fundamentals and their application to electromagnetics."
  },
  {
    id: "phys1",
    code: "PHYS1",
    name: "Applied Physics: Mechanics and Molecular Physics",
    semester: 3,
    credits: 5,
    prerequisites: ["intphys", "calc"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Classical mechanics: Newton's laws, momentum, energy, oscillations. Molecular physics: kinetic theory, thermodynamics, and statistical mechanics. Laboratory included."
  },
  {
    id: "comp1",
    code: "COMP1",
    name: "Engineering Problem Solving with Matlab",
    semester: 3,
    credits: 5,
    prerequisites: ["calc", "bprog"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Matlab programming for engineering: matrix operations, data visualization, symbolic computing, numerical methods, and solving engineering problems."
  },
  {
    id: "comp2",
    code: "COMP2",
    name: "Programming Language C",
    semester: 3,
    credits: 5,
    prerequisites: ["calc", "bprog"],
    isCore: true,
    category: "specialty_mandatory",
    description: "C programming language: data types, control flow, functions, pointers, memory management, data structures, and embedded systems application."
  },
  {
    id: "eee1",
    code: "EEE1",
    name: "Electrical Circuits 1",
    semester: 3,
    credits: 5,
    prerequisites: ["intelec", "calc"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Basic circuit analysis: resistive circuits, nodal and mesh analysis, network theorems, operational amplifiers, and transients in RC/RL circuits."
  },

  // ===== SEMESTER 4 =====
  // Specialty Mandatory (Core)
  {
    id: "math3",
    code: "MATH3",
    name: "Mathematics for Electronics: Complex Analysis, Fourier Analysis",
    semester: 4,
    credits: 5,
    prerequisites: ["math1"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Complex analysis: analytic functions, contour integration, residues. Fourier series and transforms, Laplace transforms, applications to signal processing."
  },
  {
    id: "math4",
    code: "MATH4",
    name: "Mathematics for Electronics: Differential Equations",
    semester: 4,
    credits: 5,
    prerequisites: ["math1"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Ordinary and partial differential equations: first-order ODEs, higher-order linear ODEs, PDEs in engineering, boundary value problems, and solution techniques."
  },
  {
    id: "phys2",
    code: "PHYS2",
    name: "Applied Physics: Electromagnetism",
    semester: 4,
    credits: 5,
    prerequisites: ["phys1"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Electromagnetic theory: electrostatics, magnetostatics, Maxwell's equations, electromagnetic waves, and applications in engineering. Laboratory included."
  },
  {
    id: "phys3",
    code: "PHYS3",
    name: "Applied Physics: Optics",
    semester: 4,
    credits: 5,
    prerequisites: ["phys1", "math1"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Geometrical and physical optics: reflection, refraction, diffraction, interference, polarization, and optical instruments. Laboratory included."
  },
  {
    id: "eee2",
    code: "EEE2",
    name: "Electrical Circuits 2",
    semester: 4,
    credits: 5,
    prerequisites: ["eee1"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Advanced circuit analysis: sinusoidal steady-state, phasors, power in AC circuits, frequency response, filters, and two-port networks."
  },
  {
    id: "eee3",
    code: "EEE3",
    name: "Electronics",
    semester: 4,
    credits: 5,
    prerequisites: ["eee1", "intelec"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Semiconductor devices: diodes, BJTs, FETs. Basic amplifier circuits, operational amplifiers, and applications of electronics in engineering."
  },

  // ===== SEMESTER 5 =====
  // Specialty Mandatory (Core)
  {
    id: "math5",
    code: "MATH5",
    name: "Mathematics for Electronics: Probability and Statistics",
    semester: 5,
    credits: 5,
    prerequisites: ["math2"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Probability theory: random variables, distributions, expected values. Statistical inference: estimation, hypothesis testing, regression, and applications to engineering."
  },
  {
    id: "phys4",
    code: "PHYS4",
    name: "Applied Physics: Atomic Physics",
    semester: 5,
    credits: 5,
    prerequisites: ["phys1"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Atomic structure: Bohr model, quantum mechanics basics, atomic spectra, solid-state physics, and applications in electronics."
  },
  {
    id: "eee4",
    code: "EEE4",
    name: "Digital Systems",
    semester: 5,
    credits: 5,
    prerequisites: ["eee3"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Digital logic design: combinational and sequential circuits, finite state machines, memory elements, and introduction to VHDL/Verilog for digital system design."
  },
  {
    id: "eee5",
    code: "EEE5",
    name: "Linear Systems and Signal Theory",
    semester: 5,
    credits: 5,
    prerequisites: ["math2", "math4", "eee2"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Continuous and discrete time signals and systems. Time and frequency domain analysis, convolution, Fourier/Laplace transforms, and digital signal processing fundamentals."
  },
  {
    id: "eee6",
    code: "EEE6",
    name: "Applied Electronics",
    semester: 5,
    credits: 5,
    prerequisites: ["eee1", "eee3", "eee5"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Practical electronics: design and analysis of electronic circuits, power supplies, filters, oscillators, and their applications in electronic systems."
  },
  {
    id: "eee7",
    code: "EEE7",
    name: "Laboratory: Electronic Devices and Sensors Systems",
    semester: 5,
    credits: 5,
    prerequisites: ["eee3", "eee4"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Hands-on laboratory course: measurement techniques, sensors, actuators, data acquisition, and system integration."
  },

  // ===== SEMESTER 6 =====
  // Specialty Mandatory (Core)
  {
    id: "math6",
    code: "MATH6",
    name: "Mathematics for Electronics: Numerical Methods I",
    semester: 6,
    credits: 5,
    prerequisites: ["math1", "math4"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Numerical methods for engineering: interpolation, numerical integration, solving ODEs, linear systems, and introduction to computational algorithms."
  },
  {
    id: "math7",
    code: "MATH7",
    name: "Mathematics for Electronics: Numerical Methods II",
    semester: 6,
    credits: 5,
    prerequisites: ["math6"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Advanced numerical techniques: PDEs, optimization, eigenvalue problems, and computational modeling for engineering applications."
  },
  {
    id: "eee8",
    code: "EEE8",
    name: "Electronic Materials and Devices",
    semester: 6,
    credits: 5,
    prerequisites: ["phys2", "phys4"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Materials science for electronics: semiconductors, dielectrics, conductors, magnetic materials. Device physics: diodes, transistors, and optoelectronic devices."
  },
  {
    id: "eee9",
    code: "EEE9",
    name: "Applied Electrodynamics",
    semester: 6,
    credits: 5,
    prerequisites: ["phys2", "math2", "math3", "math4"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Maxwell's equations, wave propagation, radiation, and engineering applications of electrodynamics, including waveguides and antenna theory."
  },
  {
    id: "eee10",
    code: "EEE10",
    name: "Antennas and EM Wave Propagation",
    semester: 6,
    credits: 5,
    prerequisites: ["eee9"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Antenna theory: basic parameters, arrays, antenna types. Electromagnetic wave propagation in media, guided waves, and wireless communication systems."
  },
  {
    id: "eee11",
    code: "EEE11",
    name: "Basics of Electromagnetic Compatibility",
    semester: 6,
    credits: 5,
    prerequisites: ["eee2", "phys2"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Electromagnetic compatibility (EMC): interference sources, coupling mechanisms, shielding, grounding, filtering, and EMC standards."
  },

  // ===== SEMESTER 7 =====
  // Specialty Mandatory (Core)
  {
    id: "eee12",
    code: "EEE12",
    name: "Design of Microelectronic Circuits",
    semester: 7,
    credits: 5,
    prerequisites: ["eee2", "eee6"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Design of microelectronic circuits: analog and digital VLSI design, CMOS technology, layout, simulation, and manufacturing."
  },
  {
    id: "eee13",
    code: "EEE13",
    name: "Power Systems",
    semester: 7,
    credits: 5,
    prerequisites: ["phys2"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Electrical power systems: generation, transmission, distribution, power flow, fault analysis, protection, and power system stability."
  },
  {
    id: "eee14",
    code: "EEE14",
    name: "Pre-Senior Design Project",
    semester: 7,
    credits: 5,
    prerequisites: ["eee1", "eee2", "eee3", "eee4", "eee5", "eee6", "eee7", "eee8", "eee9", "eee10"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Capstone project phase 1: project definition, research, design methodology, simulation, and preliminary implementation."
  },
  // Specialty Optional (Elective) - choose 2 in S7 (total 4 across S7+S8)
  {
    id: "eee16",
    code: "EEE16",
    name: "Metrology",
    semester: 7,
    credits: 5,
    prerequisites: ["eee3", "eee4", "eee7"],
    isCore: false,
    category: "specialty_elective",
    description: "Measurement science: standards, calibration, uncertainty analysis, and measurement techniques for electrical and electronic quantities."
  },
  {
    id: "eee17",
    code: "EEE17",
    name: "Microprocessors and Basics of their Programming",
    semester: 7,
    credits: 5,
    prerequisites: ["comp2", "eee3", "eee4"],
    isCore: false,
    category: "specialty_elective",
    description: "Microprocessor architecture, programming, interfacing, and system design using assembly and C languages."
  },
  {
    id: "eee18",
    code: "EEE18",
    name: "Laboratory: Device Control",
    semester: 7,
    credits: 5,
    prerequisites: ["comp2", "eee3", "eee4"],
    isCore: false,
    category: "specialty_elective",
    description: "Hands-on course: control of devices via microcontrollers/processors, interfacing, sensors, actuators, and real-time applications."
  },
  {
    id: "eee20",
    code: "EEE20",
    name: "Laboratory: Computer Modeling and Data Visualization",
    semester: 7,
    credits: 5,
    prerequisites: ["comp1", "math4"],
    isCore: false,
    category: "specialty_elective",
    description: "Computer modeling and simulation using Matlab. Data visualization techniques for scientific and engineering data."
  },
  {
    id: "eee23",
    code: "EEE23",
    name: "Energy Conversion and Alternative Sources of Energy",
    semester: 7,
    credits: 5,
    prerequisites: ["phys2", "phys3", "phys4"],
    isCore: false,
    category: "specialty_elective",
    description: "Energy conversion principles: thermal, mechanical, electrical. Renewable energy sources: solar, wind, hydro, biomass, and their integration into energy systems."
  },
  {
    id: "eee24",
    code: "EEE24",
    name: "Project: Electronic Devices in Geophysics and Cosmophysics",
    semester: 7,
    credits: 5,
    prerequisites: ["eee21"],
    isCore: false,
    category: "specialty_elective",
    description: "Project-based course on electronic instrumentation for geophysics and cosmophysics applications."
  },
  {
    id: "eee25",
    code: "EEE25",
    name: "Digital System Design",
    semester: 7,
    credits: 5,
    prerequisites: ["eee4"],
    isCore: false,
    category: "specialty_elective",
    description: "Advanced digital system design with HDL, FPGA implementation, testing, and verification of complex digital systems."
  },
  {
    id: "eee26",
    code: "EEE26",
    name: "Modern Nanotechnologies",
    semester: 7,
    credits: 5,
    prerequisites: ["eee8"],
    isCore: false,
    category: "specialty_elective",
    description: "Introduction to nanotechnology: nanoscale materials, fabrication techniques, nanoelectronics, and applications in engineering."
  },

  // ===== SEMESTER 8 =====
  // Specialty Mandatory (Core)
  {
    id: "eee15",
    code: "EEE15",
    name: "Senior Design Project",
    semester: 8,
    credits: 5,
    prerequisites: ["eee11", "eee13", "eee14"],
    isCore: true,
    category: "specialty_mandatory",
    description: "Capstone project phase 2: full implementation, testing, system integration, and final presentation of the senior design project."
  },
  // Specialty Optional (Elective) - choose 2 in S8
  {
    id: "eee19",
    code: "EEE19",
    name: "Biomedical Research Electronic Devices",
    semester: 8,
    credits: 5,
    prerequisites: ["phys2", "eee3"],
    isCore: false,
    category: "specialty_elective",
    description: "Electronic instrumentation for biomedical research: biosensors, medical imaging systems, signal processing for biomedical applications, and safety standards."
  },
  {
    id: "eee21",
    code: "EEE21",
    name: "Basics of Applied Geophysics",
    semester: 8,
    credits: 5,
    prerequisites: ["phys3", "math1"],
    isCore: false,
    category: "specialty_elective",
    description: "Geophysical methods: seismology, gravimetry, magnetometry, electrical methods, and their application to resource exploration and environmental studies."
  },
  {
    id: "eee22",
    code: "EEE22",
    name: "Remote Sensing in Geophysics",
    semester: 8,
    credits: 5,
    prerequisites: ["eee21"],
    isCore: false,
    category: "specialty_elective",
    description: "Remote sensing techniques for geophysics: satellite imagery, aerial surveys, data processing and interpretation of geophysical data."
  },
  {
    id: "eee27",
    code: "EEE27",
    name: "Ecological Problems of Traditional and Alternative Energy",
    semester: 8,
    credits: 5,
    prerequisites: ["phys2", "phys3", "phys4"],
    isCore: false,
    category: "specialty_elective",
    description: "Environmental impact analysis of energy production: traditional fossil fuels and renewable sources, life cycle assessment, and sustainability issues."
  }
];

export const semesters: Semester[] = [
  {
    number: 1,
    mandatory_qty: 3,
    elective_qty: 2,
    elective_courses: ["LAAG", "INTELEC"],
    total_courses: 5,
    total_credits: 25,
  },
  {
    number: 2,
    mandatory_qty: 2,
    elective_qty: 2,
    elective_courses: ["BPROG", "INTPHYS", "INTGEO", "INTBIO", "INTCHEM", "INTGEOL"],
    total_courses: 4,
    total_credits: 20,
  },
  {
    number: 3,
    mandatory_qty: 6,
    elective_qty: 0,
    elective_courses: [],
    total_courses: 6,
    total_credits: 30,
  },
  {
    number: 4,
    mandatory_qty: 6,
    elective_qty: 0,
    elective_courses: [],
    total_courses: 6,
    total_credits: 30,
  },
  {
    number: 5,
    mandatory_qty: 6,
    elective_qty: 0,
    elective_courses: [],
    total_courses: 6,
    total_credits: 30,
  },
  {
    number: 6,
    mandatory_qty: 6,
    elective_qty: 0,
    elective_courses: [],
    total_courses: 6,
    total_credits: 30,
  },
  {
    number: 7,
    mandatory_qty: 3,
    elective_qty: 2,
    elective_courses: ["EEE16", "EEE17", "EEE18", "EEE20", "EEE23", "EEE24", "EEE25", "EEE26"],
    total_courses: 5,
    total_credits: 25,
  },
  {
    number: 8,
    mandatory_qty: 1,
    elective_qty: 2,
    elective_courses: ["EEE19", "EEE21", "EEE22", "EEE27"],
    total_courses: 3,
    total_credits: 15,
  },
];