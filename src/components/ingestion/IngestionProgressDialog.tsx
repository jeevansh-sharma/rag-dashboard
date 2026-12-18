
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    Stack,
    LinearProgress,
    Alert
} from "@mui/material";

import { useIngestionProgress, JobProgress } from "./useIngestionProgress";
import DocumentProgressCard from "./DocumentProgressCard";

interface Props {
    open: boolean;
    jobId: string | null;
    onClose: () => void;
    fetchProgress: (jobId: string) => Promise<JobProgress>;
}

export default function IngestionProgressDialog({
    open,
    jobId,
    onClose,
    fetchProgress
}: Props) {
    const { progress, loading, error } = useIngestionProgress(
        open ? jobId : null,
        fetchProgress
    );

    const isFinished = progress
        ? ["completed", "partially_completed", "failed", "cancelled"]
            .includes(progress.status)
        : false;

    const percentage = progress && progress.total_documents > 0
        ? (progress.completed_documents + progress.failed_documents +
            progress.skipped_documents) /
            progress.total_documents * 100
        : 0;

    return (
        <Dialog
            open={open}
            onClose={isFinished ? onClose : undefined}
            fullWidth
            maxWidth="md"
        >
            <DialogTitle>
                <Stack
                sx={{direction: "row",justifyContent: "space-between",alignItems:"center" }}
                    
                >
                    <Typography variant="h6" sx={{fontWeight:600}}>
                        Ingestion Progress
                    </Typography>

                    {progress && (
                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            {progress.status}
                        </Typography>
                    )}
                </Stack>
            </DialogTitle>

            <DialogContent dividers>
                {!progress && loading && (
                    <LinearProgress />
                )}

                {error && (
                    <Alert severity="warning" sx={{ mb: 2 }}>
                        {error}. Retrying automatically...
                    </Alert>
                )}

                {progress && (
                    <Stack spacing={3}>
                        <Box>
                            <Stack
                                 sx={{direction: "row",justifyContent: "space-between",mb:"1"}}
                            >
                                <Typography sx={{fontWeight:600}}>
                                    Overall progress
                                </Typography>

                                <Typography variant="body2">
                                    {progress.completed_documents}/
                                    {progress.total_documents} completed
                                </Typography>
                            </Stack>

                            <LinearProgress
                                variant="determinate"
                                value={percentage}
                                sx={{ height: 8, borderRadius: 5 }}
                            />

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                {progress.failed_documents} failed ·
                                {progress.processing_documents} processing ·
                                {progress.pending_documents} pending
                            </Typography>
                        </Box>

                        <Stack spacing={1.5}>
                            {progress.documents.map(document => (
                                <DocumentProgressCard
                                    key={document.document_id}
                                    document={document}
                                />
                            ))}
                        </Stack>

                        {isFinished && (
                            <Alert
                                severity={
                                    progress.status === "completed"
                                        ? "success"
                                        : progress.status === "failed"
                                            ? "error"
                                            : "warning"
                                }
                            >
                                Ingestion finished: {progress.status}
                            </Alert>
                        )}
                    </Stack>
                )}
            </DialogContent>

            <DialogActions>
                {isFinished && (
                    <Button onClick={onClose} variant="contained">
                        Close
                    </Button>
                )}
            </DialogActions>
        </Dialog>
    );
}
