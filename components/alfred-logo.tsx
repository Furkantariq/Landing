import Image from "next/image";
import Link from "next/link";

type AlfredLogoProps = {
  /** Nav: compact wordmark. Footer: slightly larger. */
  variant?: "nav" | "footer";
  className?: string;
  /** Set false when the logo sits inside another link or is decorative only. */
  linked?: boolean;
};

const sizes = {
  nav: {
    width: 459,
    height: 220,
    boxClassName: "h-12 sm:h-14 lg:h-16",
    imageClassName: "max-h-full w-auto",
  },
  footer: {
    width: 459,
    height: 220,
    boxClassName: "h-12 sm:h-14",
    imageClassName: "max-h-full w-auto",
  },
} as const;

export function AlfredLogo({
  variant = "nav",
  className = "",
  linked = true,
}: AlfredLogoProps) {
  const { width, height, boxClassName, imageClassName } = sizes[variant];

  const image = (
    <span className={`inline-flex items-center ${boxClassName}`}>
      <Image
        alt="Alfred"
        className={`${imageClassName} block object-contain object-left`}
        height={height}
        priority={variant === "nav"}
        src="/alfred-logo-trim.png"
        width={width}
      />
    </span>
  );

  if (!linked) {
    return <span className={`inline-flex shrink-0 items-center ${className}`}>{image}</span>;
  }

  return (
    <Link
      aria-label="Alfred home"
      className={`inline-flex shrink-0 items-center ${className}`}
      href="/"
    >
      {image}
    </Link>
  );
}
