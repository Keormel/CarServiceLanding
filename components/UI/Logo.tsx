import Image from "next/image";
import { cn } from "@/lib/utils";

// Обрезанная копия public/logo.png (без пустых полей), 1200x405
const LOGO_SRC = "/logo-site.png";
const LOGO_WIDTH = 1200;
const LOGO_HEIGHT = 405;

const sizes = {
  sm: "h-11 md:h-14",
  md: "h-14",
  lg: "h-24 sm:h-32 lg:h-36"
} as const;

interface LogoProps {
  className?: string;
  size?: keyof typeof sizes;
  priority?: boolean;
}

export default function Logo({ className, size = "sm", priority = false }: LogoProps) {
  return (
    <Image
      src={LOGO_SRC}
      alt="Aleks-Blits"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      priority={priority}
      sizes={size === "lg" ? "(min-width: 1024px) 430px, (min-width: 640px) 380px, 290px" : "170px"}
      className={cn("w-auto select-none", sizes[size], className)}
      draggable={false}
    />
  );
}
