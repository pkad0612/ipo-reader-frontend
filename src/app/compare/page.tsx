"use client";

import { useState } from "react";
import { compareDocs } from "@/lib/api";

export default function ComparePage() {
  const [docIdA, setDocIdA] = useState("");
  const [docIdB, setDocIdB] = useState("");
  const [res, setRes] = useState<null | {
    a: Record<string, string>;
    b: Record<string, string>;
    comparison: Record<string, string>;
  }>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const handleCompare = async () => {
    setLoading(true);
    setErr(null);
    setRes(null);
    try {
      const data = await compareDocs(docIdA.trim(), docIdB.trim());
      if ((data as any).error) {
        setErr((data as any).error);
      } else {
        setRes({ a: data.a, b: data.b, comparison: data.comparison });
      }
    } catch (e: any) {
      setErr(e?.message || "Failed to compare");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="p-8 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Compare IPOs</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Document A ID</label>
          <input
            value={docIdA}
            onChange={(e) => setDocIdA(e.target.value)}
            placeholder="Paste docId for IPO A"
            className="border rounded p-2 w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Document B ID</label>
          <input
            value={docIdB}
            onChange={(e) => setDocIdB(e.target.value)}
            placeholder="Paste docId for IPO B"
            className="border rounded p-2 w-full"
          />
        </div>
      </div>

      <button
        onClick={handleCompare}
        disabled={!docIdA || !docIdB || loading}
        className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:bg-gray-400"
      >
        {loading ? "Comparing..." : "Compare"}
      </button>

      {err && <div className="p-3 bg-red-100 text-red-700 rounded">{err}</div>}

      {res && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Column A */}
          <div className="p-4 bg-gray-50 rounded border">
            <h2 className="font-semibold mb-2">IPO A</h2>
            <p><strong>Issue Size:</strong> {res.a["Issue Size"]}</p>
            <p><strong>Promoters:</strong> {res.a["Promoters"]}</p>
            <p><strong>Objects of the Issue:</strong> {res.a["Objects of the Issue"]}</p>
            <p><strong>Top Risks:</strong> {res.a["Top Risks"]}</p>
          </div>

          {/* Diff */}
          <div className="p-4 bg-white rounded border">
            <h2 className="font-semibold mb-2">Comparison</h2>
            <p><strong>Issue Size:</strong> {res.comparison["Issue Size"]}</p>
            <p><strong>Promoters:</strong> {res.comparison["Promoters"]}</p>
            <p><strong>Objects of the Issue:</strong> {res.comparison["Objects of the Issue"]}</p>
            <p><strong>Top Risks:</strong> {res.comparison["Top Risks"]}</p>
          </div>

          {/* Column B */}
          <div className="p-4 bg-gray-50 rounded border">
            <h2 className="font-semibold mb-2">IPO B</h2>
            <p><strong>Issue Size:</strong> {res.b["Issue Size"]}</p>
            <p><strong>Promoters:</strong> {res.b["Promoters"]}</p>
            <p><strong>Objects of the Issue:</strong> {res.b["Objects of the Issue"]}</p>
            <p><strong>Top Risks:</strong> {res.b["Top Risks"]}</p>
          </div>
        </div>
      )}
    </main>
  );
}
