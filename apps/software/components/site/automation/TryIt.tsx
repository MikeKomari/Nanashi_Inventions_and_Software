import Link from "next/link";
import { ArrowRight, ChartColumn, ClipboardList, MessagesSquare } from "lucide-react";
import { href } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { asset } from "@/lib/site";
import type { TryItCopy } from "@/content/site/automation";
import { PRICES_VISIBLE } from "@/content/site/pricing";
import kriukKiana from "@/content/demo/kriuk-kiana.json";
import { SectionLabel, TwoTone } from "../SectionLabel";
import { WhatsAppButton } from "../WhatsAppButton";
import { DemoCard, type DemoProps } from "./DemoCard";
import { chatData } from "./chatAnswers";

const wrap = "mx-auto max-w-[1200px] px-4 sm:px-8";

/**
 * "Coba sendiri": small working demos of the automations, on the Otomasi page.
 * Each card loads its demo's code only when opened. Everything runs in the browser with sample data
 * and resets on reload: no backend, no keys. Links to `#<anchor>` open and scroll to a card.
 */
export function TryIt({ c, locale }: { c: TryItCopy; locale: Locale }) {
  const demos: {
    copy: (typeof c)["orders" | "chat" | "report"];
    icon: React.ReactNode;
    demo: DemoProps;
  }[] = [
    {
      copy: c.orders,
      icon: <ClipboardList size={22} strokeWidth={1.75} aria-hidden="true" />,
      demo: {
        kind: "orders",
        ui: c.orders.ui,
        business: kriukKiana.business.name,
        products: kriukKiana.products.items.map((p) => ({
          id: p.id,
          name: p.name,
          size: p.size,
          price: p.price,
        })),
      },
    },
    {
      copy: c.chat,
      icon: <MessagesSquare size={22} strokeWidth={1.75} aria-hidden="true" />,
      demo: { kind: "chat", ui: c.chat.ui, data: chatData() },
    },
    {
      copy: c.report,
      icon: <ChartColumn size={22} strokeWidth={1.75} aria-hidden="true" />,
      demo: { kind: "report", ui: c.report.ui, locale, sampleUrl: asset("/demo/otomasi/penjualan-kopi-elysia.csv") },
    },
  ];

  return (
    <section className="relative border-t border-border py-16 sm:py-24" aria-labelledby="try-title" id="coba">
      <SectionLabel>{c.label}</SectionLabel>
      <div className={wrap}>
        <div data-reveal className="max-w-2xl">
          <TwoTone a={c.titleA} b={c.titleB} className="text-[28px] leading-[1.15] sm:text-[40px]" id="try-title" />
          <p className="mt-5 text-text-muted">{c.intro}</p>
        </div>
        <ul className="mt-10 grid gap-5">
          {demos.map(({ copy, icon, demo }) => (
            <li key={copy.anchor}>
              <DemoCard
                anchor={copy.anchor}
                title={copy.title}
                icon={icon}
                before={copy.before}
                beforeLabel={c.beforeLabel}
                real={copy.real}
                open={c.open}
                close={c.close}
                demo={demo}
                cta={
                  <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-text">
                      {c.ask}
                      {PRICES_VISIBLE && (
                        <span className="block text-sm text-text-muted">
                          {copy.priced}{" "}
                          <Link href={href("pricing", locale)} className="font-semibold text-primary underline underline-offset-4">
                            {c.seePrices}
                          </Link>
                        </span>
                      )}
                    </p>
                    <WhatsAppButton where={`try_${demo.kind}`} message={copy.message} size="sm" className="shrink-0 self-start sm:self-auto">
                      {c.askButton}
                    </WhatsAppButton>
                  </div>
                }
              />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-text-muted" data-reveal>
          {c.system.text} {/* Plain <a>: the dashboard demo has its own root layout. */}
          <a
            href={asset("/demo/sistem-pesanan")}
            className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:text-primary-hover"
          >
            {c.system.link}
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}
