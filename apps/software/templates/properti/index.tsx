// The 08 Properti template as the demo routes see it: parse a content file, then render the main page.
// Listing pages use parseProperti + ListingPage directly.
import { parseContent } from "../shared/schema";
import type { TemplateKind } from "../shared/kind";
import { propertiContentSchema, type PropertiContent } from "./schema";
import { propertiFontClassName, propertiThemeStyle } from "./theme";
import { PropertiTemplate } from "./PropertiTemplate";

export { ListingPage } from "./ListingPage";
export { listingSlug } from "./listing";

export const parseProperti = (data: unknown, file: string): PropertiContent => parseContent(propertiContentSchema, data, file);

export const properti: TemplateKind = {
  load(data, file, credit) {
    const content = parseProperti(data, file);
    return {
      lang: content.lang,
      title: content.seo.title,
      description: content.seo.description,
      name: content.business.name,
      accent: content.colors.accent,
      onAccent: content.colors.onAccent,
      fontClassName: propertiFontClassName,
      bodyStyle: propertiThemeStyle(content.colors),
      tryIt: { accentVar: "--properti-accent", onAccentVar: "--properti-on-accent", contrastAgainst: [content.colors.background, content.colors.panel] },
      page: <PropertiTemplate content={content} credit={credit} />,
    };
  },
};
