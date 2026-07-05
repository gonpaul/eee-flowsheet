import type { Course } from "../types";

export const sampleCourses: Course[] = [
  // Semester 1
  { id: "cs101", code: "CS101", name: "Intro to Programming", semester: 1, credits: 3, prerequisites: [], description: "Fundamentals of programming using a modern language. Variables, control structures, functions, basic data structures, and introduction to algorithmic thinking." },
  { id: "math101", code: "MATH101", name: "Calculus I", semester: 1, credits: 4, prerequisites: [], description: "Limits, continuity, derivatives, and integrals of single-variable functions. Applications to optimization, related rates, and area problems." },
  { id: "phys101", code: "PHYS101", name: "Physics I", semester: 1, credits: 4, prerequisites: [], description: "Classical mechanics: kinematics, Newton's laws, work and energy, momentum, rotational motion, and gravitation. Includes laboratory component." },
  { id: "eng101", code: "ENG101", name: "English Composition", semester: 1, credits: 3, prerequisites: [], description: "Academic writing fundamentals: thesis development, essay structure, research methods, citation styles, and critical reading strategies." },

  // Semester 2
  { id: "cs102", code: "CS102", name: "Data Structures", semester: 2, credits: 3, prerequisites: ["cs101"], description: "Arrays, linked lists, stacks, queues, trees, hash tables, and graphs. Time/space complexity analysis. Recursive algorithms and sorting." },
  { id: "math102", code: "MATH102", name: "Calculus II", semester: 2, credits: 4, prerequisites: ["math101"], description: "Integration techniques, sequences and series, parametric equations, polar coordinates, and introduction to differential equations." },
  { id: "phys102", code: "PHYS102", name: "Physics II", semester: 2, credits: 4, prerequisites: ["phys101", "math101"], description: "Electricity and magnetism: electric fields, circuits, magnetic fields, electromagnetic induction, and Maxwell's equations. Laboratory included." },
  { id: "stat101", code: "STAT101", name: "Intro to Statistics", semester: 2, credits: 3, prerequisites: ["math101"], description: "Descriptive statistics, probability distributions, sampling, estimation, hypothesis testing, confidence intervals, and linear regression." },

  // Semester 3
  { id: "cs201", code: "CS201", name: "Algorithms", semester: 3, credits: 3, prerequisites: ["cs102", "math102"], description: "Algorithm design paradigms: divide-and-conquer, dynamic programming, greedy algorithms, graph algorithms. NP-completeness and approximation algorithms." },
  { id: "cs202", code: "CS202", name: "Computer Organization", semester: 3, credits: 3, prerequisites: ["cs101"], description: "Machine architecture: CPU, memory hierarchy, instruction sets, assembly language, pipelining, cache, virtual memory, and I/O systems." },
  { id: "math201", code: "MATH201", name: "Discrete Math", semester: 3, credits: 3, prerequisites: ["math101"], description: "Logic, proofs, set theory, combinatorics, graph theory, number theory, and discrete probability. Foundations for theoretical CS." },
  { id: "ee201", code: "EE201", name: "Digital Logic", semester: 3, credits: 3, prerequisites: ["phys102"], description: "Boolean algebra, logic gates, combinational and sequential circuits, finite state machines, and introduction to VHDL/Verilog." },

  // Semester 4
  { id: "cs203", code: "CS203", name: "Operating Systems", semester: 4, credits: 3, prerequisites: ["cs201", "cs202"], description: "Process management, scheduling, synchronization, deadlocks, memory management, file systems, virtualization, and security principles." },
  { id: "cs204", code: "CS204", name: "Database Systems", semester: 4, credits: 3, prerequisites: ["cs102"], description: "Relational model, SQL, normalization, transaction management, concurrency control, recovery, indexing, and query optimization." },
  { id: "cs205", code: "CS205", name: "Software Engineering", semester: 4, credits: 3, prerequisites: ["cs102"], description: "Software lifecycle, requirements engineering, design patterns, testing, version control, CI/CD, agile methodologies, and team collaboration." },
  { id: "math202", code: "MATH202", name: "Linear Algebra", semester: 4, credits: 3, prerequisites: ["math102"], description: "Vector spaces, linear transformations, eigenvalues/eigenvectors, matrix decompositions, and applications to CS and data science." },

  // Semester 5
  { id: "cs301", code: "CS301", name: "Computer Networks", semester: 5, credits: 3, prerequisites: ["cs203"], description: "Network architectures, protocols (TCP/IP, HTTP, DNS), routing, switching, wireless/mobile networks, network security, and performance analysis." },
  { id: "cs302", code: "CS302", name: "Compilers", semester: 5, credits: 3, prerequisites: ["cs201", "cs202"], description: "Lexical analysis, parsing, semantic analysis, intermediate representations, code generation, optimization, and runtime systems." },
  { id: "cs303", code: "CS303", name: "Machine Learning", semester: 5, credits: 3, prerequisites: ["cs201", "math201", "stat101"], description: "Supervised/unsupervised learning, linear models, neural networks, model evaluation, overfitting, regularization, and practical ML workflows." },
  { id: "cs304", code: "CS304", name: "Computer Graphics", semester: 5, credits: 3, prerequisites: ["cs201", "math202"], description: "2D/3D transformations, viewing pipeline, rasterization, shading models, texture mapping, ray tracing, and GPU programming basics." },

  // Semester 6
  { id: "cs305", code: "CS305", name: "Distributed Systems", semester: 6, credits: 3, prerequisites: ["cs301", "cs203"], description: "Distributed algorithms, consensus, replication, fault tolerance, CAP theorem, distributed databases, microservices, and cloud-native patterns." },
  { id: "cs306", code: "CS306", name: "Computer Security", semester: 6, credits: 3, prerequisites: ["cs203", "cs204"], description: "Threat modeling, cryptography, authentication, access control, network security, secure coding, vulnerability analysis, and security auditing." },
  { id: "cs307", code: "CS307", name: "AI & Robotics", semester: 6, credits: 3, prerequisites: ["cs303"], description: "Robot kinematics, motion planning, computer vision, reinforcement learning, sensor fusion, and autonomous systems integration." },
  { id: "cs308", code: "CS308", name: "Human-Computer Interaction", semester: 6, credits: 3, prerequisites: ["cs205"], description: "User-centered design, usability principles, interaction techniques, accessibility, evaluation methods, and prototyping tools." },

  // Semester 7
  { id: "cs401", code: "CS401", name: "Advanced Algorithms", semester: 7, credits: 3, prerequisites: ["cs302"], description: "Advanced graph algorithms, randomized algorithms, approximation algorithms, online algorithms, and computational geometry fundamentals." },
  { id: "cs402", code: "CS402", name: "Cloud Computing", semester: 7, credits: 3, prerequisites: ["cs305"], description: "Cloud architectures, virtualization, containers, orchestration (Kubernetes), serverless, distributed storage, and cloud economics." },
  { id: "cs403", code: "CS403", name: "Deep Learning", semester: 7, credits: 3, prerequisites: ["cs303", "math202"], description: "Deep neural networks, CNNs, RNNs, transformers, generative models, training techniques, and deployment at scale." },
  { id: "cs404", code: "CS404", name: "Senior Project I", semester: 7, credits: 3, prerequisites: ["cs306"], description: "Capstone project phase 1: problem definition, literature review, system design, project planning, and prototype implementation." },

  // Semester 8
  { id: "cs405", code: "CS405", name: "Quantum Computing", semester: 8, credits: 3, prerequisites: ["cs401", "phys102"], description: "Quantum mechanics basics, qubits, quantum gates, quantum algorithms (Shor, Grover), error correction, and NISQ-era programming." },
  { id: "cs406", code: "CS406", name: "Blockchain & Crypto", semester: 8, credits: 3, prerequisites: ["cs306", "math201"], description: "Cryptographic primitives, consensus mechanisms, smart contracts, DeFi, privacy coins, and blockchain scalability solutions." },
  { id: "cs407", code: "CS407", name: "Senior Project II", semester: 8, credits: 3, prerequisites: ["cs404"], description: "Capstone project phase 2: full implementation, testing, deployment, documentation, and final presentation/demo." },
  { id: "cs408", code: "CS408", name: "Ethics in Computing", semester: 8, credits: 3, prerequisites: [], description: "Professional ethics, algorithmic bias, privacy, intellectual property, social impact of AI, responsible innovation, and regulatory frameworks." },
];