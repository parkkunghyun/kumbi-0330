import Link from "next/link";
import { UseCaseCard } from "@/components/cases/use-case-card";
import {
  COMPANY_LABEL,
  COMPANY_ORDER,
  getUseCasesByCompany,
} from "@/data/use-cases";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI 업무 자동화 사례",
  description:
    "금비·신우·삼화왕관 계열사별 AI 업무 자동화 USE CASE를 소개합니다.",
};

export default function CasesPage() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 bg-slate-50/90 px-4 py-10 sm:px-6 sm:py-12 dark:bg-transparent">
      <div className="mb-10 sm:mb-12">
        <Link
          href="/"
          className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          ← 홈으로
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          AI 업무 자동화 사례
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
          계열사별로 구분된 USE CASE를 확인하고, 카드를 눌러 상세 내용을
          살펴보세요.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8 lg:gap-x-10">
        {COMPANY_ORDER.map((companyId) => {
          const label = COMPANY_LABEL[companyId];
          const cases = getUseCasesByCompany(companyId);

          return (
            <section
              key={companyId}
              aria-labelledby={`company-${companyId}`}
              className="scroll-mt-8 min-w-0"
            >
              <h2
                id={`company-${companyId}`}
                className="mb-5 text-center text-xl font-bold tracking-tight text-slate-900 lg:text-left dark:text-white"
              >
                {label}
              </h2>

              {cases.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-500">
                  등록된 사례가 없습니다.
                </p>
              ) : (
                <ul className="flex w-full flex-col gap-4">
                  {cases.map((u) => (
                    <li key={u.slug}>
                      <UseCaseCard
                        slug={u.slug}
                        title={u.title}
                        summary={u.summary}
                        tags={u.tags}
                        owner={u.owner}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}
