import { IngestionResponse } from "../types/ingestionTypes";
import { apiRequest } from "./apiClient";

const API_BASE_URL =  "http://localhost:3000";


const DOCUMENT_API =
    `${API_BASE_URL}/middleware/v1/in/api/collections`;


export interface DocumentProgress {
    document_id: string;
    status: "pending" | "processing" | "completed" | "failed" | "skipped";
    current_stage: string | null;
    stages: Record<string, string>;
    checksum: string | null;
    chunk_count: number | null;
    error: string | null;
    started_at: string | null;
    completed_at: string | null;
    originalName: string ;
}
export interface JobProgress {
    job_id: string;
    collection_id: string;
    status: string;
    total_documents: number;
    completed_documents: number;
    failed_documents: number;
    processing_documents: number;
    pending_documents: number;
    skipped_documents: number;
    created_at: string;
    started_at: string | null;
    completed_at: string | null;
    documents: DocumentProgress[];
}

interface JobProgressResponse {
    success: boolean;
    message: string;
    data: JobProgress;
}
// 1. Upload document


// 2. List documents
export const startIngestion = async (
   
    collectionsId: string
): Promise<IngestionResponse> => {
    const response = await apiRequest(
        `${DOCUMENT_API}/${encodeURIComponent(collectionsId)}/ingest`,
        {
            method: "POST",
            headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Some issue in starting the ingestion");
    }

    return result;
};

export const fetchJobProgress = async (
    jobId: string
): Promise<JobProgress> => {
    const response = await apiRequest(
        `${API_BASE_URL}/middleware/v1/in/api/jobs/${jobId}`,
        {
            method: "GET"
        }
    );
    const result: JobProgressResponse = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "Unable to fetch ingestion progress"
        );
    }

    return result.data;
};


