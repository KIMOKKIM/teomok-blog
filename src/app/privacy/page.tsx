import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: `${siteConfig.name}의 개인정보 수집·이용, 쿠키·광고, 정보주체 권리에 관한 안내입니다.`,
  openGraph: {
    title: `개인정보처리방침 | ${siteConfig.name}`,
    description: `${siteConfig.name}의 개인정보 처리 목적, 보관, 쿠키·제3자 서비스(예정) 안내입니다.`,
    url: `${siteConfig.url}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">{siteConfig.name} 개인정보처리방침</h1>
      <p className="mt-6 text-sm text-slate-500">시행일: 2026년 5월 12일</p>
      <p className="mt-6 text-lg leading-relaxed text-slate-800">
        {siteConfig.name} 운영자(이하 “운영자”)는 이용자의 개인정보를 중요하게
        생각하며, 관련 법령을 준수하기 위해 노력합니다. 본 방침은 블로그
        웹사이트에서 적용되며, 서비스 변경에 따라 업데이트될 수 있습니다.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        1. 처리하는 개인정보 항목
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        현재 단계의 사이트는 회원 가입 기능을 두지 않습니다. 이용자가 문의 메일을
        보내는 경우, 발신자가 메일에 기재한 정보(이메일 주소, 이름 등)가 운영자에게
        전달될 수 있습니다.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        2. 개인정보의 처리 목적
      </h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed text-slate-800">
        <li>문의·제휴 요청에 대한 회신</li>
        <li>서비스 운영·품질 개선을 위한 최소한의 기록</li>
        <li>스팸·악성 문의 방지를 위한 제한적 로그 확인(해당 시)</li>
      </ul>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        3. 개인정보의 제3자 제공 및 국외 이전
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        운영자는 원칙적으로 이용자의 개인정보를 외부에 판매하거나 임의로 제공하지
        않습니다. 다만 법령에 근거한 요청이 있는 경우에는 관련 규정에 따라
        제공될 수 있습니다. 현재 별도의 국외 이전 절차는 두지 않으며, 향후
        호스팅·분석 도구 도입 시 이 절을 구체화하겠습니다.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        4. 보유 및 이용 기간
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        문의 처리 완료 후, 관련 법령에 따른 보관 의무가 없는 한 지체 없이
        파기합니다. 내부 방침에 따라 일정 기간 보관이 필요한 경우 해당 기간
        동안만 보관합니다.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        5. 쿠키·로그 및 맞춤 광고 관련 안내
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        사이트는 정상적인 서비스 제공과 보안을 위해 브라우저 쿠키 및 서버 로그(접속
        시간, IP 등)가 생성될 수 있습니다. 이용자는 브라우저 설정을 통해 쿠키
        저장을 거부하거나 삭제할 수 있으나, 일부 기능이 제한될 수 있습니다.
      </p>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        향후 구글 애드센스 등 개인 맞춤형 광고를 도입하는 경우, 광고 사업자의 쿠키
        정책과 맞춤 광고 설정(예: Google 광고 설정) 안내를 본 방침에 반영하고,
        필요 시 별도 배너 또는 고지문을 통해 동의·안내 절차를 마련하겠습니다.
        (도입 전까지는 맞춤 광고용 제3자 쿠키를 의도적으로 사용하지 않습니다.)
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        6. 정보주체의 권리
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        이용자는 언제든지 문의를 통해 개인정보 열람·정정·삭제·처리 정지를 요청할
        수 있으며, 운영자는 관련 법령에 따라 조치합니다.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        7. 문의처 및 처리 부서
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-800">
        개인정보 보호 관련 문의:{" "}
        <a
          className="font-semibold text-sky-900 underline underline-offset-2"
          href={`mailto:${siteConfig.email}`}
        >
          {siteConfig.email}
        </a>
      </p>
    </div>
  );
}
