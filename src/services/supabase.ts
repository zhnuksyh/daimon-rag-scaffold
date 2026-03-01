import { createClient } from '@supabase/supabase-js';
import type { DocumentChunk } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

const isConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isConfigured
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

/**
 * Perform a hybrid vector + full-text search via Supabase RPC.
 * Falls back to empty results if Supabase is not configured.
 */
export async function vectorSearch(
    embedding: number[],
    limit: number = 5
): Promise<DocumentChunk[]> {
    if (!supabase) {
        console.warn('[supabase] Not configured — returning empty results.');
        return [];
    }

    const { data, error } = await supabase.rpc('hybrid_search', {
        query_embedding: embedding,
        match_count: limit,
    });

    if (error) {
        console.error('[supabase] hybrid_search error:', error);
        return [];
    }

    return data as DocumentChunk[];
}

/**
 * Batch-insert document chunks into the document_chunks table.
 */
export async function insertChunks(
    chunks: DocumentChunk[]
): Promise<boolean> {
    if (!supabase) {
        console.warn('[supabase] Not configured — skipping insert.');
        return false;
    }

    const { error } = await supabase
        .from('document_chunks')
        .insert(chunks.map((c) => ({
            content: c.content,
            metadata: c.metadata ?? {},
            embedding: c.embedding,
        })));

    if (error) {
        console.error('[supabase] Insert error:', error);
        return false;
    }

    return true;
}
