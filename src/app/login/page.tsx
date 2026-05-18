// app/page.tsx

"use client";

import { useState } from "react";

type Result = {
  hook: string;
  script: string;
  CTA: string;
};

export default function Home() {
  const [theme, setTheme] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const handleGenerate = async () => {
    if (!theme) return;

    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ theme }),
      });

      const data = await res.json();

      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,119,198,0.25),transparent_40%)]" />

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 py-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-gray-300 backdrop-blur">
            AI YouTube Shorts Generator
          </div>

          <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-6xl">
            Viral Shorts
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}
              Script AI
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            テーマを入力するだけで、
            YouTubeショート動画の台本をAIが自動生成します。
          </p>
        </div>

        {/* Card */}
        <div className="w-full max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
          {/* Input */}
          <div className="mb-4">
            <label className="mb-2 block text-sm text-gray-300">
              動画テーマ
            </label>

            <textarea
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="例: AIで副業する方法"
              className="min-h-[120px] w-full rounded-2xl border border-white/10 bg-black/40 p-4 text-white placeholder:text-gray-500 focus:border-purple-500 focus:outline-none"
            />
          </div>

          {/* Button */}
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-4 text-lg font-semibold transition hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Script"}
          </button>

          {/* Result */}
          {result && (
            <div className="mt-8 space-y-6">
              <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                <h2 className="mb-2 text-sm font-semibold text-purple-400">
                  HOOK
                </h2>
                <p className="text-gray-200">{result.hook}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                <h2 className="mb-2 text-sm font-semibold text-cyan-400">
                  SCRIPT
                </h2>
                <p className="whitespace-pre-wrap text-gray-200">
                  {result.script}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                <h2 className="mb-2 text-sm font-semibold text-pink-400">
                  CTA
                </h2>
                <p className="text-gray-200">{result.CTA}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}