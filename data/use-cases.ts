export type CompanyId = "geumbi" | "sinwoo" | "samhwa";

/** 금비 → 신우 → 삼화왕관 */
export const COMPANY_ORDER: CompanyId[] = ["geumbi", "sinwoo", "samhwa"];

export const COMPANY_LABEL: Record<CompanyId, string> = {
  geumbi: "금비",
  sinwoo: "신우",
  samhwa: "삼화왕관",
};

export type UseCase = {
  slug: string;
  company: CompanyId;
  /** USECASE 이름 */
  title: string;
  /** 한 줄 설명 */
  summary: string;
  tags: string[];
  /** 문제 상황 */
  problem: string;
  /** 적용 방식 (AI 활용 방식) */
  application: string;
  /** 상세 페이지에서 카드 형태로 표시 (선택) */
  applicationVisual?: {
    cards: { title: string; description: string }[];
  };
  /** AS IS / TO BE 단계 비교 (텍스트 시각화) */
  asIsToBeSteps?: {
    asIs: string[];
    toBe: string[];
    /** 기본 numbered, bullet은 불릿 리스트 */
    listStyle?: "numbered" | "bullet";
  };
  /** 월간/연간 수행 시간 절감 시각화 */
  timeSavingsVisual?: {
    /** 예: 약 90% 시간 절감 */
    headline?: string;
    monthlyBeforeValue: string;
    monthlyAfterValue: string;
    /** 카드 상단 라벨 (기본: 자동화 전/후 (월)) */
    beforeLabel?: string;
    afterLabel?: string;
    annualBeforeValue?: string;
    annualAfterValue?: string;
    annualSummary: string;
  };
  /** 결과 — Before */
  resultBefore: string;
  /** 결과 — After */
  resultAfter: string;
  /** Impact 이미지 대신 텍스트만 표시 (선택) */
  impactNarrative?: string;
  /** 카드 하단 우측에 표시 (선택) */
  owner?: string;
  /** 상세 페이지용 이미지 (`public` 기준 경로, 예: `/images/foo.png`) */
  media?: {
    workflowAsIs?: string;
    workflowToBe?: string;
    implementation?: string;
    automationDemo?: string;
    /** AS IS - TO BE 제목 아래 단일 이미지 */
    asIsToBeSingle?: string;
    /** Impact 제목 아래 이미지 */
    impact?: string;
    /** 결과 섹션에 표시하는 이미지 */
    resultImage?: string;
    /** 결과 이미지 위 소제목 (예: 자동화 결과) */
    resultImageCaption?: string;
  };
};

export const USE_CASES: UseCase[] = [
  {
    slug: "geumbi-furnace-ai-monitoring",
    company: "geumbi",
    title: "금비 용해로 AI 모니터링 시스템",
    summary:
      "하이브리드 용해로 데이터 분석 AI일원화 대시보드를 개발했습니다.",
    tags: ["대시보드 구현", "Python 분석", "AI API 활용"],
    owner: "이규빈",
    problem:
      "수기로 반복되는 데이터 입력과 검증의 비효율로 인해 오류와 신뢰도 문제가 발생하고, 보고서 생성까지 시간이 오래 걸려 의사결정이 지연되는 상황",
    asIsToBeSteps: {
      listStyle: "bullet",
      asIs: [
        "반복적으로 수동 입력",
        "다량의 데이터 수동 검증",
        "데이터 수집 및 보고서 작성까지 긴 시간 할애",
      ],
      toBe: [
        "엑셀 수집/정제 자동화",
        "대시보드를 통한 시각화",
        "신뢰도 및 정합성 확보",
      ],
    },
    application:
      "용해로 센서·운영 데이터를 한곳에 모아 Python 기반으로 분석·지표를 산출하고, AI API를 연동해 이상 탐지·요약 정보를 대시보드에서 일원화해 확인할 수 있게 구축했습니다.",
    resultBefore: "데이터 확인·분석 경로가 분산, 대응까지 소요 시간 편차 큼",
    resultAfter:
      "통합 대시보드에서 실시간 모니터링·분석 결과를 동일 화면에서 활용 가능",
    impactNarrative:
      "주에 1시간으로 줄었으며, 분석 신뢰도 99% 그리고 휴먼 에러가 감소했다.",
    media: {
      automationDemo: "/images/금비/이규빈/사례.png",
    },
  },
  {
    slug: "geumbi-ai-legal-search",
    company: "geumbi",
    title: "AI기반 법령 검색 시스템",
    summary: "법령을 AI로 자동 수집하고 현장에 즉시 적용합니다.",
    tags: ["AI법령 수집", "스마트 검색", "현장 적용"],
    owner: "신동욱",
    problem:
      "소방 및 안전 관련 법령은 기술 발전과 사회적 요구에 따라 시시각각 변화합니다. 개정 주기가 짧고 내용이 복잡해, 현장 실무자가 최신 법령을 실시간으로 파악하는 것은 사실상 불가능에 가까웠습니다.",
    application:
      "자동화 개발은 지능형 법령 검색 AI를 통한 데이터 수집과, 안전보건공단 스마트 검색을 통한 현장 접근성 강화의 두 축으로 설계했습니다.",
    applicationVisual: {
      cards: [
        {
          title: "지능형 법령 검색 AI · 데이터 수집",
          description:
            "지능형 법령 검색 AI 기술을 활용해 소방·안전 관련 법령·고시를 자동으로 수집·갱신하고, 개정 흐름에 맞춰 데이터를 일원화합니다.",
        },
        {
          title: "안전보건공단 스마트 검색 · 현장 접근",
          description:
            "안전보건공단 스마트 검색으로 유사 단어까지 탐색할 수 있어, 법률 용어에 익숙하지 않은 현장 담당자도 필요한 근거를 빠르게 찾고 바로 적용할 수 있습니다.",
        },
      ],
    },
    resultBefore: "수동으로 법령을 찾고 적용 여부를 판단하는 데 시간 소요",
    resultAfter:
      "최신 법령을 빠르게 검색·확인하고 현장 적용까지 이어지는 흐름을 단축",
    media: {
      impact: "/images/금비/신동욱/사례.png",
    },
  },
  {
    slug: "sinwoo-pdf-excel-auto-save",
    company: "sinwoo",
    title: "PDF 엑셀 자동 저장",
    summary:
      "파일 업로드부터 AI 자동 분석, 엑셀 자동 다운로드를 자동화했습니다.",
    tags: ["PDF 자동 추출", "AI 분석", "엑셀 자동 저장"],
    owner: "김진태",
    problem:
      "매월 수십 장의 PDF를 엑셀에 직접 입력하는 반복 작업을 하고 있었습니다. 입력 실수와 단순 반복에 많은 시간을 할애하고 있었습니다.",
    asIsToBeSteps: {
      listStyle: "bullet",
      asIs: [
        "PDF에서 키워드 확인 및 엑셀에 직접 입력",
        "PDF에서 필요 이미지 확인 및 엑셀에 저장",
      ],
      toBe: [
        "PDF 데이터를 AI가 분석해서 추출",
        "EXCEL에 AI가 양식에 맞게 자동 저장",
        "완성된 파일 즉시 다운로드",
      ],
    },
    timeSavingsVisual: {
      headline: "97% 시간 절감",
      monthlyBeforeValue: "8시간",
      monthlyAfterValue: "15분",
      annualSummary:
        "기존 8시간에서 15분으로 단축되어 약 97%의 시간 절감 효과가 있었습니다.",
    },
    application:
      "업로드된 PDF에서 AI가 키워드·이미지·표를 분석·추출하고, 지정 양식의 엑셀에 자동 반영한 뒤 완성 파일을 바로 다운로드할 수 있게 구성했습니다.",
    resultBefore:
      "PDF를 열어 키워드·이미지를 확인하며 엑셀에 수동 입력하는 방식이 반복되었습니다.",
    resultAfter:
      "AI 추출·엑셀 자동 저장·즉시 다운로드로 입력 오류와 반복 노동이 크게 줄었습니다.",
    media: {
      resultImage: "/images/신우/김진태2.png",
      resultImageCaption: "자동화 결과",
    },
  },
  {
    slug: "sinwoo-smart-month-end-automation",
    company: "sinwoo",
    title: "스마트 월마감 자동화 시스템",
    summary:
      "ERP 자동화부터 아웃룩 발송까지 자동화했습니다.",
    tags: ["ERP 데이터", "지능형 가공", "아웃룩 발송"],
    owner: "이영롱",
    problem:
      "매월 ERP 데이터를 다운로드하고 수동 엑셀 정리로 인해 심각한 시간 낭비와 휴먼 에러 리스크가 있습니다.",
    asIsToBeSteps: {
      listStyle: "bullet",
      asIs: [
        "매월 ERP 데이터 다운로드",
        "수동 엑셀 입력 및 정리",
        "개별 메일 발송",
      ],
      toBe: [
        "ERP 데이터 자동 추출",
        "맞춤 양식 생성 및 업체별 분할 자동화",
        "담당자에게 메일 자동 발송",
      ],
    },
    timeSavingsVisual: {
      headline: "95% 시간 절감",
      monthlyBeforeValue: "4시간",
      monthlyAfterValue: "1시간",
      annualSummary:
        "월 4시간이 1시간으로 줄었으며, 시간 절감 95%와 오류율 0%를 달성했습니다.",
    },
    application:
      "ERP 데이터를 자동 추출하고, 맞춤 양식 생성·업체별 분할까지 자동화한 뒤, 담당자에게 아웃룩으로 메일이 자동 발송되도록 연결했습니다.",
    applicationVisual: {
      cards: [
        {
          title: "ERP 데이터 추출",
          description:
            "월마감에 필요한 항목을 ERP에서 자동으로 수집해 일관된 형식으로 적재합니다.",
        },
        {
          title: "지능형 가공",
          description:
            "맞춤 양식 생성과 업체별 분할을 자동화해 수동 엑셀 정리와 입력 오류를 줄입니다.",
        },
        {
          title: "아웃룩 자동 발송",
          description:
            "가공 결과를 메일 본문·첨부에 반영해 담당자에게 정해진 시점에 일괄 발송합니다.",
        },
      ],
    },
    resultBefore:
      "ERP 다운로드·엑셀 수동 정리·개별 메일 발송이 매월 반복되며 시간과 오류 리스크가 컸습니다.",
    resultAfter:
      "자동 추출·맞춤 양식·분할·메일 발송으로 월 소요 시간이 크게 줄고 오류율 0%를 유지했습니다.",
    media: {
      resultImage: "/images/신우/이영롱.png",
      resultImageCaption: "자동화 결과",
    },
  },
  {
    slug: "sinwoo-ai-patent-list",
    company: "sinwoo",
    title: "AI를 활용한 특허 리스트 정리",
    summary:
      "특허관련문서(PDF)를 특허리스트에 자동 정리합니다.",
    tags: ["PDF 추출", "업무 자동화", "속도 향상"],
    owner: "김주호",
    problem:
      "특허 관련 PDF를 개별로 열어 항목을 확인·옮기는 수작업이 반복되며, 정리에 시간이 들고 누락·오류 위험이 있었습니다.",
    application:
      "AI가 특허 관련 PDF에서 필요한 정보를 식별·추출하고, 지정된 특허 리스트 양식에 자동으로 정리·반영되도록 구축했습니다.",
    applicationVisual: {
      cards: [
        {
          title: "데이터 자동 추출",
          description:
            "PDF에서 출원·등록 정보 등 필요 항목을 AI로 읽어 일관된 형태로 추출합니다.",
        },
        {
          title: "업무 자동화",
          description:
            "추출 결과를 특허 리스트 형식에 맞게 정리·입력하는 과정을 자동화합니다.",
        },
        {
          title: "속도 향상",
          description:
            "수작업 대비 처리 시간을 줄이고, 동일한 규칙으로 반복 갱신이 가능합니다.",
        },
      ],
    },
    resultBefore:
      "PDF를 수동으로 확인하며 리스트에 옮기는 방식이 반복되었습니다.",
    resultAfter:
      "PDF에서 리스트까지 자동 정리되어 정리 속도와 데이터 일관성이 개선되었습니다.",
  },
  {
    slug: "samhwa-sop-weekly-automation",
    company: "samhwa",
    title: "S&OP 주간회의자료 자동화 구축",
    summary:
      "데이터 분석부터 담당자에게 메일 발송까지 자동화 했습니다.",
    tags: ["ERP데이터로드", "PPT자동 작성", "메일 자동 발송"],
    owner: "최준영",
    problem:
      "S&OP 주간 회의 자료를 매주 ERP·엑셀·수작업 PPT로 준비하느라 분석·정리·배포에 많은 시간이 들고, 버전 불일치가 발생하기 쉬웠습니다.",
    application:
      "ERP 데이터를 정해진 주기로 적재·집계하고, 템플릿 기반으로 주간 회의용 PPT를 자동 생성한 뒤, 지정 담당자에게 메일로 일괄 발송되도록 연결했습니다.",
    resultBefore: "주간 자료 준비·메일 발송까지 수작업 중심, 소요 시간·누락 리스크 존재",
    resultAfter:
      "데이터 로드부터 PPT·메일까지 일련의 흐름이 자동화되어 반복 업무 감소 및 배포 일관성 확보",
    media: {
      workflowAsIs: "/images/삼화왕관/최준영/asis.png",
      workflowToBe: "/images/삼화왕관/최준영/tobe.png",
      implementation: "/images/삼화왕관/최준영/구현.png",
      automationDemo: "/images/삼화왕관/최준영/사례.png",
    },
  },
  {
    slug: "samhwa-excel-vba-process-report",
    company: "samhwa",
    title: "엑셀 VBA를 통한 공정이상 보고서 취합",
    summary:
      "필요한 정보들 리스트를 매크로 버튼으로 자동 취합하기",
    tags: ["엑셀 취합", "매크로 활용", "자동 업데이트"],
    owner: "문명욱",
    problem:
      "제품 생산 중 품질 문제가 발생하면 공정요원이 확인 후 공정이상보고서를 작성해서 합격 통보를 진행하는데 해당 내용을 일일이 취합해서 리스트에 복사 붙여넣기를 하는 번거로움이 있습니다.",
    asIsToBeSteps: {
      asIs: [
        "공정이상 보고서 다운로드",
        "내용 확인",
        "수기로 직접 기록",
      ],
      toBe: [
        "공정이상 보고서 다운로드",
        "내용 확인",
        "매크로 버튼 클릭으로 자동 업데이트",
      ],
    },
    application:
      "엑셀 VBA 매크로 버튼으로 정해진 정보 항목을 한 번에 끌어와 리스트를 자동 취합하고, 갱신 시에도 동일한 흐름으로 반영되도록 구성했습니다.",
    resultBefore:
      "보고 내용을 수동으로 취합·복사·붙여넣기하며 정리에 시간이 소요되었습니다.",
    resultAfter:
      "매월 약 2.6시간을 절감하였으며, 연간 약 19.2시간에 해당하는 업무 시간을 확보했습니다.",
    media: {
      resultImage: "/images/삼화왕관/문명욱/결과.png",
    },
  },
  {
    slug: "samhwa-inventory-rpa-reconciliation",
    company: "samhwa",
    title: "월 재고마감 자동대조 및 이상감지 RPA 구현",
    summary: "ERP조회와 EMI 데이터 대조를 자동화 했습니다.",
    tags: ["데이터 신뢰성", "이상재고 감지", "52.8시간 감소"],
    owner: "박성철",
    problem:
      "ERP 조회 결과와 EMI 데이터를 품목별로 수작업 대조하는 과정에서 시간이 많이 소요되고 입력 오류가 발생하는 비효율적인 상황입니다.",
    asIsToBeSteps: {
      listStyle: "bullet",
      asIs: [
        "수동 품번 입력 및 대조",
        "로딩 시간(1분) 동안 PC 앞 대기",
        "수기 계산 및 데이터 수집",
      ],
      toBe: [
        "파이썬 스크립트 기반 100% 무인 수행",
        "로딩 중 타 업무 병렬 수행 가능",
        "작업 종료 즉시 결과 메일 자동 발송",
      ],
    },
    timeSavingsVisual: {
      monthlyBeforeValue: "4.5시간",
      monthlyAfterValue: "6분",
      annualSummary:
        "월간 수행 시간이 4.5시간에서 6분으로 줄어들어, 연간 52.8시간을 절감했습니다.",
    },
    application:
      "파이썬 스크립트로 ERP 조회와 EMI 데이터를 품목별로 자동 대조하고, 이상 재고를 규칙 기반으로 감지합니다. 처리 중에는 다른 업무를 병행할 수 있으며, 완료 시 결과가 메일로 자동 발송되도록 구성했습니다.",
    resultBefore:
      "월간 대조에 수 시간이 소요되고, 수동 입력으로 오류·누락 위험이 있었습니다.",
    resultAfter:
      "무인 자동 대조·이상 감지·메일 통보로 데이터 신뢰성과 마감 효율이 개선되었습니다.",
    media: {
      resultImage: "/images/삼화왕관/image.png",
      resultImageCaption: "자동화 결과",
    },
  },
  {
    slug: "samhwa-mes-db-email-automation",
    company: "samhwa",
    title: "MES DB 가공 및 이메일 전송 자동화",
    summary:
      "수작업 기반의 5단계 데이터 처리 과정을 3단계 완전 자동화 파이프라인으로 변환했습니다.",
    tags: ["SQL", "데이터처리 자동화", "메일 자동 전송"],
    owner: "서영락",
    problem:
      "매번 데이터 처리를 5단계를 수동으로 하고 있어서 SQL 처리부터 EXCEL 저장, 메일 발송 등에 시간을 많이 사용하고 있습니다.",
    asIsToBeSteps: {
      listStyle: "bullet",
      asIs: [
        "Toad for Oracle 실행",
        "필요 SQL 쿼리 실행",
        "Export 기능을 활용한 EXCEL 저장",
        "EXCEL 파일 2차 가공",
        "메일 전송",
      ],
      toBe: [
        "지정된 시간에 자동 데이터 추출",
        "자동 엑셀 가공",
        "자동 메일 전송",
      ],
    },
    timeSavingsVisual: {
      headline: "약 90% 시간 절감",
      monthlyBeforeValue: "1.6시간",
      monthlyAfterValue: "0.16시간",
      annualBeforeValue: "19.2시간",
      annualAfterValue: "1.9시간",
      annualSummary:
        "월 1.6시간에서 0.16시간으로, 연간 19.2시간에서 1.9시간으로 단축되었습니다.",
    },
    application:
      "지정 시각에 MES DB에서 데이터를 자동 추출하고, 엑셀 가공·정리까지 파이프라인으로 수행한 뒤 결과를 메일로 자동 발송하도록 구축했습니다.",
    resultBefore:
      "Toad·수동 SQL·엑셀 Export·2차 가공·메일까지 5단계를 매회 수행해야 했습니다.",
    resultAfter:
      "추출·가공·메일까지 3단계 자동화로 재현성과 전달 속도가 개선되었습니다.",
    media: {
      resultImage: "/images/삼화왕관/최준영/image.png",
      resultImageCaption: "자동화 결과",
    },
  },
];

export function getUseCaseBySlug(slug: string): UseCase | undefined {
  return USE_CASES.find((u) => u.slug === slug);
}

export function getUseCasesByCompany(company: CompanyId): UseCase[] {
  return USE_CASES.filter((u) => u.company === company);
}

export function getAllSlugs(): string[] {
  return USE_CASES.map((u) => u.slug);
}
