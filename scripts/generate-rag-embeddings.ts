/**
 * RAG Step 2: Pre-compute embeddings for the document store
 *
 * Run once (or when you change movie-synopses.ts) to generate movie-embeddings.json.
 * This avoids calling the embedding API on every user request.
 *
 * Usage: npx tsx scripts/generate-rag-embeddings.ts
 * Requires: Ollama running with nomic-embed-text (ollama pull nomic-embed-text). No API key needed.
 */

import * as path from "path";
import { embedMany } from "ai";
import { ollama } from "ollama-ai-provider";
import * as fs from "fs";
import { MOVIE_SYNOPSES } from "../src/lib/rag/data/movie-synopses";

// Must match AI_CONFIG.embeddingModel in src/lib/ai/config.ts (used by retrieve.ts)
const EMBEDDING_MODEL = ollama.embedding("nomic-embed-text");

const OUTPUT_PATH = path.join(
  __dirname,
  "../src/lib/rag/data/movie-embeddings.json"
);

async function main() {
  console.log("Embedding", MOVIE_SYNOPSES.length, "movie synopses (Ollama nomic-embed-text)...");

  const { embeddings } = await embedMany({
    model: EMBEDDING_MODEL,
    values: MOVIE_SYNOPSES.map((doc) => doc.text),
  });

  const records = MOVIE_SYNOPSES.map((doc, i) => ({
    id: doc.id,
    title: doc.title,
    text: doc.text,
    embedding: embeddings[i],
  }));

  const dir = path.dirname(OUTPUT_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(records, null, 0), "utf-8");

  console.log("Wrote", OUTPUT_PATH);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
