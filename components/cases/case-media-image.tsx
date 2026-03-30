import Image from "next/image";

type CaseMediaImageProps = {
  src: string;
  alt: string;
  /** 래퍼에 추가 클래스 (그리드 셀 등) */
  className?: string;
  sizes?: string;
};

export function CaseMediaImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, min(1152px, 92vw)",
}: CaseMediaImageProps) {
  return (
    <div
      className={`min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/40 ${className}`.trim()}
    >
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={900}
        className="h-auto w-full object-contain"
        sizes={sizes}
      />
    </div>
  );
}
