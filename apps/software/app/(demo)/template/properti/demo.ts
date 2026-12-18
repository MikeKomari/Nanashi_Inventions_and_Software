// The 08 Properti demo: Arunika Hunian (made up). Imports only the Properti template.
import content from "@/content/demo/arunika-hunian.json";
import { id as t } from "@/content/site/id";
import { BASE_PATH } from "@/lib/site";
import { parseProperti, properti } from "@/templates/properti";
import { loadDemo } from "@/templates/shared/demo";

export const demo = loadDemo("properti", properti, content);

/** The parsed content again, for the listing pages. */
export const data = parseProperti(content, "content/demo/arunika-hunian.json");
export const credit = { label: t.demo.credit, href: BASE_PATH };
