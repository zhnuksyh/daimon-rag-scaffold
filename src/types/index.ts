export interface Message {
    id: number;
    role: 'user' | 'assistant';
    content: string;
}

export interface FileItem {
    name: string;
    size: string;
    date: string;
}

export interface DocumentChunk {
    id?: string;
    content: string;
    metadata?: Record<string, unknown>;
    embedding?: number[];
}

export type UploadStatus = 'reading' | 'chunking' | 'embedding' | 'done' | 'error';

export interface KBFile {
    id: string;
    name: string;
    size: string;
    date: string;
    chunkCount: number;
    status: UploadStatus;
}

export interface Thread {
    id: string;
    title: string;
    messages: Message[];
    createdAt: string;
    updatedAt: string;
}
