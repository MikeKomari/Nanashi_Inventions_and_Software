// The 09 Kelas template as the demo route sees it: parse a content file, then render it.
import { parseContent } from "../shared/schema";
import type { TemplateKind } from "../shared/kind";
import { kelasContentSchema } from "./schema";
import { kelasFontClassName, kelasThemeStyle } from "./theme";
import { KelasTemplate } from "./KelasTemplate";

export const kelas: TemplateKind = {
  load(data, file, credit) {
    const content = parseContent(kelasContentSchema, data, file);
    return {
      lang: content.lang,
      title: content.seo.title,
      description: content.seo.description,
      name: content.business.name,
      accent: content.colors.accent,
      onAccent: content.colors.onAccent,
      fontClassName: kelasFontClassName,
      bodyStyle: kelasThemeStyle(content.colors),
      // The accent is only a button background here, never text on the page.
      tryIt: { accentVar: "--kelas-accent", onAccentVar: "--kelas-on-accent", contrastAgainst: [] },
      page: <KelasTemplate content={content} credit={credit} />,
    };
  },
};
