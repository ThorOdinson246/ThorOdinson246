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
