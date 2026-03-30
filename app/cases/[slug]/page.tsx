import { CaseMediaImage } from "@/components/cases/case-media-image";
import {
  COMPANY_LABEL,
  getAllSlugs,
  getUseCaseBySlug,
} from "@/data/use-cases";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const useCase = getUseCaseBySlug(slug);
  if (!useCase) return { title: "사례" };
  return {
    title: `${useCase.title} · 사례`,
    description: useCase.summary,
  };
}

function SectionTitle({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white"
    >
      {children}
    </h2>
  );
}

export default async function CaseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const useCase = getUseCaseBySlug(slug);
  if (!useCase) notFound();

  const companyName = COMPANY_LABEL[useCase.company];
  const media = useCase.media;
  /** 금비 일부 사례: 이미지 폭을 한 단계 좁게 */
  const compactCaseMedia =
    slug === "geumbi-furnace-ai-monitoring" ||
    slug === "geumbi-ai-legal-search";

  return (
    <article className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/cases"
        className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        ← 사례 목록
      </Link>

      <header className="mt-6">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {companyName}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {useCase.title}
        </h1>
        {useCase.owner ? (
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            진행 · {useCase.owner}
          </p>
        ) : null}
        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {useCase.summary}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="태그">
          {useCase.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              {tag}
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-10 flex flex-col gap-10 border-t border-slate-200 pt-10 dark:border-slate-800">
        <section className="flex flex-col gap-3" aria-labelledby="detail-problem">
          <SectionTitle id="detail-problem">문제 상황</SectionTitle>
          <p className="leading-relaxed text-slate-700 dark:text-slate-300">
            {useCase.problem}
          </p>
        </section>

        {useCase.asIsToBeSteps ? (
          <section
            className="flex flex-col gap-4"
            aria-labelledby="detail-as-is-to-be-flow"
          >
            <SectionTitle id="detail-as-is-to-be-flow">AS IS - TO BE</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2 sm:items-stretch">
              <div className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/90 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  AS IS
                </p>
                {useCase.asIsToBeSteps.listStyle === "bullet" ? (
                  <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-800 marker:text-slate-400 dark:text-slate-200 dark:marker:text-slate-500">
                    {useCase.asIsToBeSteps.asIs.map((step, index) => (
                      <li key={`asis-${index}`}>{step}</li>
                    ))}
                  </ul>
                ) : (
                  <ol className="mt-4 flex flex-col gap-3">
                    {useCase.asIsToBeSteps.asIs.map((step, index) => (
                      <li
                        key={`asis-${index}`}
                        className="flex gap-3 text-sm leading-relaxed text-slate-800 dark:text-slate-200"
                      >
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-800 dark:bg-slate-700 dark:text-slate-100"
                          aria-hidden
                        >
                          {index + 1}
                        </span>
                        <span className="min-w-0 pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
              <div className="flex flex-col rounded-xl border border-emerald-200/90 bg-emerald-50/50 p-5 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/25">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300/90">
                  TO BE
                </p>
                {useCase.asIsToBeSteps.listStyle === "bullet" ? (
                  <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-800 marker:text-emerald-600 dark:text-emerald-100 dark:marker:text-emerald-400">
                    {useCase.asIsToBeSteps.toBe.map((step, index) => (
                      <li key={`tobe-${index}`}>{step}</li>
                    ))}
                  </ul>
                ) : (
                  <ol className="mt-4 flex flex-col gap-3">
                    {useCase.asIsToBeSteps.toBe.map((step, index) => (
                      <li
                        key={`tobe-${index}`}
                        className="flex gap-3 text-sm leading-relaxed text-slate-800 dark:text-emerald-50"
                      >
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white dark:bg-emerald-700"
                          aria-hidden
                        >
                          {index + 1}
                        </span>
                        <span className="min-w-0 pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>
          </section>
        ) : null}

        {useCase.timeSavingsVisual ? (
          <section
            className="flex flex-col gap-4"
            aria-labelledby="detail-time-savings"
          >
            <SectionTitle id="detail-time-savings">월간 수행 시간</SectionTitle>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-linear-to-br from-slate-50 to-emerald-50/80 p-6 shadow-sm dark:border-slate-800 dark:from-slate-900/80 dark:to-emerald-950/30">
              {useCase.timeSavingsVisual.headline ? (
                <p className="mb-5 text-center text-base font-bold tracking-tight text-emerald-800 dark:text-emerald-200">
                  {useCase.timeSavingsVisual.headline}
                </p>
              ) : null}
              <div className="flex flex-col items-stretch gap-6 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
                <div className="flex flex-1 flex-col items-center rounded-xl border border-slate-200/80 bg-white/90 px-6 py-5 text-center dark:border-slate-700 dark:bg-slate-950/50">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {useCase.timeSavingsVisual.beforeLabel ?? "자동화 전 (월)"}
                  </p>
                  <p className="mt-2 text-3xl font-bold tabular-nums tracking-tight text-slate-900 dark:text-white">
                    {useCase.timeSavingsVisual.monthlyBeforeValue}
                  </p>
                </div>
                <div
                  className="hidden shrink-0 text-2xl font-light text-emerald-600 sm:block dark:text-emerald-400"
                  aria-hidden
                >
                  →
                </div>
                <div className="flex flex-1 flex-col items-center rounded-xl border border-emerald-200/90 bg-white/90 px-6 py-5 text-center dark:border-emerald-800/50 dark:bg-emerald-950/40">
                  <p className="text-xs font-medium uppercase tracking-wide text-emerald-800 dark:text-emerald-300/90">
                    {useCase.timeSavingsVisual.afterLabel ?? "자동화 후 (월)"}
                  </p>
                  <p className="mt-2 text-3xl font-bold tabular-nums tracking-tight text-emerald-700 dark:text-emerald-200">
                    {useCase.timeSavingsVisual.monthlyAfterValue}
                  </p>
                </div>
              </div>
              {useCase.timeSavingsVisual.annualBeforeValue &&
              useCase.timeSavingsVisual.annualAfterValue ? (
                <div className="mt-6 flex flex-col items-stretch gap-4 border-t border-slate-200/80 pt-6 dark:border-slate-700 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
                  <div className="flex flex-1 flex-col items-center rounded-lg border border-dashed border-slate-300 bg-white/70 px-4 py-3 text-center dark:border-slate-600 dark:bg-slate-950/40">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      연간 (자동화 전)
                    </p>
                    <p className="mt-1 text-xl font-bold tabular-nums text-slate-800 dark:text-slate-100">
                      {useCase.timeSavingsVisual.annualBeforeValue}
                    </p>
                  </div>
                  <div
                    className="hidden text-xl text-emerald-600 sm:block dark:text-emerald-400"
                    aria-hidden
                  >
                    →
                  </div>
                  <div className="flex flex-1 flex-col items-center rounded-lg border border-dashed border-emerald-300/90 bg-emerald-50/60 px-4 py-3 text-center dark:border-emerald-800/60 dark:bg-emerald-950/30">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-emerald-800 dark:text-emerald-300/90">
                      연간 (자동화 후)
                    </p>
                    <p className="mt-1 text-xl font-bold tabular-nums text-emerald-800 dark:text-emerald-100">
                      {useCase.timeSavingsVisual.annualAfterValue}
                    </p>
                  </div>
                </div>
              ) : null}
              <p className="mt-6 border-t border-slate-200/80 pt-5 text-center text-sm font-semibold leading-relaxed text-emerald-900 dark:border-slate-700 dark:text-emerald-100">
                {useCase.timeSavingsVisual.annualSummary}
              </p>
            </div>
          </section>
        ) : null}

        {media?.asIsToBeSingle ? (
          <section
            className="mx-auto flex w-full max-w-2xl flex-col gap-3"
            aria-labelledby="detail-as-is-to-be"
          >
            <SectionTitle id="detail-as-is-to-be">AS IS - TO BE</SectionTitle>
            <CaseMediaImage
              src={media.asIsToBeSingle}
              alt={`${useCase.title} AS IS - TO BE`}
              sizes="(max-width: 768px) 100vw, min(672px, 90vw)"
            />
          </section>
        ) : null}

        {media?.workflowAsIs && media?.workflowToBe ? (
          <section
            className="flex flex-col gap-3"
            aria-labelledby="detail-as-is-to-be-dual"
          >
            <SectionTitle id="detail-as-is-to-be-dual">AS IS - TO BE</SectionTitle>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5 sm:items-start lg:gap-6">
              <CaseMediaImage
                src={media.workflowAsIs}
                alt={`${useCase.title} AS-IS 워크플로우`}
                sizes="(max-width: 640px) 100vw, min(560px, 48vw)"
              />
              <CaseMediaImage
                src={media.workflowToBe}
                alt={`${useCase.title} TO-BE 워크플로우`}
                sizes="(max-width: 640px) 100vw, min(560px, 48vw)"
              />
            </div>
          </section>
        ) : (
          <>
            {media?.workflowAsIs ? (
              <section
                aria-label={`${useCase.title} 기존 워크플로우 다이어그램`}
              >
                <CaseMediaImage
                  src={media.workflowAsIs}
                  alt={`${useCase.title} 기존 워크플로우`}
                />
              </section>
            ) : null}

            {media?.workflowToBe ? (
              <section
                aria-label={`${useCase.title} 개선 워크플로우 다이어그램`}
              >
                <CaseMediaImage
                  src={media.workflowToBe}
                  alt={`${useCase.title} 개선 워크플로우`}
                />
              </section>
            ) : null}
          </>
        )}

        <section
          className="flex flex-col gap-3"
          aria-labelledby="detail-application"
        >
          <SectionTitle id="detail-application">적용 방식 (AI 활용)</SectionTitle>
          {useCase.applicationVisual ? (
            <div className="flex flex-col gap-5">
              <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                {useCase.application}
              </p>
              <div>
                <p className="mb-4 text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
                  자동화 개발
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {useCase.applicationVisual.cards.map((card, index) => (
                    <div
                      key={card.title}
                      className="relative rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white dark:bg-white dark:text-slate-900"
                          aria-hidden
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-[15px] font-semibold leading-snug text-slate-900 dark:text-white">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {card.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <p className="leading-relaxed text-slate-700 dark:text-slate-300">
              {useCase.application}
            </p>
          )}
        </section>

        {media?.implementation ? (
          <section
            aria-label={`${useCase.title} 구현`}
            className="mx-auto w-full max-w-3xl"
          >
            <CaseMediaImage
              src={media.implementation}
              alt={`${useCase.title} 구현`}
              sizes="(max-width: 768px) 100vw, min(768px, 85vw)"
            />
          </section>
        ) : null}

        {useCase.impactNarrative ? (
          <section
            className="flex flex-col gap-3"
            aria-labelledby="detail-impact"
          >
            <SectionTitle id="detail-impact">Impact</SectionTitle>
            <p className="leading-relaxed text-slate-700 dark:text-slate-300">
              {useCase.impactNarrative}
            </p>
          </section>
        ) : media?.impact ? (
          <section
            className={`mx-auto flex w-full flex-col gap-3 ${compactCaseMedia ? "max-w-2xl" : "max-w-3xl"}`}
            aria-labelledby="detail-impact"
          >
            <SectionTitle id="detail-impact">Impact</SectionTitle>
            <CaseMediaImage
              src={media.impact}
              alt={`${useCase.title} Impact`}
              sizes={
                compactCaseMedia
                  ? "(max-width: 768px) 100vw, min(672px, 90vw)"
                  : "(max-width: 768px) 100vw, min(768px, 85vw)"
              }
            />
          </section>
        ) : null}

        <section className="flex flex-col gap-4" aria-labelledby="detail-result">
          <SectionTitle id="detail-result">결과 (Before / After)</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/40">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Before
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {useCase.resultBefore}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300/90">
                After
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                {useCase.resultAfter}
              </p>
            </div>
          </div>
          {media?.resultImage ? (
            <div className="mx-auto mt-4 w-full max-w-5xl">
              {media.resultImageCaption ? (
                <p className="mb-3 text-center text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {media.resultImageCaption}
                </p>
              ) : null}
              <CaseMediaImage
                src={media.resultImage}
                alt={
                  media.resultImageCaption
                    ? `${useCase.title} ${media.resultImageCaption}`
                    : `${useCase.title} 결과`
                }
                sizes="(max-width: 768px) 100vw, min(1024px, 90vw)"
              />
            </div>
          ) : null}
        </section>

        {media?.automationDemo ? (
          <section
            aria-label={`${useCase.title} 자동화 시연`}
            className={`mx-auto w-full ${compactCaseMedia ? "max-w-2xl" : "max-w-3xl"}`}
          >
            <CaseMediaImage
              src={media.automationDemo}
              alt={`${useCase.title} 자동화 시연`}
              sizes={
                compactCaseMedia
                  ? "(max-width: 768px) 100vw, min(672px, 90vw)"
                  : "(max-width: 768px) 100vw, min(768px, 85vw)"
              }
            />
          </section>
        ) : null}
      </div>
    </article>
  );
}
