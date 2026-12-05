import logo from "@/assets/brand/bashan-digital-logo.png.asset.json";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <img
      aria-hidden="true"
      className={className}
      src={logo.url}
      alt=""
      width={768}
      height={768}
    />
  );
}
