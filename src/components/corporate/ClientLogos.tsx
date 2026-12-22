import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { CORPORATE_CLIENTS, CORPORATE_CLIENTS_ALSO, type CorporateClient } from "@/lib/corporate";

function Logo({ client, scale = 1 }: { client: CorporateClient; scale?: number }) {
  // width/height are the drawn size, not the file's, so next/image builds its
  // 1x/2x srcset for what is actually on screen.
  const height = Math.round(client.displayHeight * scale);
  const width = Math.round((height * client.width) / client.height);
  return <Image src={client.logo} alt={client.name} width={width} height={height} />;
}

/** The full client section on /corporate: heading, logo wall, and the names without a logo. */
export async function ClientLogoWall() {
  const t = await getTranslations("corporatePage");
  const locale = await getLocale();
  const also = new Intl.ListFormat(locale === "fr" ? "fr-CA" : "en-CA", { type: "conjunction" }).format(
    CORPORATE_CLIENTS_ALSO,
  );

  return (
    <section id="clients" className="container-x section scroll-mt-[7.25rem]">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-4">
          <p className="caps">{t("clientsEyebrow")}</p>
          <h2 className="h-section mt-4 balance">{t("clientsTitle")}</h2>
          <p className="mt-4 text-ink-soft pretty">{t("clientsLede")}</p>
        </div>
        <div className="lg:col-span-8">
          <ul className="grid divide-y divide-line overflow-hidden rounded-lg border border-line bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {CORPORATE_CLIENTS.map((c) => (
              <li key={c.name} className="flex flex-col items-center px-6 py-9 text-center">
                <span className="flex h-24 items-center justify-center">
                  <Logo client={c} />
                </span>
                <span className="caps mt-5 text-muted">{c.name}</span>
              </li>
            ))}
          </ul>
          {CORPORATE_CLIENTS_ALSO.length > 0 && (
            <p className="mt-5 text-sm text-ink-soft">{t("clientsAlso", { names: also })}</p>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * A compact "Trusted by" row. On the dark corporate band of the home page the
 * logos sit on white plates, because the artwork is drawn for a light
 * background (black and grey). On a light page they stand on their own.
 */
export async function ClientLogoRow({
  tone = "dark",
  label,
  only,
}: {
  tone?: "dark" | "light";
  /** Replaces the default "Trusted by". */
  label?: string;
  /** Show only these clients, by name. */
  only?: string[];
}) {
  const t = await getTranslations("corporate");
  const clients = only ? CORPORATE_CLIENTS.filter((c) => only.includes(c.name)) : CORPORATE_CLIENTS;
  const heading = label ?? t("clientsLabel");

  if (tone === "light") {
    return (
      <div>
        <p className="caps">{heading}</p>
        <ul className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-4">
          {clients.map((c) => (
            <li key={c.name} className="flex items-center">
              <Logo client={c} scale={0.6} />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 border-t border-white/12 pt-9 sm:flex-row sm:items-center sm:gap-8">
      <p className="caps shrink-0 text-gold-pale">{heading}</p>
      <ul className="flex flex-wrap items-center gap-3">
        {clients.map((c) => (
          <li key={c.name} className="flex h-16 items-center rounded-md bg-white px-5">
            <Logo client={c} scale={0.55} />
          </li>
        ))}
      </ul>
    </div>
  );
}
