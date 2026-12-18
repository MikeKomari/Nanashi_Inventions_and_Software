"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import type { OrdersDemoProps } from "./OrdersDemo";
import type { ChatDemoProps } from "./ChatDemo";
import type { ReportDemoProps } from "./ReportDemo";

/** Which demo a card opens, and the data it needs. Add a kind here when a new demo is built. */
export type DemoProps = ({ kind: "orders" } & OrdersDemoProps) | ({ kind: "chat" } & ChatDemoProps) | ({ kind: "report" } & ReportDemoProps);

function Loading() {
  return <div aria-busy="true" className="h-72 animate-pulse rounded-md bg-surface-raised motion-reduce:animate-none" />;
}

// Each demo is its own chunk, downloaded the first time its card is opened.
const OrdersDemo = dynamic(() => import("./OrdersDemo").then((m) => m.OrdersDemo), { ssr: false, loading: Loading });
const ReportDemo = dynamic(() => import("./ReportDemo").then((m) => m.ReportDemo), { ssr: false, loading: Loading });
const ChatDemo = dynamic(() => import("./ChatDemo").then((m) => m.ChatDemo), { ssr: false, loading: Loading });

type Props = {
  anchor: string;
  title: string;
  icon: React.ReactNode;
  before: string;
  beforeLabel: string;
  real: string;
  open: string;
  close: string;
  demo: DemoProps;
  cta: React.ReactNode;
};

/** One "Coba sendiri" card: the problem, a button that opens the demo in place, and the WhatsApp ask. */
export function DemoCard({ anchor, title, icon, before, beforeLabel, real, open, close, demo, cta }: Props) {
  const [isOpen, setOpen] = useState(false);
  const panelId = useId();
  const ref = useRef<HTMLElement>(null);
  const tracked = useRef(false);

  const show = useCallback(
    (scroll: boolean) => {
      if (!tracked.current) track("demo_try", { demo: demo.kind });
      tracked.current = true;
      setOpen(true);
      if (scroll) requestAnimationFrame(() => ref.current?.scrollIntoView({ block: "start" }));
    },
    [demo.kind],
  );

  // "Coba demonya" links elsewhere point at #<anchor>: open this card when one is followed,
  // on arrival with the hash and on every later click (a repeat click does not change the hash).
  useEffect(() => {
    const target = `#${anchor}`;
    const arrival = requestAnimationFrame(() => {
      if (window.location.hash === target) show(true);
    });
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const url = new URL((a as HTMLAnchorElement).href, window.location.href);
      if (url.hash === target && url.pathname === window.location.pathname) show(false);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => {
      cancelAnimationFrame(arrival);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, [anchor, show]);

  return (
    <article ref={ref} id={anchor} data-reveal className="relative scroll-mt-24 rounded-md border border-border bg-surface p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-8">
        <div className="min-w-0">
          <h3 className="flex items-start gap-2.5 text-lg sm:text-xl">
            <span className="mt-0.5 shrink-0 text-primary">{icon}</span>
            <span>{title}</span>
          </h3>
          <p className="mt-2 text-text-muted">
            <span className="font-semibold text-text">{beforeLabel}: </span>
            {before}
          </p>
        </div>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => (isOpen ? setOpen(false) : show(false))}
          className={`press inline-flex min-h-11 items-center justify-center self-start rounded-md px-5 text-sm font-semibold ${
            isOpen ? "border border-border-strong text-text" : "bg-primary text-on-primary hover:bg-primary-hover"
          }`}
        >
          {isOpen ? close : open}
        </button>
      </div>

      <div id={panelId} hidden={!isOpen} className="mt-6">
        {isOpen && (
          <>
            {demo.kind === "orders" && <OrdersDemo {...demo} />}
            {demo.kind === "chat" && <ChatDemo {...demo} />}
            {demo.kind === "report" && <ReportDemo {...demo} />}
            <p className="mt-4 text-sm text-text-muted">{real}</p>
          </>
        )}
      </div>

      <div className="mt-6">{cta}</div>
    </article>
  );
}
