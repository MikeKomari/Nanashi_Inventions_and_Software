// The 03 Bakery template as the demo route sees it: parse a content file, then render it.
import { parseContent } from "../shared/schema";
import type { TemplateKind } from "../shared/kind";
import { bakeryContentSchema } from "./schema";
import { bakeryFontClassName, bakeryThemeStyle } from "./theme";
import { BakeryTemplate } from "./BakeryTemplate";

export const bakery: TemplateKind = {
  load(data, file, credit) {
    const content = parseContent(bakeryContentSchema, data, file);
    return {
      lang: content.lang,
      title: content.seo.title,
      description: content.seo.description,
      name: content.business.name,
      accent: content.colors.accent,
      onAccent: content.colors.onAccent,
      fontClassName: bakeryFontClassName,
      bodyStyle: bakeryThemeStyle(content.colors),
      tryIt: { accentVar: "--bakery-accent", onAccentVar: "--bakery-on-accent", contrastAgainst: [content.colors.background, content.colors.panel] },
      page: <BakeryTemplate content={content} credit={credit} />,
    };
  },
};
