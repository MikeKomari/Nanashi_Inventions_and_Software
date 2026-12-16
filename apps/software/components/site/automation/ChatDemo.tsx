"use client";

import { useEffect, useRef, useState } from "react";
import { SendHorizontal } from "lucide-react";
import type { ChatUi } from "@/content/site/automation";
import { rupiah } from "@/content/site/prices";
import type { ChatData, ChatReply } from "./chatAnswers";

export type ChatDemoProps = { ui: ChatUi; data: ChatData };

type Message = { id: number; from: "me" | "bot"; reply: ChatReply; time: string };

const REPLY_DELAY = 700;
const MAX_QTY = 20;
const NUMBER_WORDS: Record<string, number> = { satu: 1, dua: 2, tiga: 3, empat: 4, lima: 5, one: 1, two: 2, three: 3, four: 4, five: 5 };
const clock = () => new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

/** " es kopi susu aren " : lower case, no punctuation, padded so keywords match whole words only. */
const normalize = (s: string) => ` ${s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim()} `;
const has = (text: string, key: string) => text.includes(` ${key} `);
const fill = (tpl: string, values: Record<string, string>) => tpl.replace(/\{(\w+)\}/g, (_, k: string) => values[k] ?? "").trim();

/** Keyword matching, no AI: a menu item first (its price, or an order when a number or "pesan" comes with it), then each intent in order. */
export function matchReply(input: string, data: ChatData): ChatReply {
  const t = normalize(input);
  const item = data.items.find((i) => has(t, i.keys[0] ?? "")) ?? data.items.find((i) => i.keys.some((k) => has(t, k)));
  if (item) {
    const digits = t.match(/ (\d{1,3}) /)?.[1];
    const word = Object.keys(NUMBER_WORDS).find((w) => has(t, w));
    const qty = digits ? Number(digits) : word ? NUMBER_WORDS[word] : undefined;
    const ordering = data.intents.find((x) => x.intent === "order")?.keys.some((k) => has(t, k));
    if (qty || ordering) {
      const n = Math.min(MAX_QTY, Math.max(1, qty ?? 1));
      return { text: fill(data.orderTaken, { qty: String(n), name: item.name, total: rupiah(item.price * n) }) };
    }
    return { text: fill(data.itemPrice, { name: item.name, price: rupiah(item.price), description: item.description }) };
  }
  const hit = data.intents.find((x) => x.keys.some((k) => has(t, k)));
  return hit ? data.replies[hit.intent] : { text: data.unknown };
}

/** WhatsApp's *bold*, kept as plain text otherwise. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*\n]+\*)/).map((part, i) =>
        part.startsWith("*") && part.endsWith("*") && part.length > 2 ? (
          <strong key={i} className="font-semibold">
            {part.slice(1, -1)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** B2: a WhatsApp-style chat with Kopi Elysia's assistant. Answers are prepared at build time; nothing leaves the page. */
export function ChatDemo({ ui, data }: ChatDemoProps) {
  const [messages, setMessages] = useState<Message[]>(() => [{ id: 0, from: "bot", reply: { text: data.welcome }, time: clock() }]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(0);
  const next = useRef(1);
  const timers = useRef<number[]>([]);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Scroll the chat itself, not the page: to the bottom, or to the start of a reply too long to fit.
  useEffect(() => {
    const el = log.current;
    if (!el) return;
    const last = messages.at(-1);
    const bubble = el.querySelector<HTMLElement>(`[data-msg="${last?.id}"]`);
    const long = last?.from === "bot" && bubble && bubble.offsetHeight > el.clientHeight - 24;
    el.scrollTop = long ? bubble.offsetTop - 12 : el.scrollHeight;
  }, [messages, pending]);

  const send = (text: string) => {
    const clean = text.trim().slice(0, 200);
    if (!clean) return;
    const mine = next.current++;
    setMessages((m) => [...m, { id: mine, from: "me", reply: { text: clean }, time: clock() }]);
    setPending((p) => p + 1);
    timers.current.push(
      window.setTimeout(() => {
        const id = next.current++;
        setMessages((m) => [...m, { id, from: "bot", reply: matchReply(clean, data), time: clock() }]);
        setPending((p) => p - 1);
      }, REPLY_DELAY),
    );
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:gap-10">
      <div className="flex h-[34rem] min-w-0 flex-col overflow-hidden rounded-[22px] border border-border-strong bg-surface-raised">
        <div className="flex items-center gap-3 bg-accent-comet px-4 py-3 text-moon-0">
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-moon-0 text-sm font-semibold text-accent-comet">
            {data.initials}
          </span>
          <span className="min-w-0">
            <span className="block font-semibold">{data.business}</span>
            <span className="block text-xs">{pending > 0 ? ui.typing : ui.status}</span>
          </span>
        </div>

        <div ref={log} role="log" aria-live="polite" className="relative flex-1 space-y-2 overflow-y-auto px-3 py-4">
          {messages.map((m) => (
            <div
              key={m.id}
              data-msg={m.id}
              className={`demo-row-in w-fit max-w-[85%] rounded-lg px-3 py-2 text-[15px] leading-snug whitespace-pre-line ${
                m.from === "me" ? "ml-auto rounded-tr-sm bg-accent-comet-subtle text-text" : "rounded-tl-sm border border-border bg-surface text-text"
              }`}
            >
              <Rich text={m.reply.text} />
              {m.reply.link && (
                <a href={m.reply.link.href} target="_blank" rel="noopener noreferrer" className="mt-1 block font-semibold text-accent-comet underline underline-offset-2">
                  {m.reply.link.label}
                </a>
              )}
              <span className="mt-0.5 block text-right text-[11px] text-text-muted tabular-nums">{m.time}</span>
            </div>
          ))}
          {pending > 0 && (
            <div aria-hidden="true" className="flex w-fit gap-1 rounded-lg rounded-tl-sm border border-border bg-surface px-3 py-3">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-1.5 animate-pulse rounded-full bg-text-muted motion-reduce:animate-none" style={{ animationDelay: `${i * 150}ms` }} />
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto border-t border-border bg-surface px-3 py-2">
          {data.chips.map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={() => send(c.text)}
              className="press min-h-9 shrink-0 rounded-full border border-accent-comet px-3 text-sm font-semibold text-accent-comet"
            >
              {c.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
            setDraft("");
          }}
          className="flex gap-2 bg-surface px-3 pb-3"
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={ui.placeholder}
            aria-label={ui.placeholder}
            maxLength={200}
            autoComplete="off"
            enterKeyHint="send"
            className="min-h-11 min-w-0 flex-1 rounded-full border border-border-strong bg-surface px-4 text-[16px] text-text"
          />
          <button type="submit" aria-label={ui.send} className="press grid size-11 shrink-0 place-items-center rounded-full bg-accent-comet text-moon-0">
            <SendHorizontal size={20} aria-hidden="true" />
          </button>
        </form>
      </div>

      <div className="min-w-0">
        <p className="text-sm font-semibold tracking-[0.06em] text-text-muted uppercase">{ui.tryAsking}</p>
        <ul className="mt-3 grid gap-2">
          {ui.examples.map((q) => (
            <li key={q}>
              <button type="button" onClick={() => send(q)} className="press min-h-11 w-full rounded-md border border-border bg-bg px-4 py-2 text-left hover:border-border-strong">
                “{q}”
              </button>
            </li>
          ))}
        </ul>
        {ui.langNote && <p className="mt-4 text-sm text-text-muted">{ui.langNote}</p>}
      </div>
    </div>
  );
}
