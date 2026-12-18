import { asset, BASE_PATH, CONTACT } from "@/lib/site";
import { waLink } from "@/templates/shared/whatsapp";
import styles from "../DemoBar.module.css";

/** The slim Nanashi bar on the order dashboard demo: "Ini demo sistem pesanan · Tanya sistem seperti ini →". */
export function SystemBar({ message }: { message: string }) {
  return (
    <div className={styles.bar} data-demo-bar>
      <div className={styles.inner}>
        <a href={BASE_PATH} className={styles.home} aria-label="Nanashi Software">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/brand/nanashi-symbol-reversed.svg")} alt="" width={18} height={18} />
        </a>
        <span>Ini demo sistem pesanan</span>
        <span className={styles.sep} aria-hidden="true">
          ·
        </span>
        <a href={waLink(CONTACT.whatsapp, message)} target="_blank" rel="noopener noreferrer" data-wa-where="demo_bar" className={styles.cta}>
          Tanya sistem seperti ini&nbsp;→
        </a>
      </div>
    </div>
  );
}
