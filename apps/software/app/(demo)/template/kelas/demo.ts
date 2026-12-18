// The 09 Kelas demo: Sanggar Lentera (made up). Imports only the Kelas template.
import content from "@/content/demo/sanggar-lentera.json";
import { kelas } from "@/templates/kelas";
import { loadDemo } from "@/templates/shared/demo";

export const demo = loadDemo("kelas", kelas, content);
