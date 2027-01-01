"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { site } from "@/lib/site";

export function IdentityHeader() {
  const { lang, t } = useLanguage();

  return (
    <div className="identity-header">
      <div className="container identity-header-inner">
        <Link href="/" className="identity-brand" aria-label={t("uitHome")}>
          <Image src={site.logo} alt="" width={72} height={72} className="identity-logo" loading="eager" />
          <span>
            {lang === "my" ? (
              <span className="identity-name-my">{site.universityMy}</span>
            ) : (
              <span className="identity-name">{site.university}</span>
            )}
          </span>
        </Link>
      </div>
    </div>
  );
}
