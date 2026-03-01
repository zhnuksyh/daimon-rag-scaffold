import { useState, useCallback } from 'react';
import type { KBFile, DocumentChunk } from '../types';
import { splitAndEmbed } from '../services/gemini';
import { insertChunks } from '../services/supabase';

function formatFileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
}

function formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}

function readFileAsText(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
        reader.readAsText(file);
    });
}

export function useKnowledgeBase() {
    const [files, setFiles] = useState<KBFile[]>([]);
    const [chunks, setChunks] = useState<DocumentChunk[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);

    const uploadFile = useCallback(async (file: File) => {
        const fileId = crypto.randomUUID();
        const newFile: KBFile = {
            id: fileId,
            name: file.name,
            size: formatFileSize(file.size),
            date: formatDate(new Date()),
            chunkCount: 0,
            status: 'reading',
        };

        setFiles((prev) => [...prev, newFile]);
        setIsProcessing(true);

        try {
            // Step 1: Read file content
            const text = await readFileAsText(file);

            // Step 2: Update status to chunking
            setFiles((prev) =>
                prev.map((f) => (f.id === fileId ? { ...f, status: 'chunking' as const } : f))
            );

            // Step 3: Split and embed
            setFiles((prev) =>
                prev.map((f) => (f.id === fileId ? { ...f, status: 'embedding' as const } : f))
            );
            const embeddedChunks = await splitAndEmbed(text);

            // Step 4: Create document chunks with metadata
            const docChunks: DocumentChunk[] = embeddedChunks.map((chunk) => ({
                id: crypto.randomUUID(),
                content: chunk.content,
                embedding: chunk.embedding,
                metadata: { fileId, fileName: file.name },
            }));

            // Step 5: Try to insert into Supabase (will gracefully skip if not configured)
            await insertChunks(docChunks);

            // Step 6: Update local state
            setChunks((prev) => [...prev, ...docChunks]);
            setFiles((prev) =>
                prev.map((f) =>
                    f.id === fileId
                        ? { ...f, chunkCount: docChunks.length, status: 'done' as const }
                        : f
                )
            );
        } catch (error) {
            console.error('[useKnowledgeBase] Upload error:', error);
            setFiles((prev) =>
                prev.map((f) => (f.id === fileId ? { ...f, status: 'error' as const } : f))
            );
        } finally {
            setIsProcessing(false);
        }
    }, []);

    const uploadFiles = useCallback(
        async (fileList: FileList) => {
            for (const file of Array.from(fileList)) {
                await uploadFile(file);
            }
        },
        [uploadFile]
    );

    const deleteFile = useCallback((fileId: string) => {
        setFiles((prev) => prev.filter((f) => f.id !== fileId));
        setChunks((prev) =>
            prev.filter(
                (c) => !(c.metadata && (c.metadata as Record<string, unknown>).fileId === fileId)
            )
        );
    }, []);

    const totalChunks = chunks.length;
    const totalFiles = files.filter((f) => f.status === 'done').length;

    return {
        files,
        totalChunks,
        totalFiles,
        isProcessing,
        uploadFiles,
        deleteFile,
    };
}
