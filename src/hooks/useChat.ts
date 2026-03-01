import { useState, useCallback } from 'react';
import type { Message } from '../types';
import { INITIAL_GREETING } from '../constants';
import { generateEmbedding, generateCompletion } from '../services/gemini';
import { vectorSearch } from '../services/supabase';

export function useChat() {
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, role: 'assistant', content: INITIAL_GREETING },
    ]);
    const [isLoading, setIsLoading] = useState(false);

    const sendMessage = useCallback(async (content: string) => {
        if (!content.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now(),
            role: 'user',
            content,
        };
        setMessages((prev) => [...prev, userMessage]);
        setIsLoading(true);

        try {
            // RAG Lifecycle:
            // 1. Embed user query using text-embedding-004
            const embedding = await generateEmbedding(content);

            // 2. Query Supabase pgvector using hybrid_search RPC
            const relevantChunks = await vectorSearch(embedding);
            const context = relevantChunks.map((c) => c.content).join('\n\n');

            // 3. Inject context into Gemini 2.5 Flash prompt & get response
            const response = await generateCompletion(content, context);

            const assistantMessage: Message = {
                id: Date.now() + 1,
                role: 'assistant',
                content: response,
            };
            setMessages((prev) => [...prev, assistantMessage]);
        } catch (error) {
            console.error('[useChat] Error:', error);
            const errorMessage: Message = {
                id: Date.now() + 1,
                role: 'assistant',
                content: 'Sorry, something went wrong. Please try again.',
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, [isLoading]);

    const clearMessages = useCallback(() => {
        setMessages([
            {
                id: Date.now(),
                role: 'assistant',
                content: 'New chat started. How can I assist?',
            },
        ]);
    }, []);

    return { messages, isLoading, sendMessage, clearMessages };
}
