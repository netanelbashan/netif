import { useEffect, useRef } from "react";
import logo from "@/assets/brand/bashan-digital-logo-mark.png.asset.json";

export function BrandMark({ className = "" }: { className?: string }) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && !image.naturalWidth) image.src = "/favicon.png";
  }, []);

  return (
    <img
      ref={imageRef}
      aria-hidden="true"
      className={className}
      src={logo.url}
      alt=""
      width={1418}
      height={709}
      onError={(event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = "/favicon.png";
      }}
    />
  );
}
