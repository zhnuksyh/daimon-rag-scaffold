import { useState, useCallback, useEffect } from 'react';
import type { Message, Thread } from '../types';
import { INITIAL_GREETING } from '../constants';

const STORAGE_KEY = 'daimon-threads';

function generateTitle(messages: Message[]): string {
    const firstUserMsg = messages.find((m) => m.role === 'user');
    if (!firstUserMsg) return 'New Chat';
    const text = firstUserMsg.content;
    return text.length > 40 ? text.slice(0, 40) + '...' : text;
}

function loadThreads(): Thread[] {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
}

function saveThreads(threads: Thread[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(threads));
}

export function useThreads() {
    const [threads, setThreads] = useState<Thread[]>(() => loadThreads());
    const [activeThreadId, setActiveThreadId] = useState<string | null>(null);

    // Persist whenever threads change
    useEffect(() => {
        saveThreads(threads);
    }, [threads]);

    const createThread = useCallback((): string => {
        const id = crypto.randomUUID();
        const now = new Date().toISOString();
        const newThread: Thread = {
            id,
            title: 'New Chat',
            messages: [{ id: 1, role: 'assistant', content: INITIAL_GREETING }],
            createdAt: now,
            updatedAt: now,
        };
        setThreads((prev) => [newThread, ...prev]);
        setActiveThreadId(id);
        return id;
    }, []);

    const switchThread = useCallback((id: string) => {
        setActiveThreadId(id);
    }, []);

    const deleteThread = useCallback(
        (id: string) => {
            setThreads((prev) => prev.filter((t) => t.id !== id));
            if (activeThreadId === id) {
                setActiveThreadId(null);
            }
        },
        [activeThreadId]
    );

    const updateThreadMessages = useCallback(
        (id: string, messages: Message[]) => {
            setThreads((prev) =>
                prev.map((t) =>
                    t.id === id
                        ? {
                            ...t,
                            messages,
                            title: generateTitle(messages),
                            updatedAt: new Date().toISOString(),
                        }
                        : t
                )
            );
        },
        []
    );

    const activeThread = threads.find((t) => t.id === activeThreadId) ?? null;

    return {
        threads,
        activeThread,
        activeThreadId,
        createThread,
        switchThread,
        deleteThread,
        updateThreadMessages,
    };
}
