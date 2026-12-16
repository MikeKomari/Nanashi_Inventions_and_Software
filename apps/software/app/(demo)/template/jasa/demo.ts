// The 05 Jasa demo: Cukur Cakra (made up). Imports only the Jasa template.
import content from "@/content/demo/cukur-cakra.json";
import laundry from "@/content/demo/examples/laundry-wangi-wening.json";
import salon from "@/content/demo/examples/salon-sekar-sari.json";
import { jasa } from "@/templates/jasa";
import { loadDemo } from "@/templates/shared/demo";

export const demo = loadDemo("jasa", jasa, content);

// Not published: these prove that a laundry (pick-up mode, prices per kg) and a salon (another time zone,
// long services) fit the same content file shape. They are only parsed, so a schema change that breaks them
// fails `npm run build`.
jasa.load(laundry, "content/demo/examples/laundry-wangi-wening.json");
jasa.load(salon, "content/demo/examples/salon-sekar-sari.json");
