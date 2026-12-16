// The 07 Usaha template as the demo route sees it: parse a content file, then render it.
import { parseContent } from "../shared/schema";
import type { TemplateKind } from "../shared/kind";
import { usahaContentSchema } from "./schema";
import { usahaFontClassName, usahaThemeStyle } from "./theme";
import { UsahaTemplate } from "./UsahaTemplate";

export const usaha: TemplateKind = {
  load(data, file, credit) {
    const content = parseContent(usahaContentSchema, data, file);
    return {
      lang: content.lang,
      title: content.seo.title,
      description: content.seo.description,
      name: content.business.name,
      accent: content.colors.accent,
      onAccent: content.colors.onAccent,
      fontClassName: usahaFontClassName,
      bodyStyle: usahaThemeStyle(content.colors),
      // The accent is only a button background here (never text), so the picker checks it against its own text only.
      tryIt: { accentVar: "--usaha-accent", onAccentVar: "--usaha-on-accent", contrastAgainst: [] },
      page: <UsahaTemplate content={content} credit={credit} />,
    };
  },
};
