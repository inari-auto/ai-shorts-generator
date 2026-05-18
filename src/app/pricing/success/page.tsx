import Link from "next/link";

export default function PricingSuccessPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-20 text-center">
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-8 py-10">
        <h1 className="text-2xl font-semibold text-white">ありがとうございます</h1>
        <p className="mt-3 text-sm text-emerald-100/90">
          お支払いが完了すると、数分以内に Pro が有効になります（Webhook
          反映後）。すぐに試す場合はダッシュボードへ。
        </p>
        <Link
          href="/dashboard"
          className="mt-8 inline-flex rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-zinc-200"
        >
          ダッシュボードへ
        </Link>
        <p className="mt-6 text-xs text-emerald-200/70">
          Webhook 未設定の場合、契約状態は更新されません。ローカルは{" "}
          <code className="rounded bg-black/30 px-1">stripe listen</code>{" "}
          を利用してください。
        </p>
      </div>
    </div>
  );
}
