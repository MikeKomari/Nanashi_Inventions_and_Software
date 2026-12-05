import { ogCard, OG_SIZE } from "@/lib/og/card";

export const alt = "Join Nanashi Inventions";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Join us", title: "Bring a problem. Or help solve one.", line: "Send a problem, or join the waitlist to build with us." });
}
