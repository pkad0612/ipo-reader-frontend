"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { summarizeDoc, askDoc, extractMetrics } from "@/lib/api";

export default function DashboardPage() {
  const params = useSearchParams();
  const docId = params.get("docId");

  const [summary, setSummary] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [metrics, setMetrics] = useState<Record<string, string> | null>(null);

  const [loadingSum, setLoadingSum] = useState(false);
  const [loadingAsk, setLoadingAsk] = useState(false);
  const [loadingMetrics, setLoadingMetrics] = useState(false);

  if (!docId) return <main className="p-8">❌ No document selected</main>;

  const handleSummarize = async () => {
    setLoadingSum(true);
    try {
      const res = await summarizeDoc(docId);
      setSummary(res.summary);
    } finally {
      setLoadingSum(false);
    }
  };

  const handleAsk = async () => {
    if (!question) return;
    setLoadingAsk(true);
    try {
      const res = await askDoc(docId, question);
      setAnswer(res.answer);
    } finally {
      setLoadingAsk(false);
    }
  };

  const handleExtract = async () => {
    setLoadingMetrics(true);
    try {
      const res = await extractMetrics(docId);
      setMetrics(res.metrics);
    } finally {
      setLoadingMetrics(false);
    }
  };

  return (
    <main className="p-8 max-w-3xl mx-auto space-y-10">
      {/* link to compare page */}
      <a href="/compare" className="text-sm text-blue-600 underline">
        Compare IPOs
      </a>

      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Summarize */}
      <section className="space-y-3">
        <button
          onClick={handleSummarize}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {loadingSum ? "Summarizing..." : "Summarize Prospectus"}
        </button>
        {summary && <div className="p-4 bg-gray-100 rounded">{summary}</div>}
      </section>

      {/* Ask */}
      <section className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Ask a Question</label>
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g., Who are the promoters?"
            className="border rounded p-2 w-full"
          />
        </div>
        <button
          onClick={handleAsk}
          disabled={!question}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-400"
        >
          {loadingAsk ? "Getting answer..." : "Ask"}
        </button>
        {answer && <div className="p-4 bg-gray-100 rounded whitespace-pre-wrap">{answer}</div>}
      </section>

      {/* Key Metrics */}
      <section className="space-y-3">
        <button
          onClick={handleExtract}
          className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
        >
          {loadingMetrics ? "Extracting..." : "Extract Key Metrics"}
        </button>

        {metrics && (
          <div className="p-4 bg-gray-100 rounded space-y-2">
            <p><strong>Issue Size:</strong> {metrics["Issue Size"]}</p>
            <p><strong>Promoters:</strong> {metrics["Promoters"]}</p>
            <p><strong>Objects of the Issue:</strong> {metrics["Objects of the Issue"]}</p>
            <p><strong>Top Risks:</strong> {metrics["Top Risks"]}</p>
          </div>
        )}
      </section>
    </main>
  );
}
