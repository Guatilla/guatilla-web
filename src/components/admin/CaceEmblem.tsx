import Image from "next/image";

type CaceEmblemProps = {
  className?: string;
  preload?: boolean;
  sizes: string;
};

export default function CaceEmblem({
  className = "",
  preload = false,
  sizes,
}: CaceEmblemProps) {
  return (
    <span className={`relative block overflow-hidden bg-white ${className}`}>
      <Image
        src="/assets/cace-logo-oficial.png"
        alt="Símbolo oficial de CACE L&G S.A.S."
        width={640}
        height={640}
        preload={preload}
        sizes={sizes}
        className="absolute left-1/2 top-[-10%] h-auto w-[180%] max-w-none -translate-x-1/2"
      />
    </span>
  );
}
