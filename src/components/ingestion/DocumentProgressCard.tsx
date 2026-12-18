
import {
    Box,
    Typography,
    Chip,
    LinearProgress,
    Paper,
    Stack
} from "@mui/material";


import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";

import { DocumentProgress } from "./useIngestionProgress";

const STAGES = [
    "source",
    "transform",
    "checksum",
    "embedding",
    "storage"
];

interface Props {
    document: DocumentProgress;
}

export default function DocumentProgressCard({ document }: Props) {
    const completedStages = STAGES.filter(
        stage => document.stages?.[stage] === "completed"
    ).length;

    const getStatusColor = () => {
        switch (document.status) {
            case "completed": return "success";
            case "failed": return "error";
            case "processing": return "primary";
            default: return "default";
        }
    };

    const getStageColor = (stage: string) => {
        const status = document.stages?.[stage];

        if (status === "completed") return "success";
        if (status === "processing") return "primary";
        if (status === "failed") return "error";

        return "inherit";
    };

    return (
        <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
            <Stack spacing={2}>
                <Stack
                sx={{direction: "row",justifyContent: "space-between",alignContent:"center",gap: "1"}}
                    
                >
                    <Typography sx={{fontWeight: 600}} noWrap>
                        {document.document_id}
                    </Typography>

                    <Chip
                        size="small"
                        color={getStatusColor()}
                        label={document.status}
                    />
                </Stack>

                <Box>
                    <Stack
                        sx={{direction:"row",
                        justifyContent:"space-between",
                        mb:"0.8"}}
                    >
                        <Typography variant="caption" color="text.secondary">
                            Processing stages
                        </Typography>

                        <Typography variant="caption" color="text.secondary">
                            {completedStages}/5
                        </Typography>
                    </Stack>

                    <LinearProgress
                        variant="determinate"
                        value={(completedStages / 5) * 100}
                        color={
                            document.status === "failed"
                                ? "error"
                                : "primary"
                        }
                        sx={{ height: 6, borderRadius: 5 }}
                    />
                </Box>

                <Stack sx= {{direction: "row", spacing:1 , flexWrap:" wrap"}}>
                    {STAGES.map(stage => (
                        <Chip
                            key={stage}
                            size="small"
                            variant={
                                document.stages?.[stage] === "completed"
                                    ? "filled"
                                    : "outlined"
                            }
                            sx = {{color: getStageColor(stage)}}
                            label={`${stage}: ${
                                document.stages?.[stage] ?? "pending"
                            }`}
                        />
                    ))}
                </Stack>

                {document.chunk_count !== null && (
                    <Typography variant="caption" color="text.secondary">
                        {document.chunk_count} chunks generated
                    </Typography>
                )}

                {document.error && (
                    <Typography variant="body2" color="error">
                        {document.error}
                    </Typography>
                )}
            </Stack>
        </Paper>
    );
}
