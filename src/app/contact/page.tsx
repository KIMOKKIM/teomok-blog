import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "문의",
  description: `${siteConfig.name}에 대한 문의 안내 및 연락 방법입니다.`,
  openGraph: {
    title: `문의 | ${siteConfig.name}`,
    description: `이메일을 통한 문의 안내입니다.`,
    url: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">문의</h1>
      <p className="mt-6 text-lg leading-relaxed text-slate-700">
        본 페이지는 {siteConfig.name}에 대한 일반 문의, 제휴·콘텐츠 관련 연락
        안내를 제공합니다. 법률·세무·금융상품 판매 등 전문 자문은 범위에 포함되지
        않습니다.
      </p>
      <h2 className="mt-12 text-2xl font-bold text-slate-900">이메일</h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        아래 메일로 연락 주시면 확인 후 답변 드리겠습니다. 스팸 방지를 위해
        자동 수집 방지 문구를 제목에 포함해 주시면 처리에 도움이 됩니다.
      </p>
      <p className="mt-4 text-xl font-semibold text-slate-900">
        <a
          className="text-sky-900 underline underline-offset-2"
          href={`mailto:${siteConfig.email}?subject=[티먹]%20문의`}
        >
          {siteConfig.email}
        </a>
      </p>
      <h2 className="mt-12 text-2xl font-bold text-slate-900">안내</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed text-slate-800">
        <li>개인 계좌·주민번호 등 민감 정보는 메일 본문에 남기지 마세요.</li>
        <li>
          상담성 질문이라도 공개된 일반 정보 범위에서 답변 가능한 경우에 한해
          회신합니다.
        </li>
        <li>영업일 기준으로 순차적으로 확인합니다.</li>
      </ul>
    </div>
  );
}
