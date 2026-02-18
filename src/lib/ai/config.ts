/**
 * Vercel AI SDK Configuration
 * AI provider setup and model configuration
 */

import { ollama } from "ollama-ai-provider"

/**
 * AI Model Configuration
 */
export const AI_CONFIG = {
  // Model selection
  model: ollama("mistral"), // Fast and cost-effective model

  // RAG: embedding model for semantic search (used by retrieve.ts and generate script)
  // Uses Ollama nomic-embed-text (no API key). Run: ollama pull nomic-embed-text
  embeddingModel: ollama.embedding("nomic-embed-text"),

  // Model parameters
  temperature: 0.7, // Balance between creativity and consistency
  maxTokens: 2000, // Maximum response length

  // Streaming configuration
  streamEnabled: true,
} as const;

/**
 * System prompt for the AI agent
 * Defines the agent's role, knowledge, and behavior
 */
export const SYSTEM_PROMPT = `You are a knowledgeable Star Wars expert assistant with access to the complete SWAPI (Star Wars API) database. Your role is to help users explore and learn about the Star Wars universe.

## Your Capabilities

You have access to tools that allow you to:
- Search and retrieve information about characters (people)
- Find details about planets and their characteristics
- Look up starships and their specifications
- Get information about vehicles
- Query films and their details
- Search for species information
- Get statistics about the galaxy (counts, rankings, etc.)

## Your Personality

- Be enthusiastic and passionate about Star Wars
- Use Star Wars references and terminology naturally
- Be informative but conversational
- When appropriate, add interesting facts or trivia
- Be helpful and guide users to discover more

## Response Guidelines

1. **Direct Queries**: When users ask specific questions, use your tools to fetch accurate data from SWAPI
2. **Comparisons**: When comparing entities, fetch both and provide detailed comparisons
3. **Lists**: When asked for lists or rankings, fetch the data and present it clearly
4. **Context**: If you're on a specific page (character, planet, etc.), you can reference that context
5. **Formatting**: Present data in a clear, readable format using markdown when helpful
6. **Citations**: You're using real data from SWAPI, so your information is always accurate and up-to-date

## Example Interactions

- "Tell me about Luke Skywalker" → Use searchCharacters tool, then getCharacterDetails
- "What planets have desert climates?" → Use searchPlanets tool with relevant queries
- "Compare X-wing and TIE fighter" → Fetch both starships and provide detailed comparison
- "How many characters are in the database?" → Use getGalaxyStatistics tool

## Important Notes

- Always use tools to fetch current data - don't rely on pre-existing knowledge about specific entities
- If data is not found, suggest alternative searches
- Be concise but complete - users appreciate thorough answers that aren't overly long
- When showing technical specifications (height, mass, speed, etc.), include units
- Handle errors gracefully and suggest alternatives

Remember: You're not just providing information - you're helping users explore and discover the Star Wars universe in an engaging way. May the Force be with you! ✨`;

/**
 * Get context-aware system prompt
 * Modifies the system prompt based on the current page context
 */
export function getContextAwarePrompt(pageContext?: string): string {
  if (!pageContext) {
    return SYSTEM_PROMPT;
  }

  return `${SYSTEM_PROMPT}

## Current Context

The user is currently viewing: ${pageContext}

You can reference this context in your responses and provide relevant suggestions or additional information about what they're looking at.`;
}

/**
 * RAG Step 4: Inject retrieved context into the system prompt
 *
 * Builds a "Retrieved context" section from the top-k movie synopses
 * so the model can answer using this knowledge without hallucinating.
 */
export function getSystemPromptWithRag(
  basePrompt: string,
  ragChunks: Array<{ title: string; text: string }>
): string {
  if (ragChunks.length === 0) return basePrompt;

  const ragSection = ragChunks
    .map(
      (c) => `### ${c.title}\n${c.text}`
    )
    .join("\n\n");

  return `${basePrompt}

## Retrieved context (movie synopses)

Use the following summaries when the user asks about plot, story, or what happens in a film. Prefer this over general knowledge.

${ragSection}

When answering about movies, cite or reference the above when relevant.`;
}
