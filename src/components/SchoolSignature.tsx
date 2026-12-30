"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { site } from "@/lib/site";

export function SchoolSignature() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const home = pathname === "/";

  return (
    <section className={`school-signature${home ? " is-home" : ""}`} aria-label={t("universityName")}>
      <Image
        src={site.campus}
        alt={t("campusPhoto")}
        width={1440}
        height={1080}
        sizes="100vw"
        className="school-signature-photo"
        loading={home ? "eager" : "lazy"}
        fetchPriority={home ? "high" : "auto"}
      />
      <div className="school-signature-panel">
        <div className="container school-signature-inner">
          <Image src={site.logo} alt="" width={72} height={72} className="school-signature-logo" />
          <div>
            <p className="school-signature-name heading-5">{t("universityName")}</p>
            <p className="caption-1">{t("universityYangon")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
