export interface Contribution {
  name: string;
  repo: string;
  href: string;
  language: string;
  prs: number;
  description: string;
  work: string;
}

// Merged work only, strongest first. Everything else is behind the GitHub button.
export const contributions: Contribution[] = [
  {
    name: "PyTables",
    repo: "PyTables/PyTables",
    href: "https://github.com/PyTables/PyTables/pull/1461",
    language: "Python",
    prs: 1,
    description: "A library for managing extremely large datasets in Python, built on HDF5.",
    work: "Preserved the underlying HDF5 error trace when a table can't be created, so users see the real cause of the failure.",
  },
  {
    name: "SpikeInterface",
    repo: "SpikeInterface/spikeinterface",
    href: "https://github.com/SpikeInterface/spikeinterface/pulls?q=is%3Apr+author%3AThorOdinson246",
    language: "Python",
    prs: 2,
    description: "A framework for spike sorting, used to analyze neural recordings.",
    work: "Fixed a crash across three analysis steps when a recording has no detected spikes, and added a regression test for peak localization.",
  },
  {
    name: "Vitals",
    repo: "corecoding/Vitals",
    href: "https://github.com/corecoding/Vitals/pulls?q=is%3Apr+author%3AThorOdinson246",
    language: "JavaScript",
    prs: 2,
    description: "A GNOME Shell extension that shows temperature, network, memory, and CPU usage.",
    work: "Stopped disconnected network interfaces from skewing the reported speeds, and fixed an error on each interface's first reading.",
  },
  {
    name: "csconfs",
    repo: "dynaroars/csconfs",
    href: "https://github.com/dynaroars/csconfs",
    language: "TypeScript",
    prs: 3,
    description: "A tracker of deadlines and details for top computer-science conferences.",
    work: "Reworked the UI, fixed date-parsing bugs that dropped or mislabeled conferences, and surfaced hidden entries.",
  },
  {
    name: "gopdfsuit",
    repo: "chinmay-sawant/gopdfsuit",
    href: "https://github.com/chinmay-sawant/gopdfsuit",
    language: "Go",
    prs: 1,
    description: "A Go toolkit for generating, filling, and manipulating PDF documents.",
    work: "Added visual feedback to the copy buttons so users get clear confirmation on click.",
  },
];
