import { BASE_PATH, CONTACT } from "@/lib/site";
import { waLink } from "@/templates/shared/whatsapp";

/** What the real version adds, the WhatsApp ask, and the Nanashi credit. */
export function DemoFooter({ message, price }: { message: string; price?: string }) {
  return (
    <footer className="mx-auto mt-10 max-w-[1400px] px-4 pb-10 sm:px-6">
      <div className="grid gap-4 rounded-2xl bg-dash-panel p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
        <div>
          <p className="font-dash-display text-xl">Versi asli bisa dipakai beberapa staf sekaligus dan datanya tersimpan aman.</p>
          <p className="mt-1 text-dash-muted">
            Demo ini berjalan di browser-mu saja. Pesanan dan stok kembali seperti awal kalau halaman dimuat ulang.
            {price && (
              <>
                {" "}
                {price}{" "}
                <a href={`${BASE_PATH}/harga`} className="font-semibold text-dash-accent underline underline-offset-4">
                  Lihat semua harga
                </a>
              </>
            )}
          </p>
        </div>
        <a
          href={waLink(CONTACT.whatsapp, message)}
          target="_blank"
          rel="noopener noreferrer"
          data-wa-where="demo_system"
          className="dash-press inline-flex min-h-12 items-center justify-center rounded-full bg-dash-accent px-6 font-semibold text-dash-on-accent"
        >
          Tanya sistem seperti ini
        </a>
      </div>
      <p className="mt-6 text-center text-sm text-dash-muted">
        <a href={BASE_PATH} className="underline underline-offset-4">
          Dibuat oleh Nanashi Software
        </a>
      </p>
    </footer>
  );
}
