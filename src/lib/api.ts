import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE?.replace(/\/+$/, "") || "http://127.0.0.1:8000";

export async function uploadFile(file: File) {
  const fd = new FormData();
  fd.append("file", file);
  const { data } = await axios.post(`${API_BASE}/upload`, fd, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data as { doc_id: string; pages: number; chunks: number };
}

export async function summarizeDoc(docId: string, maxWords = 300) {
  const { data } = await axios.post(`${API_BASE}/summarize`, {
    doc_id: docId,
    max_words: maxWords,
  });
  return data as { doc_id: string; summary: string };
}

export async function askDoc(docId: string, question: string, topK = 5, maxWords = 200) {
  const { data } = await axios.post(`${API_BASE}/ask`, {
    doc_id: docId,
    question,
    top_k: topK,
    max_words: maxWords,
  });
  // includes sources [{page, score, text}]
  return data as {
    doc_id: string;
    question: string;
    answer: string;
    sources: { page?: number; score: number; text: string }[];
  };
}

export async function extractMetrics(docId: string) {
  const { data } = await axios.post(`${API_BASE}/extract`, { doc_id: docId });
  return data as { doc_id: string; metrics: Record<string, string> };
}

export async function compareDocs(docIdA: string, docIdB: string) {
  const { data } = await axios.post(`${API_BASE}/compare`, {
    doc_id_a: docIdA,
    doc_id_b: docIdB,
  });
  return data as {
    doc_id_a: string;
    doc_id_b: string;
    a: Record<string, string>;
    b: Record<string, string>;
    comparison: Record<string, string>;
  };
}
