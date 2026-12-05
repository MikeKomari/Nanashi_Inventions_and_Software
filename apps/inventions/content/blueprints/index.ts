// Blueprints (B-12, W-19): each invention's story in six parts, from problem to result.
// Source of truth: nanashi-branding/blueprints/<slug>.md, copied here word for word (only approved
// fixes). English first (founder, 5 Dec 2026). An invention without an entry shows "Blueprint coming".
import type { ComponentType } from "react";
import Chromiq from "./chromiq.mdx";

export type Blueprint = {
  /** Same slug as the invention it belongs to (content/inventions.ts). */
  slug: string;
  name: string;
  oneLiner: string;
  /** The status and credit line, as written in the blueprint. */
  meta: string;
  /** Shown at the top when the blueprint was written after the build (B-12). */
  note?: string;
  /** The day the blueprint was published on the branding repo (ISO). */
  date: string;
  /** The six h2 headings, in order; their ids are slugify(heading). */
  toc: string[];
  Body: ComponentType;
};

export const BLUEPRINTS: Blueprint[] = [
  {
    slug: "chromiq",
    name: "Chromiq",
    oneLiner: "A design workbench in the browser: see a new look on a website before you change it for real.",
    meta: "Status: In production · Built by Michael Kimeison · Problem from: the founder",
    note: "This blueprint was written after the build, from Chromiq's design records, changelog and tests. The next invention gets its blueprint first.",
    date: "2026-12-03",
    toc: ["1. Problem", "2. Idea", "3. Design", "4. Build", "5. Launch", "6. Result"],
    Body: Chromiq,
  },
];

export const getBlueprint = (slug: string) => BLUEPRINTS.find((b) => b.slug === slug);
