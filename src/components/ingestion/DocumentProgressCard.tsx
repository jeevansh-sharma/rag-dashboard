
import {
    Box,
    Typography,
    Chip,
    LinearProgress,
    Paper,
    Stack,
    Divider,
    alpha,
    useTheme,
} from "@mui/material";

import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import RadioButtonCheckedRoundedIcon from "@mui/icons-material/RadioButtonCheckedRounded";
import RadioButtonUncheckedRoundedIcon from "@mui/icons-material/RadioButtonUncheckedRounded";
import ErrorRoundedIcon from "@mui/icons-material/ErrorRounded";
import InsertDriveFileRoundedIcon from "@mui/icons-material/InsertDriveFileRounded";
import DataObjectRoundedIcon from "@mui/icons-material/DataObjectRounded";

import { DocumentProgress } from "./useIngestionProgress";

const STAGES = [
    "source",
    "transform",
    "checksum",
    "embedding",
    "storage",
];

interface Props {
    document: DocumentProgress;
}

export default function DocumentProgressCard({ document }: Props) {
    const theme = useTheme();

    const completedStages = STAGES.filter(
        stage => document.stages?.[stage] === "completed"
    ).length;
    const skippedStages = STAGES.filter(
        stage => document.stages?.[stage] === "skipped"
    ).length;
    const progress = ((completedStages +  skippedStages) / STAGES.length) * 100;

    const getStageConfig = (stage: string) => {
        const status = document.stages?.[stage] ?? "pending";

        switch (status) {
            case "completed":
                return {
                    color: theme.palette.success.main,
                    background: alpha(theme.palette.success.main, 0.09),
                    border: alpha(theme.palette.success.main, 0.3),
                    icon: <CheckCircleRoundedIcon fontSize="small" />,
                    label: "Completed",
                };

            case "processing":
                return {
                    color: theme.palette.primary.main,
                    background: alpha(theme.palette.primary.main, 0.09),
                    border: alpha(theme.palette.primary.main, 0.4),
                    icon: <RadioButtonCheckedRoundedIcon fontSize="small" />,
                    label: "Processing",
                };

            case "failed":
                return {
                    color: theme.palette.error.main,
                    background: alpha(theme.palette.error.main, 0.09),
                    border: alpha(theme.palette.error.main, 0.3),
                    icon: <ErrorRoundedIcon fontSize="small" />,
                    label: "Failed",
                };

            case "skipped":
                return {
                    color: theme.palette.success.main,
                    background: alpha(theme.palette.success.main, 0.09),
                    border: alpha(theme.palette.success.main, 0.3),
                    icon: <CheckCircleRoundedIcon fontSize="small" />,
                    label: "Skipped",
                };
            default:
                return {
                    color: theme.palette.text.secondary,
                    background: theme.palette.action.hover,
                    border: theme.palette.divider,
                    icon: <RadioButtonUncheckedRoundedIcon fontSize="small" />,
                    label: "Pending",
                };
        }
    };

    const statusColor =
        document.status === "completed"
            ? "success"
            : document.status === "failed"
                ? "error"
                : document.status === "processing"
                    ? "primary"
                    : "default";

    return (
        <Paper
            variant="outlined"
            sx={{
                p: 2.5,
                borderRadius: 3,
                transition: "all 0.2s ease",
                "&:hover": {
                    borderColor: "primary.main",
                    boxShadow: theme.shadows[3],
                },
            }}
        >
            <Stack spacing={2.5}>

                {/* Document header */}
                <Stack
                    direction="row"
                    sx={{
alignItems:"center",
                    justifyContent:"space-between",gap:2
                    }}
                    
                    
                >
                    <Stack

                        direction="row"
                        sx={{alignItems:"center", minWidth: 0}}
                        spacing={1.5}
                        
                    >
                        <Box
                            sx={{
                                width: 42,
                                height: 42,
                                borderRadius: 2,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                                color: "primary.main",
                            }}
                        >
                            <InsertDriveFileRoundedIcon />
                        </Box>

                        <Box sx={{minWidth:"0"}}>
                            <Typography
                                sx ={{fontWeight:"650"}}
                                variant="body1"
                                noWrap
                            >
                                {document.originalName || document.document_id}
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Document ID: {document.document_id}
                            </Typography>
                        </Box>
                    </Stack>

                    <Chip
                        size="small"
                        color={statusColor}
                        label={
                            document.status.charAt(0).toUpperCase() +
                            document.status.slice(1)
                        }
                        sx={{
                            fontWeight: 600,
                            textTransform: "capitalize",
                            flexShrink: 0,
                        }}
                    />
                </Stack>

                <Divider />

                {/* Overall progress */}
                <Box>
                    <Stack
                    direction= "row"
                        sx={{justifyContent:"space-between",alignItems:"center",mb:"1"}}
                        
                    >
                        <Box>
                            <Typography sx ={{fontWeight:"600"}} variant="body2">
                                Ingestion progress
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                {completedStages + skippedStages} of 5 stages completed
                            </Typography>
                        </Box>

                        <Typography
                            variant="h6"
                            sx ={{fontWeight:"700"}}
                            color="primary.main"
                        >
                            {Math.round(progress)}%
                        </Typography>
                    </Stack>

                    <LinearProgress
                        variant="determinate"
                        value={progress}
                        color={document.status === "failed" ? "error" : "primary"}
                        sx={{
                            height: 8,
                            borderRadius: 5,
                            bgcolor: "action.hover",
                            "& .MuiLinearProgress-bar": {
                                borderRadius: 5,
                                transition: "transform 0.5s ease",
                            },
                        }}
                    />
                </Box>

                {/* Processing stages */}
                <Box>
                    <Stack
                    direction= "row"
                        sx = {{alignItems:"center", mb: 1.5}}
                        spacing={1}
                        
                    >
                        <DataObjectRoundedIcon
                            sx={{ fontSize: 18, color: "text.secondary" }}
                        />
                        <Typography variant="body2" sx={{fontWeight:"600"}}>
                            Processing pipeline
                        </Typography>
                    </Stack>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "repeat(2, minmax(0, 1fr))",
                                sm: "repeat(3, minmax(0, 1fr))",
                                md: "repeat(5, minmax(0, 1fr))",
                            },
                            gap: 1.2,
                        }}
                    >
                        {STAGES.map((stage, index) => {
                            const config = getStageConfig(stage);

                            return (
                                <Box
                                    key={stage}
                                    sx={{
                                        p: 1.5,
                                        borderRadius: 2,
                                        border: "1px solid",
                                        borderColor: config.border,
                                        bgcolor: config.background,
                                        minWidth: 0,
                                        transition: "all 0.2s ease",
                                    }}
                                >
                                    <Stack spacing={1}>
                                        <Stack
                                            direction="row"
                                            sx = {{alignItems:"center", justifyContent: "space-between"}}
                                            
                                        >
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                sx={{ fontWeight:"600" }}
                                            >
                                                STEP 0{index + 1}
                                            </Typography>

                                            <Box sx={{ color: config.color, display: "flex" }}>
                                                {config.icon}
                                            </Box>
                                        </Stack>

                                        <Typography
                                            variant="body2"
                                            sx={{
                                                textTransform: "capitalize",
                                                overflowWrap: "anywhere"
                                                ,fontWeight:"600"
                                            }}
                                        >
                                            {stage}
                                        </Typography>

                                        <Typography
                                            variant="caption"
                                            
                                            sx={{ color: config.color,fontWeight:"600" }}
                                        >
                                            {config.label}
                                        </Typography>
                                    </Stack>
                                </Box>
                            );
                        })}
                    </Box>
                </Box>

                {/* Additional metadata */}
                {(document.chunk_count !== null || document.error) && (
                    <>
                        <Divider />

                        {document.chunk_count !== null && (
                            <Stack
                                direction="row"
                                sx = {{alignItems:"center"}}
                                spacing={1}
                            >
                                <DataObjectRoundedIcon
                                    sx={{ fontSize: 18, color: "text.secondary" }}
                                />

                                <Typography variant="body2" color="text.secondary">
                                    <strong>{document.chunk_count}</strong> chunks generated
                                </Typography>
                            </Stack>
                        )}

                        {document.error && (
                            <Box
                                sx={{
                                    p: 1.5,
                                    borderRadius: 2,
                                    bgcolor: alpha(theme.palette.error.main, 0.07),
                                    border: "1px solid",
                                    borderColor: alpha(theme.palette.error.main, 0.2),
                                }}
                            >
                                <Stack direction="row" spacing={1} sx = {{alignItems:"flex-start"}}>
                                    <ErrorRoundedIcon
                                        color="error"
                                        fontSize="small"
                                    />

                                    <Typography
                                        variant="body2"
                                        color="error.main"
                                        sx={{ overflowWrap: "anywhere" }}
                                    >
                                        {typeof document.error === "string"
                                            ? document.error
                                            : "Error in ingestion process"}
                                    </Typography>
                                </Stack>
                            </Box>
                        )}
                    </>
                )}
            </Stack>
        </Paper>
    );
}
