"use client";

import { useState } from "react";

export function CheckoutButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function startCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/stripe/checkout", { method: "POST" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(
          typeof data.error === "string" ? data.error : "Checkout に失敗しました。",
        );
        return;
      }
      if (typeof data.url === "string") {
        window.location.href = data.url;
        return;
      }
      setError("リダイレクト URL を取得できませんでした。");
    } catch {
      setError("通信エラーが発生しました。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => void startCheckout()}
        disabled={loading}
        className="w-full rounded-xl bg-white py-3 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:opacity-50"
      >
        {loading ? "リダイレクト中…" : "Pro を始める"}
      </button>
      {error ? (
        <p className="text-center text-xs text-red-400">{error}</p>
      ) : null}
    </div>
  );
}
