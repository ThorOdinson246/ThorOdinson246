import type { Metadata } from "next";

export const SITE_URL = "https://mukeshpoudel.com.np";

export interface RouteDef {
  tab: string; // fileRegistry tab id
  path: string; // with trailing slash, e.g. "/projects/"
  title: string; // page title (before the " — Mukesh Poudel" suffix)
  description: string;
}

// Single source of truth for every linkable page. Drives the tab<->URL maps,
// per-page <title>/description, and the sitemap.
export const routes: RouteDef[] = [
  {
    tab: "readme",
    path: "/readme/",
    title: "README",
    description: "Overview of Mukesh Poudel and this portfolio, a VS Code-styled site built with Next.js.",
  },
  {
    tab: "config",
    path: "/config/",
    title: "Config",
    description: "Mukesh Poudel's stack and setup, presented as a portfolio.config.ts file.",
  },
  {
    tab: "about",
    path: "/about/",
    title: "About",
    description:
      "About Mukesh Poudel, a software and ML/AI engineer who builds machine-learning systems and ships full-stack products.",
  },
  {
    tab: "skills",
    path: "/skills/",
    title: "Skills",
    description:
      "The languages, ML/AI, web, and cloud tools Mukesh Poudel works with, from PyTorch and LangChain to Next.js and Rust.",
  },
  {
    tab: "projects",
    path: "/projects/",
    title: "Projects",
    description:
      "Projects by Mukesh Poudel: efficient AI (whatisit), open-source developer tools, full-stack apps, and ML research.",
  },
  {
    tab: "open-source",
    path: "/open-source/",
    title: "Open Source",
    description:
      "Open-source work and published packages by Mukesh Poudel, including photo-particles (npm) and whatwasit (PyPI).",
  },
  {
    tab: "resume",
    path: "/resume/",
    title: "Résumé",
    description:
      "Résumé of Mukesh Poudel, software and ML/AI engineer: experience, publications, projects, and skills.",
  },
  {
    tab: "contact",
    path: "/contact/",
    title: "Contact",
    description: "Get in touch with Mukesh Poudel, or find him on GitHub and LinkedIn.",
  },
  // Research pages keep their own richer metadata in their route files; listed
  // here only so the tab<->path maps and sitemap stay complete.
  {
    tab: "aes-key-recovery",
    path: "/aeskeyrecovery/",
    title: "ML-Based AES Key Recovery via Side-Channel Analysis",
    description: "ML and deep-learning models for AES key recovery via EM side-channel analysis on the ASCAD dataset.",
  },
  {
    tab: "sediment-flux",
    path: "/sedimentflux/",
    title: "Sediment Estimation for Flood-Risk Modeling, Koshi Basin",
    description: "A machine-learning pipeline estimating suspended sediment from Sentinel-2 imagery for flood-risk models.",
  },
];

export function normalizePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

export const tabToPath: Record<string, string> = Object.fromEntries(routes.map((r) => [r.tab, r.path]));
export const pathToTab: Record<string, string> = Object.fromEntries(routes.map((r) => [normalizePath(r.path), r.tab]));

/** Build a Next.js Metadata object for a route path (e.g. "/projects/"). */
export function pageMetadata(path: string): Metadata {
  const r = routes.find((x) => x.path === path);
  if (!r) return {};
  const title = `${r.title} — Mukesh Poudel`;
  return {
    title,
    description: r.description,
    alternates: { canonical: r.path },
    openGraph: { title, description: r.description, url: SITE_URL + r.path, type: "website" },
  };
}
