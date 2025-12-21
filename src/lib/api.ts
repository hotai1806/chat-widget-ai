// ==================================================
// src/lib/api.ts
import axios from "axios";
import { RAGChunk, ChatConfig, ApiResponse } from "@/types/chat";

const api = axios.create({
  timeout: 30000,
});

interface SendMessagePayload {
  message: string;
  ragData: RAGChunk[];
  config: ChatConfig;
}

export const chatAPI = {
  async sendMessage(payload: SendMessagePayload): Promise<ApiResponse> {
    // Simulate RAG processing
    const relevantChunks = findRelevantChunks(payload.message, payload.ragData);

    // Simulate API delay
    await new Promise((resolve) =>
      setTimeout(resolve, 1000 + Math.random() * 1500)
    );

    if (relevantChunks.length === 0) {
      return {
        response:
          "I don't have specific information about that in my knowledge base. Could you try rephrasing your question?",
        sources: [],
      };
    }

    const context = relevantChunks.map((chunk) => chunk.content).join("\n\n");
    const sources = [...new Set(relevantChunks.map((chunk) => chunk.source))];

    let response = `Based on the information I have:\n\n${context.substring(
      0,
      400
    )}`;
    if (context.length > 400) {
      response +=
        "...\n\n*This is a summary of the most relevant information found.*";
    }

    return { response, sources };
  },

  async loadRAGData(): Promise<RAGChunk[]> {
    // In a real app, this would fetch from your API
    return [
      {
        id: "doc1-1",
        source: "Company Policy",
        content:
          "Our company offers flexible working hours from 8 AM to 6 PM. Employees can choose their preferred schedule within these hours.",
        embedding: {
          company: 2,
          flexible: 1,
          working: 1,
          hours: 2,
          employees: 1,
          schedule: 1,
        },
      },
      {
        id: "doc1-2",
        source: "Company Policy",
        content:
          "Remote work is allowed up to 3 days per week. All remote work must be approved by your direct supervisor.",
        embedding: {
          remote: 2,
          work: 2,
          days: 1,
          week: 1,
          supervisor: 1,
          approved: 1,
        },
      },
      {
        id: "doc2-1",
        source: "Benefits Guide",
        content:
          "Health insurance coverage includes medical, dental, and vision. The company covers 80% of premium costs.",
        embedding: {
          health: 1,
          insurance: 1,
          medical: 1,
          dental: 1,
          vision: 1,
          company: 1,
          premium: 1,
        },
      },
    ];
  },
};

// Helper function for RAG processing
function generateSimpleEmbedding(text: string): Record<string, number> {
  const words = text.toLowerCase().match(/\b\w+\b/g) || [];
  const wordCounts: Record<string, number> = {};
  words.forEach((word) => {
    wordCounts[word] = (wordCounts[word] || 0) + 1;
  });
  return wordCounts;
}

function findRelevantChunks(
  query: string,
  ragData: RAGChunk[],
  topK = 3
): RAGChunk[] {
  if (ragData.length === 0) return [];

  const queryEmbedding = generateSimpleEmbedding(query);
  const queryWords = Object.keys(queryEmbedding);

  const scored = ragData.map((chunk) => {
    let score = 0;
    const chunkWords = Object.keys(chunk.embedding);

    queryWords.forEach((word) => {
      if (chunk.embedding[word]) {
        score += queryEmbedding[word] * chunk.embedding[word];
      }
    });

    score = score / Math.sqrt(chunkWords.length * queryWords.length + 1);
    return { ...chunk, score };
  });

  return scored
    .sort((a, b) => (b as any).score - (a as any).score)
    .slice(0, topK)
    .filter((chunk) => (chunk as any).score > 0);
}
