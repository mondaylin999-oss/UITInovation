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
    <section className={`school-signature${home ? " is-home" : ""}`} aria-label={t("campusPhoto")}>
      <div className="school-signature-media">
        <Image
          src={site.campus}
          alt={t("campusPhoto")}
          fill
          sizes="100vw"
          className="school-signature-photo"
          loading={home ? "eager" : "lazy"}
          fetchPriority={home ? "high" : "auto"}
        />
      </div>
    </section>
  );
}
