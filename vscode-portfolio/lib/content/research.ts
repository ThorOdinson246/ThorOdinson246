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

export interface Paper {
  title: string;
  authors?: string[]; // "*" marks equal contribution
  venue: string;
  lab: string;
  period: string;
  explanation: string;
  points: string[];
  links?: { label: string; href: string }[];
  tabId?: string; // full write-up tab
}

export interface PaperGroup {
  heading: string;
  papers: Paper[];
}

// Titles, authors, and grouping follow my CV.
export const paperGroups: PaperGroup[] = [
  {
    heading: "Published",
    papers: [
      {
        title: "Machine Learning-Based AES Key Recovery via Side-Channel Analysis on the ASCAD Dataset",
        authors: ["M. Poudel", "N. Rahimi"],
        venue: "Software and Data Engineering (SEDE 2025), Springer CCIS, pp. 334–352",
        lab: "Cyber Innovations Lab, USM",
        period: "2025",
        explanation:
          "A chip running AES gives off faint electromagnetic signals that depend on its secret key. This paper tests how well machine learning can recover the key from those signals, even when the chip uses masking to hide them.",
        points: [
          "Benchmarked SVM, Random Forest, CNN, and ResNet on fixed-key and variable-key data.",
          "Recovered the target key byte (rank 0) in 20 to 65 attack traces.",
        ],
        links: [
          { label: "Springer", href: "https://link.springer.com/chapter/10.1007/978-3-032-08649-5_21" },
          { label: "arXiv", href: "https://arxiv.org/abs/2508.11817" },
          { label: "Code", href: "https://github.com/ThorOdinson246/AES-Key-Recovery-using-Machine-Learning" },
        ],
        tabId: "aes-key-recovery",
      },
    ],
  },
  {
    heading: "Under review",
    papers: [
      {
        title:
          "DESYPHR: Decoding and Extracting Polymer Morphology via Segmentation and Analysis Pipeline for High-Throughput Microscopy",
        authors: [
          "M. Poudel*",
          "B. Lamb*",
          "D. Struble",
          "S. V. R. Akepati",
          "M. N. Islam",
          "M. M. Khan",
          "B. Ma",
        ],
        venue: "Under review at SoftwareX",
        lab: "Ma Research Lab",
        period: "2025 – Present",
        explanation:
          "Atomic force microscopes capture the nanoscale patterns that block copolymers form, but conventional image analysis struggles to measure them accurately. DESYPHR segments them with a neural network and turns the result into measurements.",
        points: [
          "Trained a U-Net with attention gates and self-attention to segment the features.",
          "Improved on conventional image analysis by 35%.",
        ],
      },
    ],
  },
  {
    heading: "In preparation",
    papers: [
      {
        title:
          "When Is a Small, Specialized Language Model Enough? On-Device vs. Cloud LLMs for Natural-Language-to-Shell Generation",
        authors: ["M. Poudel", "N. Rahimi"],
        venue: "Honors thesis, in preparation",
        lab: "Cyber Innovations Lab, USM",
        period: "2026 – Present",
        explanation:
          "Large cloud models are capable, but they cost money and see everything you send them. This work asks when a small model on your own machine is good enough, using plain English to shell commands as the test case.",
        points: [
          "Built a 125,770-example dataset, then fine-tuned and 4-bit quantized a 1.5B model to 941 MB. It runs on a CPU in about a second per command.",
          "It scores 62.0% on the 300-task InterCode-ALFA benchmark, against 54.0% untuned and 73.0% for GPT-4o.",
          "Now comparing prompting, fine-tuning, and retrieval, and analyzing where small models fail.",
        ],
        links: [
          { label: "Code", href: "https://github.com/ThorOdinson246/whatisit-nl2sh" },
          { label: "Model", href: "https://huggingface.co/ThorOdinson246/nl2sh-1.5b-Q4_K_M" },
        ],
      },
      {
        title: "Mplify: Accelerating Microscopy Imaging of Block Copolymers via Learned Super-Resolution",
        authors: ["M. Poudel*", "B. Lamb*", "K. Adhikari", "S. Upreti", "X. Gu", "B. Ma"],
        venue: "In preparation",
        lab: "Ma Research Lab",
        period: "2025 – Present",
        explanation:
          "High-resolution microscope scans are slow. Mplify takes a faster, low-resolution scan and reconstructs the high-resolution image with a learned super-resolution model.",
        points: [
          "Fine-tuned and benchmarked CNN, transformer, and GAN-based models.",
          "Cut scan time by up to 3x.",
        ],
      },
    ],
  },
  {
    heading: "Presented",
    papers: [
      {
        title: "ML-Based Sediment Concentration Estimation Using Sentinel-2 Imagery",
        venue: "Oral presentation, 2026 MidSouth ASPRS Conference, Oak Ridge, TN",
        lab: "Advised by Dr. Kayla Stan, USM · Funded by an Eagle SPUR grant",
        period: "2025 – 2026",
        explanation:
          "Sediment changes how rivers flood, but field measurements are scarce. This project estimates sediment in Nepal's Koshi River from satellite images, and tests whether the models still work on other sensors and time periods.",
        points: [
          "Paired field measurements with Landsat and Sentinel-2 imagery.",
          "Benchmarked tree-ensemble and neural-network regressors, and studied what limits their generalization.",
        ],
        tabId: "sediment-flux",
      },
    ],
  },
];
