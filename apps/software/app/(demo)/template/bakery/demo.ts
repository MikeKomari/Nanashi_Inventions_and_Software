// The 03 Bakery demo: Dapur Ranum (made up). Imports only the Bakery template.
import content from "@/content/demo/dapur-ranum.json";
import { bakery } from "@/templates/bakery";
import { loadDemo } from "@/templates/shared/demo";

export const demo = loadDemo("bakery", bakery, content);
