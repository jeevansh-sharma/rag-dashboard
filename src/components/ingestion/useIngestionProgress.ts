
import { useEffect, useState } from "react";

export interface DocumentProgress {
    document_id: string;
    originalName: string;
    status: "pending" | "processing" | "completed" | "failed" | "skipped";
    current_stage: string | null;
    stages: Record<string, string>;
    checksum: string | null;
    chunk_count: number | null;
    error: string | null;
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
    documents: DocumentProgress[];
}

const TERMINAL_STATUSES = [
    "completed",
    "partially_completed",
    "failed",
    "cancelled"
];

export function useIngestionProgress(
    jobId: string | null,
    fetchProgress: (jobId: string) => Promise<JobProgress>
) {
    const [progress, setProgress] = useState<JobProgress | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!jobId) {
            setProgress(null);
            return;
        }

        let active = true;
        let timeout: ReturnType<typeof setTimeout>;

        const poll = async () => {
            try {
                setLoading(true);

                const result = await fetchProgress(jobId);

                if (!active) return;

                setProgress(result);
                setError(null);

                if (!TERMINAL_STATUSES.includes(result.status)) {
                    timeout = setTimeout(poll, 2000);
                }
            } catch (err) {
                if (!active) return;

                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to fetch ingestion progress"
                );

                // Retry transient polling failures.
                timeout = setTimeout(poll, 4000);
            } finally {
                if (active) setLoading(false);
            }
        };

        poll();

        return () => {
            active = false;
            clearTimeout(timeout);
        };
    }, [jobId, fetchProgress]);

    return { progress, loading, error };
}
