// AI Model Configuration
export const GEMINI_MODEL = 'gemini-2.5-flash-preview-04-17';
export const EMBEDDING_MODEL = 'text-embedding-004';

// Vector Configuration
export const VECTOR_DIMENSIONS = 768;

// Chunking Configuration (RecursiveCharacterTextSplitter)
export const CHUNK_SIZE = 8000; // ~2048 tokens
export const CHUNK_OVERLAP = 1600; // 20% overlap

// UI Constants
export const APP_NAME = 'daimon-rag-scaffold';
export const APP_VERSION = 'v1.0';
export const INITIAL_GREETING =
    "Hello! I'm your Daimon RAG assistant, powered by Gemini 2.5 Flash. I have access to your Supabase knowledge base. How can I help you today?";
