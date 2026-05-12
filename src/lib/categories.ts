import type { CategoryId } from "@/types/article";

export interface CategoryInfo {
  id: CategoryId;
  slug: string;
  name: string;
  shortName: string;
  description: string;
}

export const categories: CategoryInfo[] = [
  {
    id: "economy",
    slug: "economy",
    name: "경제",
    shortName: "경제",
    description:
      "생활경제, 경기 흐름, 금리, 물가, 부동산, 산업 변화 등 일상과 연결된 경제 이야기를 다룹니다.",
  },
  {
    id: "insurance",
    slug: "insurance",
    name: "보험",
    shortName: "보험",
    description:
      "보험 리모델링, 보험설계사 직업, 보험 영업, 고객 상담 등 보험과 직업 정보를 정리합니다.",
  },
  {
    id: "finance",
    slug: "finance",
    name: "금융",
    shortName: "금융",
    description:
      "은행, 대출, 신용, 연금, 금융상품 등 개인에게 닿는 금융 기초를 알기 쉽게 설명합니다.",
  },
  {
    id: "investment",
    slug: "investment",
    name: "재테크",
    shortName: "재테크",
    description:
      "자산관리, 투자 기초, 절약, 노후 준비 등 현실적인 재무·재테크 관점을 담습니다.",
  },
  {
    id: "sidejob",
    slug: "sidejob",
    name: "N잡",
    shortName: "N잡",
    description:
      "부업, 프리랜서, AI 활용 수익화, 온라인 사업 등 추가 소득을 고민하는 분들을 위한 글입니다.",
  },
  {
    id: "recruiting",
    slug: "recruiting",
    name: "취업·리쿠르팅",
    shortName: "취업·리쿠르팅",
    description:
      "이직, 채용, 헤드헌팅, 보험설계사 리쿠르팅, 시니어 취업 등 일과 커리어 이동 정보를 다룹니다.",
  },
];

const slugSet = new Set(categories.map((c) => c.slug));

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return categories.find((c) => c.slug === slug);
}

export function isCategorySlug(slug: string): slug is CategoryId {
  return slugSet.has(slug);
}
