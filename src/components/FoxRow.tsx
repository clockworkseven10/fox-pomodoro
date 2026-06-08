import Image from "next/image";

interface FoxRowProps {
  count: number;
}

export function FoxRow({ count }: FoxRowProps) {
  return (
    <div className="fox-row">
      {Array.from({ length: count }).map((_, i) => (
        <Image
          key={i}
          src="/images/fox_01.png"
          alt=""
          width={32}
          height={32}
          className="fox-sprite"
          aria-hidden
        />
      ))}
    </div>
  );
}
