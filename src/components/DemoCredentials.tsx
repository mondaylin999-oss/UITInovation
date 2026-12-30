"use client";

import { Check, Copy } from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import type { DemoCredentials as DemoCredentialsData } from "@/data/projects";

type DemoCredentialsProps = {
  credentials: DemoCredentialsData;
};

export function DemoCredentials({ credentials }: DemoCredentialsProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState<string | null>(null);

  async function copyValue(value: string) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const field = document.createElement("textarea");
      field.value = value;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(value);
    window.setTimeout(() => setCopied((current) => (current === value ? null : current)), 2000);
  }

  return (
    <div className="demo-credentials">
      <p className="body-7">{credentials.note}</p>
      <div className="credential-password">
        <p className="caption-4">{t("demoPassword")}</p>
        <div className="credential-row">
          <code className="title-3">{credentials.password}</code>
          <button
            className="button button--tertiary button-md"
            type="button"
            onClick={() => copyValue(credentials.password)}
          >
            {copied === credentials.password ? (
              <Check size={16} weight="regular" aria-hidden="true" />
            ) : (
              <Copy size={16} weight="regular" aria-hidden="true" />
            )}
            {copied === credentials.password ? t("copied") : t("copyCredential")}
          </button>
        </div>
      </div>
      <ul className="credential-list">
        {credentials.accounts.map((account) => (
          <li key={account.email} className="credential-card">
            <p className="caption-4">{account.role}</p>
            <div className="credential-row">
              <code className="title-3">{account.email}</code>
              <button
                className="button button--tertiary button-md"
                type="button"
                onClick={() => copyValue(account.email)}
              >
                {copied === account.email ? (
                  <Check size={16} weight="regular" aria-hidden="true" />
                ) : (
                  <Copy size={16} weight="regular" aria-hidden="true" />
                )}
                {copied === account.email ? t("copied") : t("copyCredential")}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
