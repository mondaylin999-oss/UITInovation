"use client";

import { Check, Copy, ShareNetwork } from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

type ShareButtonProps = {
  title: string;
  text: string;
};

export function ShareButton({ title, text }: ShareButtonProps) {
  const { t } = useLanguage();
  const [status, setStatus] = useState<"idle" | "copied" | "shared">("idle");

  async function copyLink() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const field = document.createElement("textarea");
      field.value = url;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setStatus("copied");
    window.setTimeout(() => setStatus("idle"), 2000);
  }

  async function shareProject() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        setStatus("shared");
        window.setTimeout(() => setStatus("idle"), 2000);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    await copyLink();
  }

  return (
    <div className="share-actions">
      <button className="button button--tertiary button-md" type="button" onClick={shareProject}>
        {status === "shared" ? <Check size={16} weight="regular" aria-hidden="true" /> : <ShareNetwork size={16} weight="regular" aria-hidden="true" />}
        {status === "shared" ? t("shared") : t("share")}
      </button>
      <button className="button button--tertiary button-md" type="button" onClick={copyLink}>
        {status === "copied" ? <Check size={16} weight="regular" aria-hidden="true" /> : <Copy size={16} weight="regular" aria-hidden="true" />}
        {status === "copied" ? t("copied") : t("copyLink")}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "copied" ? t("linkCopied") : status === "shared" ? t("projectShared") : ""}
      </span>
    </div>
  );
}
