"use client";

import dynamic from "next/dynamic";
import type { BoardData } from "./Board";

// Client only: order times and sample orders come from the visitor's clock, so nothing is rendered at build time.
const Board = dynamic(() => import("./Board").then((m) => m.Board), {
  ssr: false,
  loading: () => <div aria-busy="true" className="mx-auto mt-4 h-[70vh] max-w-[1400px] rounded-2xl bg-dash-panel opacity-50" />,
});

export function BoardLoader({ data }: { data: BoardData }) {
  return <Board data={data} />;
}
