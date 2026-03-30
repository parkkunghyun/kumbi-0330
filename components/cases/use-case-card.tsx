import Link from "next/link";

type UseCaseCardProps = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  owner?: string;
};

export function UseCaseCard({
  slug,
  title,
  summary,
  tags,
  owner,
}: UseCaseCardProps) {
  return (
    <Link
      href={`/cases/${slug}`}
      className="group flex min-h-[148px] flex-col rounded-xl border border-slate-200/90 bg-white p-5 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:border-slate-300 hover:shadow-[0_4px_12px_rgba(15,23,42,0.08)] dark:border-slate-700/80 dark:bg-slate-950 dark:hover:border-slate-600"
    >
      <h3 className="text-[15px] font-bold leading-snug tracking-tight text-slate-900 dark:text-white">
        {title}
      </h3>
      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
        {summary}
      </p>
      <div className="mt-auto pt-4">
        <ul className="flex flex-wrap gap-1.5" aria-label="태그">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-slate-200/90 bg-slate-100/90 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-300"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-[13px] font-medium text-slate-900 dark:text-white">
            상세 보기
            <span className="ml-0.5 inline-block transition group-hover:translate-x-0.5">
              →
            </span>
          </span>
          {owner ? (
            <span className="shrink-0 text-[12px] text-slate-500 dark:text-slate-400">
              {owner}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
