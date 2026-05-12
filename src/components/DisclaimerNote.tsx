import Link from "next/link";

export function DisclaimerNote() {
  return (
    <section
      className="mt-12 rounded-lg border border-amber-200 bg-amber-50/80 p-5 text-slate-800"
      aria-label="면책 안내"
    >
      <h2 className="text-lg font-semibold text-slate-900">안내 및 면책</h2>
      <p className="mt-3 text-base leading-relaxed">
        본 글은 일반적인 정보 제공을 목적으로 작성되었으며, 특정 금융상품·보험·투자
        가입이나 매매를 권유하지 않습니다. 금리, 세법, 상품 조건은 시점에 따라 달라질
        수 있으므로 최신 정보는 해당 기관의 공식 안내를 확인하시기 바랍니다.
      </p>
      <p className="mt-3 text-base leading-relaxed">
        금융·보험·투자에 관한 최종 판단과 책임은 독자 본인에게 있습니다. 필요 시
        자격을 갖춘 전문가와 상담하시기 바랍니다. 자세한 법적 고지는{" "}
        <Link
          href="/disclaimer"
          className="font-medium text-sky-900 underline underline-offset-2"
        >
          면책 고지
        </Link>
        페이지를 참고해 주세요.
      </p>
    </section>
  );
}
