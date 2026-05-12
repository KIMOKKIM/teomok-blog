export function AdPlaceholder({ label = "광고 영역" }: { label?: string }) {
  return (
    <aside
      className="my-10 flex min-h-[120px] items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center"
      aria-label="광고 placeholder"
    >
      <div>
        <p className="text-sm font-medium text-slate-600">{label}</p>
        <p className="mt-1 text-xs text-slate-500">
          애드센스 승인 후 실제 광고 코드를 이 위치에 삽입할 수 있습니다.
        </p>
      </div>
    </aside>
  );
}
