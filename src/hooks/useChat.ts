import { useState, useCallback, useEffect, useRef } from 'react';
import type { Message } from '../types';
import { INITIAL_GREETING } from '../constants';
import { generateEmbedding, generateCompletion } from '../services/gemini';
import { vectorSearch } from '../services/supabase';

export function useChat(initialMessages?: Message[]) {
    const [messages, setMessages] = useState<Message[]>(
        initialMessages ?? [{ id: 1, role: 'assistant', content: INITIAL_GREETING }]
    );
    const [isLoading, setIsLoading] = useState(false);
    const onMessagesChangeRef = useRef<((messages: Message[]) => void) | null>(null);

    // Allow parent to subscribe to message changes
    const setOnMessagesChange = useCallback(
        (callback: (messages: Message[]) => void) => {
            onMessagesChangeRef.current = callback;
        },
        []
    );

    // Notify parent whenever messages change
    useEffect(() => {
        onMessagesChangeRef.current?.(messages);
    }, [messages]);

    const sendMessage = useCallback(
        async (content: string) => {
            if (!content.trim() || isLoading) return;

            const userMessage: Message = {
                id: Date.now(),
                role: 'user',
                content,
            };
            setMessages((prev) => [...prev, userMessage]);
            setIsLoading(true);

            try {
                const embedding = await generateEmbedding(content);
                const relevantChunks = await vectorSearch(embedding);
                const context = relevantChunks.map((c) => c.content).join('\n\n');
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
        },
        [isLoading]
    );

    const loadMessages = useCallback((msgs: Message[]) => {
        setMessages(msgs);
    }, []);

    const clearMessages = useCallback(() => {
        setMessages([
            {
                id: Date.now(),
                role: 'assistant',
                content: 'New chat started. How can I assist?',
            },
        ]);
    }, []);

    return {
        messages,
        isLoading,
        sendMessage,
        clearMessages,
        loadMessages,
        setOnMessagesChange,
    };
}
