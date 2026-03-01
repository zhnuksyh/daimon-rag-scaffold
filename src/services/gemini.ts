import { GoogleGenerativeAI } from '@google/generative-ai';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import {
    GEMINI_MODEL,
    EMBEDDING_MODEL,
    CHUNK_SIZE,
    CHUNK_OVERLAP,
} from '../constants';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string;
const isConfigured = Boolean(apiKey);

const genAI = isConfigured ? new GoogleGenerativeAI(apiKey) : null;

/**
 * Generate a 768-dimensional embedding for the given text.
 */
export async function generateEmbedding(text: string): Promise<number[]> {
    if (!genAI) {
        console.warn('[gemini] API key not set — returning mock embedding.');
        return new Array(768).fill(0);
    }

    const model = genAI.getGenerativeModel({ model: EMBEDDING_MODEL });
    const result = await model.embedContent(text);
    return result.embedding.values;
}

/**
 * Generate a completion from Gemini 2.5 Flash with optional RAG context.
 */
export async function generateCompletion(
    prompt: string,
    context: string = ''
): Promise<string> {
    if (!genAI) {
        console.warn('[gemini] API key not set — returning simulated response.');
        // Artificial delay to allow UI loading states (spinners, typing indicators) to be visible
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return `I've retrieved relevant context from your document_chunks table. Based on that information, ${prompt.split(' ').slice(0, 3).join(' ')} seems to be related to the core concepts discussed in your uploaded files.`;
    }

    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });

    const systemPrompt = context
        ? `You are a helpful RAG assistant. Use the following retrieved context to answer the user's question accurately. If the context doesn't contain relevant information, say so.\n\n--- RETRIEVED CONTEXT ---\n${context}\n--- END CONTEXT ---`
        : 'You are a helpful AI assistant powered by Gemini 2.5 Flash.';

    const result = await model.generateContent({
        contents: [
            { role: 'user', parts: [{ text: `${systemPrompt}\n\nUser: ${prompt}` }] },
        ],
    });

    return result.response.text();
}

/**
 * Split text into chunks and generate embeddings for each.
 * Uses RecursiveCharacterTextSplitter from LangChain.
 */
export async function splitAndEmbed(
    text: string
): Promise<{ content: string; embedding: number[] }[]> {
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: CHUNK_SIZE,
        chunkOverlap: CHUNK_OVERLAP,
    });

    const chunks = await splitter.splitText(text);
    const results: { content: string; embedding: number[] }[] = [];

    for (const chunk of chunks) {
        const embedding = await generateEmbedding(chunk);
        results.push({ content: chunk, embedding });
    }

    return results;
}
