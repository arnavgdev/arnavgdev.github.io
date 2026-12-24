// src/data/site.ts
// Every word on the site lives here. Components render from this file and hold no copy.
// To update the site later, edit this file only.

export const meta = {
  title: "Arnav Gupta",
  description:
    "Duke ECE and CS student. Research on P300 brain-computer interfaces (AAAI-26, NeurIPS 2026 workshop, Graz BCI Conference) and production software at CarMax and Big Fin Scientific.",
  url: "https://arnavgdev.github.io",
};

export const links = {
  email: "arnavg363@gmail.com",
  linkedin: "https://www.linkedin.com/in/arnavgdev/",
  github: "https://github.com/arnav-gupta-123",
  // No resume on the site for now. When public/resume.pdf exists, change this to
  // "/resume.pdf" and the header icon appears.
  resume: null as string | null,
  source: "https://github.com/arnavgdev/arnavgdev.github.io",
};

export const hero = {
  name: "Arnav Gupta",
  // Typed line under the name. Cycles in this order.
  typed: ["ML researcher", "Software engineer, AI agents and mobile apps", "Founder, Kidz Code NC"],
  bio: "I study electrical & computer engineering and computer science at Duke, and I work on two sides of applied machine learning. In the Duke Applied Machine Learning Lab I research P300 brain-computer interfaces, the spellers that let people with ALS type using brain signals. Outside the lab I build production software, including an AI incident-investigation platform at CarMax and a field-data app used by agencies such as USGS and NOAA.",
  // Plain text and links, in reading order.
  reach: [
    "Feel free to reach out on ",
    { label: "email", href: `mailto:${links.email}` },
    " or connect on ",
    { label: "LinkedIn", href: links.linkedin },
    ".",
  ],
};

// ---------------------------------------------------------------------------
// Timeline
// ---------------------------------------------------------------------------

export type Track = "research" | "build";
export type Kind = "role" | "milestone";

export interface TimelineEntry {
  id: string; // anchor, e.g. /#carmax
  track: Track; // research = left of the spine, build = right
  kind: Kind; // role = filled node; milestone = hollow node, never expands
  start: string; // "YYYY-MM". Used for sorting and for the year band. Not shown.
  end: string | null; // null = ongoing. Ongoing entries also appear in the "now" band.
  date: string; // the text shown
  title: string;
  org: string;
  place?: string;
  logo?: string; // a file in src/assets/logos, without the .png
  summary?: string; // always visible
  highlight?: string; // always visible, full-contrast text
  details?: string[]; // shown when expanded
  stack?: string[]; // shown when expanded
  link?: { label: string; href: string };
}

export const tracks: Record<Track, string> = {
  research: "Research and Academics",
  build: "Engineering and Ventures",
};

export const timeline: TimelineEntry[] = [
  {
    id: "ta-cs372",
    logo: "duke",
    track: "research",
    kind: "role",
    start: "2027-01",
    end: "2027-05",
    date: "Spring 2027",
    title: "Teaching Assistant, CS 372",
    org: "Duke University",
    summary: "Introduction to Applied Machine Learning.",
  },
  {
    id: "neurips-2026",
    track: "research",
    kind: "milestone",
    start: "2026-12",
    end: "2026-12",
    date: "Dec 2026",
    title: "Workshop paper at NeurIPS 2026",
    org: "Foundation Models for the Brain and Body",
    summary: "Co-author of the paper presenting bigP3BCI, an open P300 speller dataset.",
    link: { label: "Publications", href: "#publications" },
  },
  {
    id: "graz-2026",
    track: "research",
    kind: "milestone",
    start: "2026-09",
    end: "2026-09",
    date: "Sep 2026",
    title: "Paper and poster at the 10th Graz BCI Conference",
    org: "Graz, Austria",
    summary: "First author. How priors from generic models affect calibrating a P300 BCI to a new user.",
    link: { label: "Publications", href: "#publications" },
  },
  {
    id: "sydney",
    logo: "sydney",
    track: "research",
    kind: "role",
    start: "2026-07",
    end: "2026-12",
    date: "Jul – Dec 2026",
    title: "Exchange semester",
    org: "University of Sydney",
    summary:
      "Operating systems, electronic circuits, and UX research, while continuing Duke research across a time difference of up to 16 hours.",
  },
  {
    id: "carmax",
    logo: "carmax",
    track: "build",
    kind: "role",
    start: "2026-05",
    end: "2026-07",
    date: "May – Jul 2026",
    title: "Software Engineering Intern, Contact Center Technology",
    org: "CarMax",
    place: "Richmond, VA",
    summary: "Built CCT Insights, an AI incident-investigation platform on Azure.",
    highlight:
      "Triage that took 30 minutes to several hours now finishes in minutes with no one in the loop: a projected $8,300/day of engineering time reclaimed.",
    details: [
      "Built an agentic knowledge system that generates a ChromaDB vector database per repository for semantic code search, aware of cross-service relationships and of dev, staging, and prod environments.",
      "Ran the evaluation of LangGraph for workflows that revisit earlier steps, then migrated the whole architecture onto it as the team standard.",
      "Built two CrewAI agents, one for Azure resource utilization and one for Azure OpenAI performance, plus the alert router that takes an alert from ingestion through workflow selection, Cosmos DB persistence, and email notification.",
      "Stood up the dev environment on Azure Functions with its DevOps pipeline, API-key authentication, and cache keys encrypted at rest. Wrote the unit tests and a React UI for past investigations.",
      "Received a return offer.",
    ],
    stack: ["Python", "LangGraph", "CrewAI", "ChromaDB", "Azure Functions", "Cosmos DB", "Redis", "React"],
  },
  {
    id: "aaai-26",
    track: "research",
    kind: "milestone",
    start: "2026-01",
    end: "2026-01",
    date: "Jan 2026",
    title: "Student abstract at AAAI-26",
    org: "AAAI Conference on Artificial Intelligence",
    summary: "Co-first author. Training-data quality versus quantity for P300 BCIs in users with ALS.",
    link: { label: "Publications", href: "#publications" },
  },
  {
    id: "data-science-club",
    logo: "duke",
    track: "build",
    kind: "role",
    start: "2025-01",
    end: null,
    date: "2025 – present",
    title: "Co-founder and President",
    org: "Duke Data Science Club",
    summary: "A club for Kaggle and data science competitions.",
  },
  {
    id: "duke-aml",
    logo: "duke",
    track: "research",
    kind: "role",
    start: "2024-08",
    end: null,
    date: "Aug 2024 – present",
    title: "Undergraduate Researcher",
    org: "Duke Applied Machine Learning Lab",
    summary:
      "P300 brain-computer interfaces: classification pipelines over multi-channel EEG, and how models calibrate to a new user. Pratt Research Fellow, advised by Dr. Boyla Mainsah and Dr. Leslie Collins.",
    link: { label: "Read the research", href: "#research" },
  },
  {
    id: "duke",
    track: "research",
    kind: "milestone",
    start: "2024-08",
    end: "2028-05",
    date: "Fall 2024",
    title: "Started at Duke University",
    org: "B.S.E. Electrical & Computer Engineering (Machine Learning Concentration) and B.S. Computer Science, class of 2028",
  },
  {
    id: "big-fin",
    logo: "big-fin",
    track: "build",
    kind: "role",
    start: "2024-07",
    end: null,
    date: "Jul 2024 – present",
    title: "Software Engineer (part-time)",
    org: "Big Fin Scientific",
    place: "Raleigh, NC",
    summary:
      "Sole engineer on DCS LinkStream 2.0, a field-data collection platform used by 30+ enterprise and government customers, including USGS, NOAA, Marine Scotland, and Texas Parks & Wildlife.",
    details: [
      "Architected and built the app from the ground up in Kotlin and Jetpack Compose (Material 3, Clean Architecture), then led its migration to a cross-platform Flutter and Dart codebase with BLoC, Freezed, GoRouter, and GetIt.",
      "Designed the local persistence layer on SQLite with schema versioning and a five-level study hierarchy, and a file manager with recursive folders, breadcrumbs, and drag-and-drop.",
      "Built the client-side integration with field peripherals (PIT-tag readers, scales, calipers, label printers), including connection lifecycle and reconnection after dropout.",
      "Migrated the company's production web server across Ubuntu LTS releases. Traced recurring outages to MySQL out-of-memory events, after ruling out the firewall blocks and SSH login noise that looked like the cause, and tuned the server to stop them.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Flutter", "Dart", "SQLite", "MySQL", "Linux"],
  },
  {
    id: "unh-iol",
    logo: "unh-iol",
    track: "build",
    kind: "role",
    start: "2023-07",
    end: "2023-08",
    date: "Jul – Aug 2023",
    title: "Data Center Intern",
    org: "UNH InterOperability Laboratory",
    place: "Durham, NH",
    summary: "Automated the validation suite for enterprise solid-state drives from Samsung, Google, and Intel.",
    highlight: "Reduced total runtime by 80%.",
    details: [
      "Wrote the JSON log parser that extracts structured records from raw device output and flags anomalous or incomplete runs.",
      "Delivered a Flask dashboard with automated email alerts, giving engineers visibility across the device fleet.",
    ],
    stack: ["Python", "Flask"],
  },
  {
    id: "4th-vector",
    logo: "4th-vector",
    track: "build",
    kind: "role",
    start: "2023-03",
    end: "2024-07",
    date: "Mar 2023 – Jul 2024",
    title: "Machine Vision Intern",
    org: "4th Vector Technologies",
    place: "Raleigh, NC",
    summary:
      "Developed real-time 3D computer vision pipelines in Python and C++ with OpenCV, integrated with imaging hardware on production lines.",
    highlight:
      "Cut defect rates by 90% and delivered $100K+ in annual savings for clients including Bridgestone and GSK.",
    details: [
      "Consolidated fragmented operational data into normalized MySQL schemas and built internal web tooling on top, speeding up reporting workflows by 40%.",
    ],
    stack: ["Python", "C++", "OpenCV", "MySQL"],
  },
  {
    id: "uncw",
    logo: "uncw",
    track: "research",
    kind: "role",
    start: "2022-06",
    end: "2022-07",
    date: "Jun – Jul 2022",
    title: "Data Mining Research Assistant",
    org: "UNC Wilmington",
    summary: "Developed machine learning models that detect atrial fibrillation from single-lead ECG.",
    highlight: "94% accuracy.",
    details: [
      "Presented the work at four undergraduate research conferences: SNCURCS, SUMS at James Madison University, UNCG RMSC, and IMSSRS.",
      "Advised by Dr. Cuixian (Tracy) Chen.",
    ],
  },
  {
    id: "kidz-code",
    logo: "kidz-code",
    track: "build",
    kind: "role",
    start: "2021-07",
    end: null,
    date: "Jul 2021 – present",
    title: "Founder",
    org: "Kidz Code NC",
    summary: "A technical-education nonprofit I started in high school through cold outreach.",
    highlight: "It now reaches 150+ students.",
    details: [
      "The first curriculum was built around what I found interesting, and students quietly disengaged. I rebuilt it from retention data.",
    ],
  },
];

// ---------------------------------------------------------------------------
// Research
// ---------------------------------------------------------------------------

export const research = {
  intro:
    "I work in the Duke Applied Machine Learning Lab with Dr. Boyla Mainsah and Dr. Leslie Collins. Most of my research is on P300 brain-computer interfaces: classifying noisy EEG reliably, and working out how much a model can borrow from other people's data before it has to learn a new user.",
  // Each thread shows its title and summary, and expands to its points.
  threads: [
    {
      title: "P300 brain-computer interfaces",
      summary: "Classifying noisy EEG, and calibrating a model to a new user.",
      points: [
        "Built and maintain P300 classification pipelines in Python and PyTorch over 256 Hz multi-channel EEG: bandpass and notch filtering, artifact rejection, and model evaluation.",
        "Implemented and compared EEGNet and SWLDA, improving classification accuracy by about 12% under noisy conditions.",
        "Developed shrinkage LDA with Normal-Inverse-Wishart Bayesian sequential updates, evaluated in within-domain, cross-domain, and user-specific conditions drawn from the bigP3BCI dataset. This is the core of the Graz 2026 paper.",
        "Studied P300 BCI performance in users with ALS, comparing traditional and deep learning models.",
        "Built ERP visualization scripts in Python and MNE on an HPC cluster, and generated the publication figures and statistical analyses.",
      ],
    },
    {
      title: "Wearable signals and glucose spikes",
      summary: "Predicting glucose spikes from four asynchronous sensor streams.",
      points: [
        "Reconciled four asynchronous wearable data streams sampled at 4 to 64 Hz into one feature store: 48+ rolling-window features across 36,838 labeled observations with a 4.8% positive rate.",
        "Modeled glucose spikes in pre-diabetic populations with XGBoost and Random Forest, using leave-one-out cross-validation, bootstrap confidence intervals, Wilcoxon signed-rank tests, and feature ablations.",
        "The strongest model was a zero-lag Random Forest at AUROC ~0.788, with food-log features dominant. Written up as a negative result rather than oversold.",
      ],
    },
  ],
  // Render under an element with id="publications". Bold "A. Gupta" in each author list.
  publications: [
    {
      title:
        "Evaluating the Impact of Generic Model Priors on User-Specific Calibration in P300 Brain-Computer Interfaces",
      authors: "A. Gupta, B. O. Mainsah, L. M. Collins",
      venue: "10th Graz Brain-Computer Interface Conference, 2026",
      role: "First author",
      // This is the DOI of the proceedings volume. Swap in the paper's own DOI or
      // DukeSpace link when Arnav has it.
      link: { label: "Proceedings", href: "https://doi.org/10.3217/978-3-99161-093-9" },
    },
    {
      title:
        "A Data-Centric Analysis of the Impact of Training Data Quality vs. Quantity on P300 Brain-Computer Interface Performance (Student Abstract)",
      // The published PDF marks the first four authors as equal contributors,
      // so the role is "Co-first author" and the asterisks stay.
      authors: "A. Gupta*, A. Liu*, E. Haines*, R. Alghamdi*, A. S. Kota, L. M. Collins, B. O. Mainsah",
      authorNote: "* equal contribution",
      venue: "Proceedings of the AAAI Conference on Artificial Intelligence, 40(48), 41217–41219, 2026",
      role: "Co-first author",
      link: { label: "Paper", href: "https://doi.org/10.1609/aaai.v40i48.42219" },
    },
    {
      title: "An Open, Diverse and Multi-Purpose P300 Brain-Computer Interface Dataset",
      authors: "B. O. Mainsah, R. Alghamdi, X. J. Chen, Y. Guo, A. Gupta, C. Fleeting, T. Balmat, et al.",
      venue: "NeurIPS 2026 Workshop on Foundation Models for the Brain and Body",
      role: "Co-author",
      link: { label: "NeurIPS page", href: "https://neurips.cc/virtual/2026/159780" },
    },
  ],
};

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export interface Project {
  name: string;
  summary: string;
  stack: string[];
  href: string | null; // only a real, public URL. Otherwise null and no link is rendered.
}

export const projects: Project[] = [
  {
    name: "Sydney Course Compass",
    summary:
      "A Chrome extension that scrapes and searches University of Sydney unit-of-study information, covering Engineering faculty units for 2026 sessions.",
    stack: ["Python", "BeautifulSoup", "MongoDB Atlas", "FastAPI", "Chrome extension"],
    href: null,
  },
  {
    name: "Pipelined processor",
    summary:
      "A pipelined processor in Verilog with hazard detection, forwarding, and stall logic, designed and verified for Duke's digital systems course.",
    stack: ["Verilog"],
    href: null, // coursework: never link source
  },
  {
    name: "Pulse oximeter",
    summary:
      "An analog pulse oximeter: LED biasing, an op-amp filter and amplifier stage, and SpO2 calculation. Built in the University of Sydney's electronic circuits lab.",
    stack: ["Analog circuit design"],
    href: null,
  },
  {
    name: "Cartoonify",
    summary:
      "A desktop app that turns photos into cartoon, ink, and colored-pencil sketches. The cartoon style combines edge detection with k-means color clustering.",
    stack: ["Python", "OpenCV", "NumPy", "PySimpleGUI"],
    href: "https://github.com/arnav-gupta-123/Cartoonify",
  },
];

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------

export const skills = [
  {
    label: "Languages",
    items: ["Python", "Kotlin", "Dart", "C++", "C", "TypeScript", "JavaScript", "Java", "SQL", "Verilog", "R", "Bash"],
  },
  {
    label: "Machine Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "XGBoost",
      "EEGNet",
      "SWLDA",
      "Shrinkage LDA",
      "Bayesian Sequential Updating",
      "MNE",
      "Pandas",
      "NumPy",
      "SciPy",
    ],
  },
  { label: "LLM and Agents", items: ["LangGraph", "CrewAI", "ChromaDB", "Vector Search", "Model Context Protocol"] },
  { label: "Apps", items: ["Flutter", "Jetpack Compose", "React", "Next.js", "Flask", "FastAPI"] },
  {
    label: "Cloud and Infrastructure",
    items: [
      "Azure Functions",
      "Azure App Insights",
      "Azure OpenAI",
      "Cosmos DB",
      "Redis",
      "Docker",
      "CI/CD",
      "Linux Administration",
    ],
  },
  { label: "Data", items: ["MySQL", "SQLite", "MongoDB Atlas", "ETL Pipelines", "Schema Design"] },
  {
    label: "Signals and Vision",
    items: ["EEG Signal Processing", "Multi-Sensor Fusion", "OpenCV", "Real-Time 3D Vision"],
  },
  { label: "Hardware", items: ["Digital Logic Design", "Analog Circuit Design", "Field Peripheral Integration"] },
];

// ---------------------------------------------------------------------------
// Boot screen
// ---------------------------------------------------------------------------

export const boot = {
  prompt: "arnav@work:~$",
  command: "./boot --portfolio",
  lines: [
    { key: "research", value: "3 publications: AAAI-26, NeurIPS 2026 workshop, Graz BCI 2026" },
    { key: "models", value: "PyTorch, EEGNet, shrinkage LDA, Bayesian updating" },
    { key: "systems", value: "LangGraph agents on Azure, Flutter and Kotlin apps" },
    { key: "hardware", value: "Verilog pipelined processor, analog pulse oximeter, field peripherals" },
    { key: "shipped", value: "CarMax, Big Fin Scientific, 4th Vector, UNH-IOL" },
  ],
  exit: "open ./site",
};

// ---------------------------------------------------------------------------
// Background
// ---------------------------------------------------------------------------

// The equations and code that fall in the side margins, one character per row.
export const falling = [
  "w = Σ⁻¹(μ₁ − μ₀)",
  "p(θ|x) ∝ p(x|θ)p(θ)",
  "Σ = (1 − λ)S + λνI",
  "X[k] = Σ x[n]e^(−j2πkn/N)",
  "σ(z) = 1 / (1 + e^−z)",
  "θ ← θ − η∇L(θ)",
  "H = −Σ p log p",
  "V = L di/dt",
  "import torch",
  "loss.backward()",
  "optimizer.step()",
  "lda.fit(X, y)",
  "for epoch in epochs:",
  "always @(posedge clk)",
  "SELECT * FROM signals",
  "git push origin main",
];
