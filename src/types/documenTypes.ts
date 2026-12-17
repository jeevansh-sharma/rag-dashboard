
export type DocumentStatus =
    | "uploaded"
    | "processing"
    | "completed"
    | "failed";

export interface Document {
    id: string;
    originalName: string;
    storedName?: string;
    mimeType: string;
    fileSize: number;
    status: DocumentStatus;
    createdAt: string;
    ingestedAt: string;
    chunkCount: Number;
    checkSum: string;
}

export interface DocumentPagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}
export interface AggregatedStats {
    total: number;
    completed: number;
    processing: number;
    uploaded: number;
    failed: number;
}
export interface DocumentListResponse {
    success: boolean;
    data: Document[];
    stats: AggregatedStats;
    pagination: DocumentPagination;
}

export interface DocumentResponse {
    success: boolean;
    data: Document;
}
