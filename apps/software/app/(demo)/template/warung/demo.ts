// The 02 Warung demo: Warung Mbok Mirah (made up). Imports only the Warung template.
import content from "@/content/demo/warung-mbok-mirah.json";
import { warung } from "@/templates/warung";
import { loadDemo } from "@/templates/shared/demo";

export const demo = loadDemo("warung", warung, content);
