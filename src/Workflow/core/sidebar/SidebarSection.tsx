import React from "react";
import { Box, Typography, Stack, Card, CardContent, IconButton, Tooltip, Alert } from "@mui/material";
import { Delete as DeleteIcon, Edit as EditIcon, CloudDownload as CloudDownloadIcon } from "@mui/icons-material";
import { ServerNode } from "../../shared/types";

interface SidebarSectionProps {
    title: string;
    nodes: ServerNode[];
    loading?: boolean;
    showRefreshButton?: boolean;
    onRefresh?: () => void;
    onEditNode?: (node: ServerNode) => void;
    onDeleteNode?: (nodeId: string) => void;
    onDragStart?: (e: React.DragEvent, node: ServerNode) => void;
    getNodeTypeLabel: (type: string) => string;
}

export const SidebarSection: React.FC<SidebarSectionProps> = ({
    title,
    nodes,
    loading = false,
    showRefreshButton = false,
    onRefresh,
    onEditNode,
    onDeleteNode,
    onDragStart,
    getNodeTypeLabel,
}) => {
    return (
        <Box className="sidebar-section">
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                <Typography variant="subtitle2" className="sidebar-title">
                    {title}
                </Typography>
                {showRefreshButton && (
                    <IconButton
                        size="small"
                        onClick={onRefresh}
                        disabled={loading}
                    >
                        <CloudDownloadIcon fontSize="small" />
                    </IconButton>
                )}
            </Box>

            {loading && (
                <Alert severity="info" sx={{ mb: 2 }}>
                    Loading server states...
                </Alert>
            )}

            <Stack spacing={1}>
                {nodes.map((node) => (
                    <Card
                        key={node.id}
                        draggable={!!onDragStart}
                        onDragStart={onDragStart ? (e) => onDragStart(e, node) : undefined}
                        className="sidebar-button"
                        sx={{ cursor: onDragStart ? "grab" : "default" }}
                    >
                        <CardContent sx={{ py: 1.5, px: 2 }}>
                            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <Box>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                        {node.name}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {getNodeTypeLabel(node.type)}
                                    </Typography>
                                </Box>
                                <Box sx={{ display: "flex", gap: 0.5, opacity: 0, "&:hover": { opacity: 1 } }}>
                                    {onEditNode && (
                                        <Tooltip title="Edit" arrow>
                                            <IconButton
                                                size="small"
                                                onClick={() => onEditNode(node)}
                                            >
                                                <EditIcon sx={{ fontSize: 14 }} />
                                            </IconButton>
                                        </Tooltip>
                                    )}
                                    {onDeleteNode && (
                                        <Tooltip title="Delete" arrow>
                                            <IconButton
                                                size="small"
                                                onClick={() => onDeleteNode(node.id)}
                                                sx={{ color: "error.main" }}
                                            >
                                                <DeleteIcon sx={{ fontSize: 14 }} />
                                            </IconButton>
                                        </Tooltip>
                                    )}
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                ))}
            </Stack>
        </Box>
    );
}; 