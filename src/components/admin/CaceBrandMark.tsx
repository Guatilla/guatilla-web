import Image from "next/image";

type CaceWordmarkProps = {
  className?: string;
  tone?: "ink" | "light";
  priority?: boolean;
};

export function CaceWordmark({ className = "", tone = "ink", priority = false }: CaceWordmarkProps) {
  return (
    <span
      role="img"
      aria-label="CACE L&G S.A.S."
      className={`relative block aspect-[5.2/1] overflow-hidden ${className}`}
    >
      <Image
        src="/assets/cace-logo-ink.png"
        alt=""
        aria-hidden="true"
        width={420}
        height={421}
        priority={priority}
        className={`absolute left-0 top-0 h-auto w-full max-w-none ${
          tone === "light" ? "brightness-0 invert" : "brightness-0"
        }`}
        style={{ transform: "translateY(-59%)" }}
      />
    </span>
  );
}

type CaceBrandMarkProps = {
  className?: string;
  priority?: boolean;
};

export default function CaceBrandMark({ className = "", priority = false }: CaceBrandMarkProps) {
  return (
    <span role="img" aria-label="Logotipo de CACE L&G S.A.S." className={`block ${className}`}>
      <span className="relative block aspect-[1.75/1] overflow-hidden" aria-hidden="true">
        <Image
          src="/assets/cace-logo-oficial.png"
          alt=""
          width={640}
          height={640}
          priority={priority}
          className="absolute inset-x-0 top-0 h-auto w-full"
        />
      </span>
      <CaceWordmark className="mx-auto -mt-1 w-[96%]" />
    </span>
  );
}
