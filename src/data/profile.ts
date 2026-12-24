export interface SihhaModule {
  id: string;
  title: string;
  domain: string;
  status: string;
  summary: string;
  stack: string[];
  note: string;
}

export interface Manuscript {
  id: string;
  title: string;
  status: string;
  area: string;
  summary: string;
  repoUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
  detail: string;
}

export const sihhadzOverview = {
  title: "SihhaDZ",
  subtitle: "MSc Thesis & Startup Project · Targeting Algeria's \"Projet Innovant\" label",
  period: "2025 – Present",
  description:
    "A five-module emergency-care AI platform designed as a kiosk-mode tablet web application integrating clinical proxy data (MIMIC-IV-ED, MC-MED) and synthetic Carte Chifa medical profiles. Built across two tracks: Track A contains five reproducible research studies with strict data-provenance and negative-result reporting; Track B runs a local MVP gateway (JWT, 4 roles, SQLite, audit trail) orchestrating five HTTP microservices (:8101–:8105) with graceful fallbacks.",
  dataIntegrityNote:
    "Data disclosure: Clinical benchmarks rely on credentialed, HIPAA-de-identified PhysioNet proxy datasets (MIMIC-IV-ED, MC-MED, VTaC / CinC 2015) with no patient-level rows exposed. Carte Chifa profiles, ambulance fleets, and hospital capacities are synthetic or simulated.",
};

export const sihhadzModules: SihhaModule[] = [
  {
    id: "M1",
    title: "Patient Profile Privacy",
    domain: "Homomorphic Encryption",
    status: "Manuscript draft (unsubmitted)",
    summary:
      "Non-interactive CKKS homomorphic encryption for inference on encrypted chronic-condition profiles from Carte Chifa lookups, with selective decryption of cached ciphertexts and structural key separation.",
    stack: ["Python", "TenSEAL", "CKKS", "WSL2"],
    note: "Service :8101 · Evaluates decision fidelity of node comparison in encrypted GBDT inference.",
  },
  {
    id: "M2",
    title: "Clinical Deterioration Risk",
    domain: "Health Informatics · UQ",
    status: "Manuscript draft (unsubmitted)",
    summary:
      "GRU-D emergency-department deterioration model with conformal uncertainty quantification (class-specific coverage and ECI, ICLR 2025), trained on MIMIC-IV-ED and externally evaluated on MC-MED with a partial NEWS2 fallback.",
    stack: ["PyTorch", "GRU-D", "Conformal Prediction", "MIMIC-IV-ED"],
    note: "Service :8102 · Automated provenance checks across 4,599 records (zero errors).",
  },
  {
    id: "M3",
    title: "Ambulance IoT Vitals",
    domain: "Federated Learning · DP",
    status: "Redesign study complete",
    summary:
      "Privacy-preserving federated learning with differential privacy for streaming vital signs and alarm triage (CinC 2015 & VTaC). Honestly reports that scratch DP stayed at trivial suppression levels while pre-trained DP improved substantially yet remained below non-private federated performance.",
    stack: ["NVFlare", "Opacus", "ONNX", "MQTT"],
    note: "Service :8103 · Rule-based /telemetry path active in MVP alongside an unmounted M3T triage bundle.",
  },
  {
    id: "M4",
    title: "Hospital Capacity Forecasting",
    domain: "Conformal Time-Series",
    status: "Manuscript draft (unsubmitted)",
    summary:
      "Frozen hospital occupancy forecasting (N-BEATSx) calibrated with adaptive and periodic conformal intervals (NexCP, ACI, FACI) across weekly and daily series, plus a pilot evaluation of neural conformal calibration (NCC).",
    stack: ["N-BEATSx", "ACI / NexCP", "FACI", "Python"],
    note: "Service :8104 · NCC triggered its pilot kill switch and is transparently reported as pilot-only.",
  },
  {
    id: "M5",
    title: "Ambulance Dispatch & Routing",
    domain: "Multi-Agent Systems",
    status: "Working title draft (unsubmitted)",
    summary:
      "Evaluates learned multi-agent ambulance dispatch and hospital assignment against load-aware heuristic baselines in a simulated Algiers benchmark (5 seeds, 50 test episodes, primary and nominal regimes).",
    stack: ["Multi-Agent RL", "GAT", "SimPy", "Python"],
    note: "Service :8105 · MVP serves composite heuristic with nearest-unit safety shield.",
  },
];

export const platformRoles = [
  { role: "Nurse", scope: "Triage, Carte Chifa lookup, M1 encrypted profile, M2 deterioration risk, readiness, devices." },
  { role: "Clinician", scope: "Triage, outcome recording for periodic recalibration, dispatch, device monitoring." },
  { role: "Dispatcher", scope: "Hospital readiness forecasts, ambulance dispatch, fleet state, simulated clock." },
  { role: "Admin", scope: "Service health, audit trail, pre-encryption cache, fleet & device administration." },
];

export const manuscripts: Manuscript[] = [
  {
    id: "M1",
    title: "Decision fidelity of node comparison in non-interactive encrypted gradient-boosted tree inference.",
    status: "Unsubmitted · First Author",
    area: "Privacy-Preserving ML · CKKS",
    summary:
      "Examines node-comparison fidelity and exactness trade-offs when running gradient-boosted tree inference non-interactively under CKKS homomorphic encryption.",
    repoUrl: "https://github.com/d1fallah/ckks-tree-inference-exactness",
  },
  {
    id: "M2",
    title: "Emergency Department Deterioration Models Need a Stated Prediction Time and Class-Specific Conformal Coverage.",
    status: "Unsubmitted · First Author",
    area: "Health Informatics · Conformal Prediction",
    summary:
      "Studies GRU-D deterioration prediction with explicit prediction-time framing and class-specific conformal coverage on MIMIC-IV-ED with external evaluation on MC-MED.",
  },
  {
    id: "M4",
    title: "Adaptive and learned conformal calibration against periodic recalibration for hospital occupancy forecasts.",
    status: "Unsubmitted · First Author",
    area: "Time-Series UQ · Operations",
    summary:
      "Compares adaptive conformal methods (NexCP, ACI, FACI) and a neural conformal calibration pilot against periodic recalibration on frozen weekly and daily hospital occupancy forecasts.",
  },
  {
    id: "M5",
    title: "Learned Multi-Agent Ambulance Dispatch Against Load-Aware Rules in a Simulated Algiers Benchmark.",
    status: "Working title · Unsubmitted · First Author",
    area: "Multi-Agent Systems · Healthcare Logistics",
    summary:
      "Benchmarks learned multi-agent dispatch policies (with and without graph attention) against load-aware assignment rules across primary and nominal regimes.",
  },
];

export const education: EducationItem[] = [
  {
    degree: "Master of Science (MSc), Networks and ICT (RTIC)",
    institution: "Mohamed Kheider University of Biskra, Algeria",
    period: "2025 – Present",
    details: [
      "Master 1 annual average: 13.22/20 (Semester 1: 13.33/20).",
      "Selected coursework (2026): Quality of Service with MGEN (Feb), IoT Security (Oct), Software-Defined Networking Seminar (Dec).",
      "Focus: distributed systems, network security, applied ML for healthcare, and privacy-preserving AI.",
    ],
  },
  {
    degree: "Bachelor of Science (BSc), Computer Science",
    institution: "Mohamed Kheider University of Biskra, Algeria",
    period: "Completed",
    details: [
      "Core foundations in computer architecture, algorithms, operating systems, databases, and software engineering.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Machine Learning & Health AI",
    items: [
      "PyTorch",
      "XGBoost",
      "NVFlare",
      "Conformal Prediction",
      "Federated Learning",
      "CKKS Homomorphic Encryption",
    ],
  },
  {
    label: "Languages & Frameworks",
    items: ["Python", "Java", "C#", "Go", "React", "Rust", "Tauri 2"],
  },
  {
    label: "Infrastructure & Protocols",
    items: ["OpenStack", "Render", "Turso", "MQTT", "WebSockets", "SQLite"],
  },
  {
    label: "Research & Developer Tools",
    items: ["LaTeX (Overleaf)", "Git", "GitHub", "VS Code", "Unity WebGL"],
  },
];

export const credentials: CredentialItem[] = [
  {
    title: "Research Ethics Training Certificate",
    issuer: "CITI Program",
    detail: "Completed ethics training required for responsible clinical and human-subjects data research.",
  },
  {
    title: "Credentialed Clinical Dataset Access",
    issuer: "PhysioNet",
    detail: "Approved credentialed access for HIPAA-de-identified datasets including MIMIC-IV-ED.",
  },
];

export const languages = [
  { name: "Arabic / Darija", level: "Native" },
  { name: "French", level: "Certified B2 (TCF 403, valid through Sept 11, 2027)" },
  { name: "English", level: "B2–C1 self-assessed (IELTS scheduled spring 2027)" },
];

export const neonBenchmarks = [
  { metric: "Snapshot size (JSON)", value: "847 B", note: "30.88 KB/s down · 50 bots @ 30 Hz" },
  { metric: "Snapshot size (Binary full)", value: "125 B", note: "4.64 KB/s down · −85% vs JSON" },
  { metric: "Snapshot size (Binary + delta)", value: "56 B", note: "2.61 KB/s down · 15× smaller than JSON" },
  { metric: "Server CPU (100 bots, 30 Hz)", value: "27.1%", note: "of 1 core (200 bots: 49.2% of 1 core)" },
  { metric: "Average room tick", value: "64 µs", note: "of 33.3 ms budget @ 30 Hz" },
  { metric: "C# / Go conformance suite", value: "2,303", note: "checks passing (tools/cscheck)" },
];
