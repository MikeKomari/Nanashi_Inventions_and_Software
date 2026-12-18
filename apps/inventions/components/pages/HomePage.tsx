import type { Copy } from "@/content/i18n/en";
import { seenIn } from "@/content/inventions";
import { Stage } from "@/components/home/Stage";
import { NameStory } from "@/components/home/NameStory";
import { SevenStars } from "@/components/home/SevenStars";
import { InventionsSection } from "@/components/home/InventionsSection";
import { Engineering } from "@/components/home/Engineering";
import { BlueprintStrip } from "@/components/home/BlueprintStrip";
import { JoinBand } from "@/components/home/JoinBand";
import { Founder } from "@/components/home/Founder";

/**
 * Home (D-08, 3 Dec 2026): stage → the name → the seven principles → the inventions → the six-part
 * blueprint strip → Engineering → the Join us band → founder line. The Software band and footer come
 * from the layout.
 */
export function HomePage({ t }: { t: Copy }) {
  return (
    <>
      <Stage t={t} logo="3d" />
      <NameStory t={t} />
      <SevenStars t={t} seen={seenIn(t.locale)} />
      <InventionsSection t={t} />
      <BlueprintStrip t={t} />
      <Engineering t={t} />
      <JoinBand t={t} />
      <Founder t={t} />
    </>
  );
}
