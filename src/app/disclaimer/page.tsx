import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "면책 고지",
  description: `${siteConfig.name}의 투자·보험·금융 정보 면책 고지입니다.`,
  openGraph: {
    title: `면책 고지 | ${siteConfig.name}`,
    url: `${siteConfig.url}/disclaimer`,
  },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">면책 고지</h1>
      <p className="mt-6 text-lg leading-relaxed text-slate-800">
        {siteConfig.name}에 게시되는 글은 일반적인 정보 제공 목적입니다. 운영자와
        필자는 글의 정확성·완전성을 보장하지 않으며, 특정 금융상품·보험·투자
        행위를 권유하지 않습니다.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        1. 정보의 한계
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        금리, 세법, 보험 약관, 상품 조건 등은 시점과 개인별 상황에 따라 달라질 수
        있습니다. 실제 가입·거래 전 반드시 해당 기관의 최신 약관과 공식 안내를
        확인해야 합니다.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        2. 손해에 대한 책임
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        본 사이트의 정보를 바탕으로 한 의사결정으로 발생한 손해에 대해 운영자는
        법령이 허용하는 범위 내에서 책임을 지지 않습니다.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        3. 외부 링크
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        사이트에 포함될 수 있는 외부 링크는 사용자의 편의를 위한 것이며, 해당
        사이트의 정책과 내용에 대해 운영자는 통제할 수 없습니다.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        4. 전문가 상담 권고
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        중요한 법률·세무·재무 결정은 해당 분야 전문가와 상담하시기 바랍니다.{" "}
        <Link
          href="/contact"
          className="font-semibold text-sky-900 underline underline-offset-2"
        >
          문의 페이지
        </Link>
        는 일반 안내 목적이며, 개별 자문을 대체하지 않습니다.
      </p>
    </div>
  );
}
