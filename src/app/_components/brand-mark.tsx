import Image from "next/image";

const logos = {
  color: { src: "/brand/skybridge-color.png", width: 770, height: 407 },
  white: { src: "/brand/skybridge-white.png", width: 863, height: 441 },
} as const;

export function BrandMark({
  className = "h-auto w-28",
  variant = "color",
}: {
  className?: string;
  variant?: keyof typeof logos;
}) {
  const logo = logos[variant];

  return (
    <Image
      src={logo.src}
      width={logo.width}
      height={logo.height}
      alt="SkyBridge Business Solutions"
      className={className}
      preload={variant === "color"}
    />
  );
}
