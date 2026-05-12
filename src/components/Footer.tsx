import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {siteConfig.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {siteConfig.tagline}. 경제·금융·보험·재테크·N잡·취업 정보를 한곳에서
              정리해 독자의 의사결정을 돕는 것을 목표로 합니다.
            </p>
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">안내</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-sky-800 underline-offset-2 hover:underline"
                >
                  사이트 소개
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sky-800 underline-offset-2 hover:underline"
                >
                  개인정보처리방침
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-sky-800 underline-offset-2 hover:underline"
                >
                  면책 고지
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sky-800 underline-offset-2 hover:underline"
                >
                  문의
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">연락처</h2>
            <p className="mt-3 text-sm text-slate-600">
              문의 이메일:{" "}
              <a
                className="font-medium text-sky-800 underline-offset-2 hover:underline"
                href={`mailto:${siteConfig.email}`}
              >
                {siteConfig.email}
              </a>
            </p>
            <p className="mt-2 text-xs text-slate-500">
              본 사이트는 정보 제공 목적입니다. 중요한 금융·보험·투자 결정은
              반드시 전문가 상담과 본인 확인을 병행하시기 바랍니다.
            </p>
          </div>
        </div>
        <p className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-slate-500">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
