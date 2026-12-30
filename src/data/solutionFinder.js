export const finderRoles = [
  { value: "research-scientist", label: "Research scientist", description: "Discovery, development, and method work" },
  { value: "faculty", label: "Professor / faculty", description: "Research and teaching laboratories" },
  { value: "student", label: "Research scholar / student", description: "Thesis and publication workflows" },
  { value: "lab-manager", label: "Lab manager", description: "Utilisation, safety, and uptime" },
  { value: "quality-control", label: "Quality control", description: "Routine analysis and release testing" },
  { value: "quality-assurance", label: "Quality assurance", description: "Compliance and documentation" },
  { value: "process-engineer", label: "Process / production", description: "Scale-up and process consistency" },
  { value: "procurement", label: "Procurement / purchase", description: "Technical and commercial evaluation" },
  { value: "service", label: "Service / maintenance", description: "Reliability, calibration, and AMC" },
  { value: "management", label: "Management", description: "Capacity, ROI, and laboratory planning" },
  { value: "sales-product-specialist", label: "Sales / product specialist", description: "Match products to customer applications" },
];

export const finderIndustries = [
  ["pharma", "Pharmaceuticals"], ["biotech", "Biotechnology"],
  ["rnd", "R&D Laboratories"], ["food", "Food & Beverage"],
  ["environmental", "Environmental & Water"], ["chemical", "Chemical & Petrochemical"],
  ["academic", "Academic & Research"], ["materials", "Materials & Nanotechnology"],
  ["clinical", "Clinical & Diagnostics"],
].map(([value, label]) => ({ value, label }));

export const finderObjectives = [
  ["sample preparation", "Sample preparation", "Prepare consistent samples before analysis"],
  ["synthesis reaction screening", "Synthesis & reaction screening", "Develop and optimise chemical routes"],
  ["separation purification chromatography", "Separation & purification", "Separate, purify, or recover target compounds"],
  ["analytical characterization spectroscopy", "Analytical characterisation", "Identify, quantify, and confirm composition"],
  ["material characterization microscopy thermal particle", "Material characterisation", "Study structure, surface, particles, and thermal behaviour"],
  ["bioprocess cell culture protein", "Bioprocessing", "Culture, monitor, harvest, and purify biological products"],
  ["quality control compliance", "Quality control", "Improve repeatability, release testing, and compliance"],
  ["environmental water testing", "Environmental testing", "Analyse water, soil, air, and contaminants"],
  ["cold storage stability chamber", "Storage & stability", "Protect samples or run controlled stability studies"],
  ["automation high throughput", "Lab automation", "Increase throughput and reduce manual variation"],
  ["service calibration amc", "Service, calibration & AMC", "Maintain performance and audit readiness"],
  ["general laboratory equipment", "General laboratory setup", "Equip a new, shared, or teaching laboratory"],
  ["customer solution product selection", "Customer solution planning", "Find products for a customer requirement or sales opportunity"],
].map(([value, label, description]) => ({ value, label, description }));

export const finderChallenges = [
  ["low throughput slow manual", "Low throughput"],
  ["reproducibility repeatability", "Poor reproducibility"],
  ["sensitivity trace detection", "Sensitivity / trace detection"],
  ["sample loss recovery", "Sample loss or low recovery"],
  ["compliance audit documentation", "Compliance and documentation"],
  ["scale up capacity", "Scale-up or higher capacity"],
  ["space compact benchtop", "Limited bench space"],
  ["automation unattended", "Need unattended operation"],
].map(([value, label]) => ({ value, label }));

export const finderTimelines = [
  { value: "exploring", label: "Exploring options" },
  { value: "0-3-months", label: "Within 3 months" },
  { value: "3-6-months", label: "3–6 months" },
  { value: "6-12-months", label: "6–12 months" },
];

export const industryNameToSlug = {
  "Pharmaceuticals": "pharma", "Biotechnology": "biotech",
  "Food & Beverage": "food", "Environmental & Water": "environmental",
  "Chemical & Petrochemical": "chemical", "Academic & Research": "academic",
  "Materials & Nanotechnology": "materials", "Clinical & Diagnostics": "clinical",
};
