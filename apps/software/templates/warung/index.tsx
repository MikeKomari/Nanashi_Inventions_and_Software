// The 02 Warung template as the demo route sees it: parse a content file, then render it.
import { parseContent } from "../shared/schema";
import type { TemplateKind } from "../shared/kind";
import { warungContentSchema } from "./schema";
import { warungFontClassName, warungThemeStyle } from "./theme";
import { WarungTemplate } from "./WarungTemplate";

export const warung: TemplateKind = {
  load(data, file, credit) {
    const content = parseContent(warungContentSchema, data, file);
    return {
      lang: content.lang,
      title: content.seo.title,
      description: content.seo.description,
      name: content.business.name,
      accent: content.colors.accent,
      onAccent: content.colors.onAccent,
      fontClassName: warungFontClassName,
      bodyStyle: warungThemeStyle(content.colors),
      tryIt: { accentVar: "--warung-accent", onAccentVar: "--warung-on-accent", contrastAgainst: [content.colors.background, content.colors.panel] },
      page: <WarungTemplate content={content} credit={credit} />,
    };
  },
};
