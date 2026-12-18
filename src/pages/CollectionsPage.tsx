
import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Grid,
    Typography,
    IconButton,
    AppBar,
    Toolbar,
    Stack,
    MenuItem,
    ListItemIcon,
    ListItemText,
    Menu,
} from "@mui/material";

import {
    Add,
    FolderOutlined,
    DescriptionOutlined,
    MoreVert,
    ArrowForward,
    EditOutlined,
    DeleteOutlineOutlined,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { deleteCollection, getCollections } from "../services/collectionService";
import CreateCollectionDialog from "../components/collections/CreateCollectionsDialog";
import { Database, DatabaseMinus, Plus } from "lucide-react";
import CollectionFormDialog from "../components/collections/CollectionsFormDialog";
import CollectionActionDialog from "../components/collections/CollectionsActionsDialog";
import { fetchJobProgress, startIngestion } from "../services/ingestion";
import IngestionProgressDialog from "../components/ingestion/IngestionProgressDialog";

const COLORS = {
    background: "#0B1020",
    panel: "#151D30",
    border: "#273449",
    text: "#F8FAFC",
    secondary: "#94A3B8",
    accent: "#635BFF",
};

interface Collection {
    id: string;
    name: string;
    description: string | null;
    processingMode: "batch" | "microbatch";
    status:
        | "created"
        | "uploaded"
        | "queued"
        | "processing"
        | "completed"
        | "failed"
        | "deleting";
    documentCount: number;
    createdAt: string;
}

const getStatusColor = (status: Collection["status"]) => {
    switch (status) {
        case "completed":
            return "success";
        case "processing":
        case "queued":
            return "info";
        case "failed":
            return "error";
        default:
            return "default";
    }
};

const CollectionsPage = () => {
    const navigate = useNavigate();

    // We'll connect this to the GET collections API next.
    const [collections, setCollections] =  useState<Collection[]>([]);
    const [loading, setLoading] =  useState(false);
    const [error, setError] =  useState<string | null>(null);
    const [createOpen, setCreateOpen] = useState(false);
const [deletingId, setDeletingId] = useState<string | null>(null);
    const [formDialogOpen, setFormDialogOpen] = useState(false);
    const [jobId,setJobId] = useState("")
const [formMode, setFormMode] =
    useState<"create" | "update">("create");
    const handleOpenCreateDialog = () => {
    setSelectedCollection(null);
    setFormMode("create");
    setFormDialogOpen(true);
};
const [progressOpen, setProgressOpen] = useState(false)

const [actionDialog, setActionDialog] = useState<{
    open: boolean;
    action: "delete" | "ingestion";
}>({
    open: false,
    action: "delete",
});

const [actionLoading, setActionLoading] = useState(false);
const [actionError, setActionError] = useState("");
const handleOpenActionDialog = (
    action: "delete" | "ingestion"
) => {
    if (!selectedCollection) return;

    setActionError("");
    setActionDialog({
        open: true,
        action,
    });
};
const handleCloseActionDialog = () => {
    if (actionLoading) return;

    setActionDialog({
        open: false,
        action: "delete",
    });

    setActionError("");
};
const handleConfirmAction = async () =>{
    if(actionDialog.open && actionDialog.action === "delete"){
        await deleteCollection(selectedCollection?.id || "not");
    }
    else if(actionDialog.open && actionDialog.action === "ingestion"){
        const result = await startIngestion(selectedCollection?.id || "not");
        setJobId(result.data.jobId)
        setActionDialog({
            open: false,
            action: "ingestion"
        })
        setProgressOpen(true)
        console.log("ingestion is started");
    }
}
const handleOpenUpdateDialog = () => {
    if (!selectedCollection) return;

    setFormMode("update");
    setFormDialogOpen(true);
};
    const fetchCollections = async () =>{
            try{
            setLoading(true);
            const colectionsData = await getCollections();
            setCollections(colectionsData);
            }catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

     useEffect(() => {
        
        
      fetchCollections();
         console.log("hit")
    }, [progressOpen]);
    const [menuAnchorEl, setMenuAnchorEl] =
    useState<null | HTMLElement>(null);

const [selectedCollection, setSelectedCollection] =
    useState<Collection | null>(null);

const menuOpen = Boolean(menuAnchorEl);

const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    collection: Collection
) => {
    event.stopPropagation();

    setMenuAnchorEl(event.currentTarget);
    setSelectedCollection(collection);
};

const handleMenuClose = () => {
    setMenuAnchorEl(null);
};

const handleMenuAction = async (action: "ingestion" | "update" | "delete") => {
    if (!selectedCollection) return;
    if(action == "delete"){
        handleOpenActionDialog("delete");
        //await deleteCollection(selectedCollection.id)
    }
    if(action == "update"){
        handleOpenUpdateDialog();
    }
    if(action == "ingestion"){
handleOpenActionDialog("ingestion");
    }
    handleMenuClose();

    console.log(action, selectedCollection.id);
};

    const handleOpenCollection = (collectionId: string) => {
        navigate(`/collections/${collectionId}`);
    };

    return (
         <Box
              sx={{
                minHeight: "100%",
                widht: "100%",
                color: COLORS.text,
                display: "flex",
                flexDirection: "column",
                flex: 1,
              }}
            >
                <Menu
    anchorEl={menuAnchorEl}
    open={menuOpen}
    onClose={handleMenuClose}
    onClick={(event) => event.stopPropagation()}
    slotProps={{
        paper: {
            sx: {
                bgcolor: COLORS.panel,
                color: COLORS.text,
                border: `1px solid ${COLORS.border}`,
                minWidth: 190,
                borderRadius: 2,
            },
        },
    }}
>
    <MenuItem onClick={() => handleMenuAction("ingestion")}>
        <ListItemIcon>
            <Database/>
        </ListItemIcon>
        <ListItemText>Start Ingestion</ListItemText>
    </MenuItem>

    <MenuItem onClick={() => handleMenuAction("update")}>
        <ListItemIcon>
            <EditOutlined sx={{ color: COLORS.secondary }} />
        </ListItemIcon>
        <ListItemText>Edit Collection</ListItemText>
    </MenuItem>

    <MenuItem onClick={() => handleMenuAction("delete")}>
        <ListItemIcon>
            <DeleteOutlineOutlined sx={{ color: "#EF4444" }} />
        </ListItemIcon>
        <ListItemText
            slotProps={{ primary: { sx: { color: "#EF4444" } } }}
        >
            Delete Collection
        </ListItemText>
    </MenuItem>
</Menu>
            {/* Header */}
                  <AppBar
        position="static"
        color="transparent"
        elevation={0}
        sx={{ borderBottom: 1, borderColor: "divider" }}
      >
        <Toolbar sx={{ minHeight: "60px !important" }}>
          <Typography variant="body2" color="text.secondary">
            Workspace / <strong>Collections</strong>
          </Typography>
          <Chip
            label="LiteLLM Local"
            color="success"
            variant="outlined"
            size="small"
            sx={{ ml: 1 }}
          />
        </Toolbar>
      </AppBar>
      <Box sx={{ display: "flex", flexDirection: "column", p: 2 }}>
        <Stack sx={{ direction: "row", alignItems: "flex-start" }} spacing={1}>
          <Typography variant="overline" color="primary">
            AI WORKSPACE
          </Typography>
        </Stack>
        
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ mt: "1" }}>
              Collections
            </Typography>

            <Typography
              variant="body2"
              sx={{ mt: "0.5", mb: "2" }}
              color="text.secondary"
            >
              Organize your documents and build your knowledge base.
            </Typography>
          </Box>
          <Box>
            <Button
  variant="contained"
  startIcon={<Plus />}
  onClick={handleOpenCreateDialog}
>
  Create Collection
</Button>
          </Box>
        </Box>
      </Box>
         <Stack spacing={3} sx={{ p: 2 }}>
            {/* Collection Summary */}
            <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(3, 1fr)",
            },
            gap: 2,
          }}
        >
                <Grid  sx={{ xs:12, sm:4}}>
                    <Card
                        sx={{
                            bgcolor: COLORS.panel,
                            border: `1px solid ${COLORS.border}`,
                            borderRadius: 3,
                            color: COLORS.text,
                        }}
                    >
                        <CardContent>
                            <Typography color={COLORS.secondary}>
                                Total Collections
                            </Typography>
                            <Typography variant="h4" sx={{fontWeight:700,mt: 1}} >
                                {collections.length}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid  sx={{ xs:12, sm:4}}>
                    <Card
                        sx={{
                            bgcolor: COLORS.panel,
                            border: `1px solid ${COLORS.border}`,
                            borderRadius: 3,
                            color: COLORS.text,
                        }}
                    >
                        <CardContent>
                            <Typography color={COLORS.secondary}>
                                Total Documents
                            </Typography>
                            <Typography variant="h4" sx={{fontWeight:700,mt: 1}}>
                                {collections.reduce(
                                    (total, item) => total + item.documentCount,
                                    0
                                )}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid sx={{ xs:12, sm:4}}>
                    <Card
                        sx={{
                            bgcolor: COLORS.panel,
                            border: `1px solid ${COLORS.border}`,
                            borderRadius: 3,
                            color: COLORS.text,
                        }}
                    >
                        <CardContent>
                            <Typography color={COLORS.secondary}>
                                Processing Collections
                            </Typography>
                            <Typography variant="h4" sx={{fontWeight:700,mt: 1}}>
                                {
                                    collections.filter(
                                        (item) =>
                                            item.status === "processing" ||
                                            item.status === "queued"
                                    ).length
                                }
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Box>

            {/* Collections Heading */}
            <Box
            sx={{
                display:"flex",
                justifyContent:"space-between",
                alignItems:"center",
               mb:2}}
            >
                <Typography variant="h6" sx={{fontWeight:600}}>
                    Your Collections
                </Typography>

                
            </Box>

            {/* Loading */}
            {loading && (
                <Box sx={{display:"flex", justifyContent:"center", py:8}}>
                    <CircularProgress sx={{ color: COLORS.accent }} />
                </Box>
            )}

            {/* Error */}
            {!loading && error && (
                <Typography color="error">{error}</Typography>
            )}

            {/* Empty State */}
            {!loading && !error && collections.length === 0 && (
                <Card
                    sx={{
                        bgcolor: COLORS.panel,
                        border: `1px dashed ${COLORS.border}`,
                        borderRadius: 3,
                        color: COLORS.text,
                        py: 7,
                        textAlign: "center",
                    }}
                >
                    <FolderOutlined
                        sx={{
                            fontSize: 55,
                            color: COLORS.secondary,
                            mb: 2,
                        }}
                    />

                    <Typography variant="h6" sx={{fontWeight:600}}>
                        No collections yet
                    </Typography>

                    <Typography
                        color={COLORS.secondary}
                        variant="body2"
                        sx={{ mt: 1, mb: 3 }}
                    >
                        Create your first collection to start uploading documents.
                    </Typography>

                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        sx={{
                            bgcolor: COLORS.accent,
                            textTransform: "none",
                            "&:hover": { bgcolor: "#5148E5" },
                        }}
                        onClick={() => {
                            // We'll open CreateCollectionDialog here.
                            handleOpenCreateDialog();
                        }}
                    >
                        Create your first collection
                    </Button>
                </Card>
            )}

            {/* Collection Cards */}
            {!loading && collections.length > 0 && (
                <Grid container spacing={2}>
                    {collections.map((collection) => (
                        <Grid
    key={collection.id}
    size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
>
                            <Card
                                onClick={() =>
                                    handleOpenCollection(collection.id)
                                }
                                sx={{
                                    bgcolor: COLORS.panel,
                                    border: `1px solid ${COLORS.border}`,
                                    borderRadius: 3,
                                    color: COLORS.text,
                                    cursor: "pointer",
                                    transition: "0.2s",
                                    "&:hover": {
                                        borderColor: COLORS.accent,
                                        transform: "translateY(-3px)",
                                    },
                                }}
                            >
                                <CardContent>
                                    <Box
                                        sx={{display:"flex", alignItems:"center", justifyContent:"space-between",mb:2}}
                                       
                                    >
                                        <FolderOutlined
                                            sx={{
                                                fontSize: 30,
                                                color: COLORS.accent,
                                            }}
                                        />

                                        <IconButton
                                            size="small"
                                            sx={{ color: COLORS.secondary }}
                                            onClick={(event) => handleMenuOpen(event, collection)}
                                        >
                                            <MoreVert />
                                        </IconButton>
                                    </Box>

                                    <Typography
                                        variant="h6"
                                        sx={{fontWeight:600}}
                                        noWrap
                                    >
                                        {collection.name}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        color={COLORS.secondary}
                                        sx={{
                                            mt: 1,
                                            mb: 2,
                                            minHeight: 40,
                                        }}
                                    >
                                        {collection.description ||
                                            "No description provided."}
                                    </Typography>

                                    <Box
                                        sx={{display:"flex", alignItems:"center", justifyContent:"space-between",mb:2}}
                                       
                                    >
                                        <Chip
                                            label={collection.status}
                                            size="small"
                                            color={getStatusColor(
                                                collection.status
                                            )}
                                        />

                                        <Chip
                                            label={collection.processingMode}
                                            size="small"
                                            variant="outlined"
                                            sx={{
                                                color: COLORS.secondary,
                                                borderColor: COLORS.border,
                                            }}
                                        />
                                    </Box>

                                    <Box
                                        sx={{display:"flex", alignItems:"center", justifyContent:"space-between"}}
                                    >
                                        <Box sx={{display:"flex", alignItems:"center", gap:1}}>
                                            <DescriptionOutlined
                                                fontSize="small"
                                                sx={{ color: COLORS.secondary }}
                                            />

                                            <Typography
                                                variant="body2"
                                                color={COLORS.secondary}
                                            >
                                                {collection.documentCount}/5 documents
                                            </Typography>
                                        </Box>

                                        <ArrowForward
                                            fontSize="small"
                                            sx={{ color: COLORS.accent }}
                                        />
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
            
        </Stack>
        <CollectionFormDialog
  open={formDialogOpen}
  mode = {formMode}
  onClose={() => setFormDialogOpen(false)}
  collection={selectedCollection}
  onSuccess={fetchCollections}
/>
<CollectionActionDialog
    open={actionDialog.open}
    action={actionDialog.action}
    collectionName={selectedCollection?.name || ""}
    loading={actionLoading}
    error={actionError}
    onClose={handleCloseActionDialog}
    onConfirm={handleConfirmAction}
/>
<IngestionProgressDialog
    open={progressOpen}
    jobId={jobId}
    onClose={() => setProgressOpen(false)}
    fetchProgress={fetchJobProgress}
/>
        </Box>
        
    );
};

export default CollectionsPage;
