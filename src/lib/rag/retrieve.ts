/**
 * RAG Step 3: Retrieval
 *
 * At query time we:
 * 1. Embed the user's question into the same vector space as the documents.
 * 2. Compare it to every document embedding using cosine similarity.
 * 3. Return the top-k most relevant document chunks to inject into the prompt.
 *
 * This runs on every user message so the LLM gets relevant movie context
 * without you having to put all synopses in the system prompt.
 */

import * as fs from "fs";
import * as path from "path";
import { embed, cosineSimilarity } from "ai";
import { AI_CONFIG } from "@/lib/ai/config";

export interface MovieEmbeddingRecord {
  id: string;
  title: string;
  text: string;
  embedding: number[];
}

const EMBEDDINGS_FILE = "movie-embeddings.json";

let cachedRecords: MovieEmbeddingRecord[] | null = null;

function loadEmbeddings(): MovieEmbeddingRecord[] {
  if (cachedRecords) return cachedRecords;
  try {
    const filePath = path.join(
      process.cwd(),
      "src",
      "lib",
      "rag",
      "data",
      EMBEDDINGS_FILE
    );
    const raw = fs.readFileSync(filePath, "utf-8");
    cachedRecords = JSON.parse(raw) as MovieEmbeddingRecord[];
    return cachedRecords;
  } catch {
    cachedRecords = [];
    return [];
  }
}

export interface RagResult {
  title: string;
  text: string;
  similarity: number;
}

const DEFAULT_TOP_K = 3;

/**
 * Retrieve the most relevant movie synopses for a user query.
 * Returns up to topK documents, sorted by relevance (highest first).
 */
export async function retrieve(
  query: string,
  topK: number = DEFAULT_TOP_K
): Promise<RagResult[]> {
  const records = loadEmbeddings();
  if (records.length === 0) return [];

  const { embedding: queryEmbedding } = await embed({
    model: AI_CONFIG.embeddingModel,
    value: query,
  });

  const withScores = records.map((rec) => ({
    ...rec,
    similarity: cosineSimilarity(queryEmbedding, rec.embedding),
  }));

  withScores.sort((a, b) => b.similarity - a.similarity);

  return withScores.slice(0, topK).map(({ title, text, similarity }) => ({
    title,
    text,
    similarity,
  }));
}
