// The 07 Usaha demo: Griya Rangka (made up). Imports only the Usaha template.
import content from "@/content/demo/griya-rangka.json";
import { usaha } from "@/templates/usaha";
import { loadDemo } from "@/templates/shared/demo";

export const demo = loadDemo("usaha", usaha, content);
