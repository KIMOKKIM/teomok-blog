import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "사이트 소개",
  description: `${siteConfig.name}의 운영 목적과 콘텐츠 방향을 소개합니다.`,
  openGraph: {
    title: `사이트 소개 | ${siteConfig.name}`,
    description: `${siteConfig.name}는 경제·금융·보험·재테크·N잡·취업 정보를 현실적으로 정리하는 블로그입니다.`,
    url: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
        사이트 소개
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-slate-700">
        <strong>{siteConfig.name}</strong>는 “{siteConfig.tagline}”을 표방하며,
        일상의 경제·금융·보험·일과 관련된 주제를 독자가 바로 활용할 수 있는
        형태로 정리하는 것을 목표로 합니다.
      </p>
      <h2 className="mt-12 text-2xl font-bold text-slate-900">운영 방향</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed text-slate-800">
        <li>
          특정 상품이나 서비스 가입을 유도하는 내용보다는, 판단에 필요한 기본
          틀과 체크리스트를 우선합니다.
        </li>
        <li>
          출처가 명확한 공개 정보와 일반론을 중심으로 하며, 개인의 조건에 따라
          달라질 수 있음을 명시합니다.
        </li>
        <li>
          향후 수익형 블로그, 제휴, 리쿠르팅 상담 등으로 확장할 수 있도록
          브랜드와 주제 영역을 일관되게 유지합니다.
        </li>
      </ul>
      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        콘텐츠 관리 방식
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        글은 <code className="rounded bg-slate-100 px-1.5 py-0.5 text-base">content/articles</code> 폴더의
        마크다운 파일로 관리합니다. 별도 관리자 화면 없이도 텍스트 편집기로
        추가·수정이 가능하며, 이후 필요 시 데이터베이스나 CMS를 연결할 수 있는
        구조로 설계했습니다.
      </p>
      <h2 className="mt-12 text-2xl font-bold text-slate-900">문의</h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        제휴·오탈자·콘텐츠 관련 문의는{" "}
        <Link
          href="/contact"
          className="font-semibold text-sky-900 underline underline-offset-2"
        >
          문의 페이지
        </Link>
        안내를 참고해 주세요.
      </p>
    </div>
  );
}
