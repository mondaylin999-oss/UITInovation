"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

type MediaImageProps = ImageProps & {
  frameClassName?: string;
};

export function MediaImage({ frameClassName, alt, className, onLoad, ...props }: MediaImageProps) {
  const { t } = useLanguage();
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const image = frameRef.current?.querySelector("img");
    if (image?.complete && image.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [props.src]);

  return (
    <span
      ref={frameRef}
      className={`media-frame${loaded ? " is-loaded" : ""}${frameClassName ? ` ${frameClassName}` : ""}`}
    >
      <span className="media-placeholder" aria-hidden="true">
        <span className="sr-only">{t("imageLoading")}</span>
      </span>
      <Image
        {...props}
        alt={alt}
        className={className}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        onError={() => setLoaded(true)}
      />
    </span>
  );
}
