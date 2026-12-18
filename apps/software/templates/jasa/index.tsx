// The 05 Jasa template as the demo route sees it: parse a content file, then render it.
import { parseContent } from "../shared/schema";
import type { TemplateKind } from "../shared/kind";
import { jasaContentSchema } from "./schema";
import { jasaFontClassName, jasaThemeStyle } from "./theme";
import { JasaTemplate } from "./JasaTemplate";

export const jasa: TemplateKind = {
  load(data, file, credit) {
    const content = parseContent(jasaContentSchema, data, file);
    return {
      lang: content.lang,
      title: content.seo.title,
      description: content.seo.description,
      name: content.business.name,
      accent: content.colors.accent,
      onAccent: content.colors.onAccent,
      fontClassName: jasaFontClassName,
      bodyStyle: jasaThemeStyle(content.colors),
      tryIt: { accentVar: "--jasa-accent", onAccentVar: "--jasa-on-accent", contrastAgainst: [content.colors.background, content.colors.panel] },
      page: <JasaTemplate content={content} credit={credit} />,
    };
  },
};
