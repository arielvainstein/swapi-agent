# RAG (Retrieval-Augmented Generation) – Step-by-Step

This folder implements RAG so the AI agent can answer questions about **Star Wars movie plots** using retrieved synopses instead of only its training data or SWAPI.

## What is RAG?

1. **Store** documents (here: movie synopses) as text.
2. **Embed** them into vectors with an embedding model and save the vectors.
3. **At query time**: embed the user’s question, find the most similar document vectors (e.g. cosine similarity), and return those chunks.
4. **Inject** those chunks into the LLM’s system prompt so the answer is grounded in your documents.

Result: the model uses your content (movie summaries) to answer, which reduces hallucination and keeps answers aligned with your data.

## Steps in This Repo

| Step | Where | What |
|------|--------|------|
| **1. Document store** | `data/movie-synopses.ts` | Raw text: one “chunk” per film (id, title, text). |
| **2. Pre-compute embeddings** | `scripts/generate-rag-embeddings.ts` | Run once: call `embedMany()` on all synopses, write `data/movie-embeddings.json`. |
| **3. Retrieval** | `retrieve.ts` | Load embeddings, embed the user query, rank by cosine similarity, return top-k chunks. |
| **4. Inject into prompt** | `config.ts` + `chat-actions.ts` | Build system prompt with a “Retrieved context” section; pass it into `streamText()`. |

## Commands

```bash
# Generate embeddings (requires Node 18+ and Ollama with nomic-embed-text)
ollama pull nomic-embed-text   # one-time
npm run rag:embed
```

- **Node 18+** is required for the script (it uses the global `fetch` API).
- **Ollama** must be running with the `nomic-embed-text` model (no API key needed).
- If `movie-embeddings.json` is missing, retrieval returns no chunks and the app still runs; RAG is just skipped.

## Flow (per user message)

1. User sends a message (e.g. “What happens in The Empire Strikes Back?”).
2. `askAgent` calls `retrieve(lastUserContent, 3)`.
3. `retrieve()` embeds the query, compares to all movie embeddings, returns the 3 best synopses.
4. `getSystemPromptWithRag(basePrompt, ragChunks)` appends those synopses to the system prompt.
5. The LLM sees the synopses and can answer from them (and still use SWAPI tools for characters, planets, etc.).

## Extending

- **More documents**: Add entries to `movie-synopses.ts`, run `npm run rag:embed` again.
- **Chunking**: For long docs, split each into paragraphs or fixed-size chunks, embed each chunk, and store one row per chunk in the embeddings file.
- **Vector DB**: For large corpora, use a vector store (e.g. Pinecone, Supabase pgvector) instead of a JSON file; the “embed query → search → return top-k” idea stays the same.
