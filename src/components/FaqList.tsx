"use client";

import { Fragment } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { faqsByLang } from "@/lib/i18n";

export function FaqList() {
  const { lang } = useLanguage();
  const faqs = faqsByLang[lang];

  return (
    <div className="faq-list">
      {faqs.map((faq) => (
        <Fragment key={faq.question}>
          <hr className="rule" />
          <details className="faq-item">
            <summary className="faq-question">
              <span className="title-2">{faq.question}</span>
              <span className="faq-icon" aria-hidden="true" />
            </summary>
            <div className="faq-answer">
              <p className="body-7">{faq.answer}</p>
            </div>
          </details>
        </Fragment>
      ))}
      <hr className="rule" />
    </div>
  );
}
