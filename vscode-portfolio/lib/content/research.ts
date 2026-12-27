export interface ResearchThread {
  title: string;
  question: string;
  summary: string;
  venue: string;
  link?: { label: string; href: string };
  tabId?: string; // opens a write-up tab instead of an external link
}

// A short, curated view of the research. The full publication list lives in
// highlights.ts and is shown on the résumé tab.
export const researchThreads: ResearchThread[] = [
  {
    title: "Efficient language models",
    question: "When is a small, specialized model enough?",
    summary:
      "My honors thesis compares on-device and frontier cloud LLMs, using shell-command generation as the case study. My fine-tuned 1.5B model runs on a CPU and scores 62.0% on InterCode-ALFA, against 54.0% untuned and 73.0% for GPT-4o.",
    venue: "Honors thesis, in progress",
    link: { label: "whatisit on GitHub", href: "https://github.com/ThorOdinson246/whatisit-nl2sh" },
  },
  {
    title: "Computer vision for microscopy",
    question: "Can learned models make scientific imaging faster?",
    summary:
      "In the Ma Research Lab I train attention U-Nets to segment nanoscale polymer features, a 35% improvement over conventional analysis, and super-resolution models that cut microscope scan time by up to 3x.",
    venue: "One paper under review, one in preparation",
  },
  {
    title: "Trustworthy ML and security",
    question: "What can a model learn from hardware leakage?",
    summary:
      "I benchmarked SVM, Random Forest, CNN, and ResNet attacks on masked AES-128, recovering the target key byte from 20 to 65 electromagnetic traces.",
    venue: "Published at SEDE 2025, Springer CCIS",
    tabId: "aes-key-recovery",
  },
];

export interface ResearchWork {
  title: string;
  question: string;
  lab: string;
  advisor: string;
  period: string;
  status: string;
  summary: string;
  points: string[];
  tags: string[];
  links?: { label: string; href: string }[];
  tabId?: string; // full write-up tab
}

// The four research projects from my CV, shown on the research page.
export const researchWork: ResearchWork[] = [
  {
    title: "On-device vs. cloud language models",
    question: "When is a small, specialized language model enough?",
    lab: "Cyber Innovations Lab, USM",
    advisor: "Dr. Nick Rahimi",
    period: "Aug 2026 – Present",
    status: "Honors thesis · paper in preparation",
    summary:
      "Compares small on-device models with frontier cloud LLMs, using natural-language-to-shell generation as the case study.",
    points: [
      "Built a 125,770-example dataset, then fine-tuned Qwen2.5-Coder-1.5B with LoRA and quantized it to 4 bits: 941 MB, CPU only, about one second per command.",
      "The 1.5B model scores 62.0% on the 300-task InterCode-ALFA benchmark, against 54.0% untuned and 73.0% for GPT-4o.",
      "Now comparing prompting, fine-tuning, and retrieval over man pages, and analyzing where small models fail.",
    ],
    tags: ["LLMs", "LoRA", "Quantization", "Evaluation"],
    links: [
      { label: "Code", href: "https://github.com/ThorOdinson246/whatisit-nl2sh" },
      { label: "Model", href: "https://huggingface.co/ThorOdinson246/nl2sh-1.5b-Q4_K_M" },
    ],
  },
  {
    title: "Computer vision for atomic force microscopy",
    question: "Can learned models make scientific imaging faster?",
    lab: "Ma Research Lab",
    advisor: "Dr. Boran Ma",
    period: "Aug 2025 – Present",
    status: "One paper under review at SoftwareX · one in preparation",
    summary:
      "Automates the analysis of block-copolymer images and shortens the slow scans needed to capture them.",
    points: [
      "DESYPHR: trained a U-Net with attention gates and self-attention to segment nanoscale features, a 35% improvement over conventional image analysis.",
      "Mplify: benchmarked CNN, transformer, and GAN super-resolution models that rebuild high-resolution images from faster scans, cutting scan time by up to 3x.",
      "Ran training and ablation studies on a SLURM-managed GPU cluster.",
    ],
    tags: ["Segmentation", "Super-Resolution", "PyTorch", "HPC"],
  },
  {
    title: "Side-channel analysis of AES-128",
    question: "What can a model learn from hardware leakage?",
    lab: "Cyber Innovations Lab, USM",
    advisor: "Dr. Nick Rahimi",
    period: "May 2025 – Aug 2025",
    status: "Published at SEDE 2025, Springer CCIS",
    summary: "Profiled attacks on masked AES-128 using electromagnetic traces from the ASCAD datasets.",
    points: [
      "Benchmarked SVM, Random Forest, CNN, and ResNet on fixed-key and variable-key data, evaluated by key rank.",
      "Recovered the target key byte (rank 0) in 20 to 65 attack traces.",
    ],
    tags: ["Trustworthy ML", "Security", "CNN / ResNet"],
    links: [
      { label: "Springer", href: "https://link.springer.com/chapter/10.1007/978-3-032-08649-5_21" },
      { label: "arXiv", href: "https://arxiv.org/abs/2508.11817" },
    ],
    tabId: "aes-key-recovery",
  },
  {
    title: "Sediment estimation from satellite imagery",
    question: "Do models hold up across sensors and time periods?",
    lab: "Remote Sensing & Flood Modeling, USM",
    advisor: "Dr. Kayla Stan",
    period: "Sep 2025 – Apr 2026",
    status: "Eagle SPUR grant · presented at MidSouth ASPRS 2026",
    summary: "Estimates suspended sediment in Nepal's Koshi River to improve flood-risk models.",
    points: [
      "Paired field measurements with Landsat and Sentinel-2 imagery, and benchmarked tree-ensemble and neural-network regressors.",
      "Studied how well models transfer across time periods and satellite sensors, and what drives their generalization.",
    ],
    tags: ["Distribution Shift", "Generalization", "Remote Sensing"],
    tabId: "sediment-flux",
  },
];
