// The public problem board (B-15, W-21). The founder edits problems.json by hand: only approved
// problems appear, which handles spam and personal data, and the site stays static. Trade-off
// accepted: the board changes only when the file is edited, which is fine at about one pick a month.
//
// Entry shape (newest anywhere; the page sorts by date):
// {
//   "id": "2026-12-shopee-photos",          unique, never reused
//   "date": "2026-12-05",                    when it was received (ISO)
//   "problem": "…",                          in the sender's own words (light spelling fixes only)
//   "lang": "en",                            "en" or "id": the language it was sent in
//   "status": "read",                        read | picked | building | shipped
//   "name": "Dewi",                          ONLY if the sender ticked "Show my name"
//   "invention": "chromiq"                   optional, once shipped: the invention's slug
// }
import raw from "./problems.json";

export const STATUSES = ["read", "picked", "building", "shipped"] as const;
export type ProblemStatus = (typeof STATUSES)[number];

export type BoardProblem = {
  id: string;
  date: string;
  problem: string;
  lang: "en" | "id";
  status: ProblemStatus;
  name?: string;
  invention?: string;
};

export const PROBLEMS = (raw as BoardProblem[])
  .filter((p) => STATUSES.includes(p.status) && p.problem?.trim())
  .sort((a, b) => b.date.localeCompare(a.date));
