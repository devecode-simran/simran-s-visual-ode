import { Badge } from "@/components/ui/badge";
import { heroPortraitSrc, portraitSrc } from "@/lib/portrait";

type HeroPortraitProps = {
  className?: string;
  showTag?: boolean;
  size?: "default" | "hero";
};

const sizeClasses = {
  default: "max-w-[220px] sm:max-w-[240px]",
  hero: "hero-portrait--hero w-full max-w-[12.5rem] sm:max-w-[15rem] md:max-w-[21rem] lg:max-w-[25rem] xl:max-w-[28rem]",
};

export function HeroPortrait({
  className = "",
  showTag = true,
  size = "default",
}: HeroPortraitProps) {
  const src = size === "hero" ? heroPortraitSrc : portraitSrc;

  return (
    <div className={`hero-portrait mx-auto w-full ${sizeClasses[size]} ${className}`}>
      <div className="hero-portrait__ring overflow-hidden rounded-full">
        <img
          src={src}
          alt="Simran Sinha"
          width={560}
          height={700}
          className={
            size === "hero"
              ? "aspect-[4/5] w-full object-cover object-[center_12%] transition-transform duration-500 hover:scale-[1.03]"
              : "aspect-square w-full object-cover object-[center_18%] transition-transform duration-500 hover:scale-[1.04]"
          }
        />
      </div>
      {showTag && <Badge variant="portrait">Hey, I&apos;m Simran</Badge>}
    </div>
  );
}
