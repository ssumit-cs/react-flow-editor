import React, { useState } from "react";
import { Box, Button, Divider } from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";
import { Node } from "reactflow";
import { NodeEditDialog } from "./NodeEditDialog";
import { SidebarSection } from "./SidebarSection";
import {
    handleDragStart,
    convertNodesToSidebarFormat,
    NodeData
} from "./utils";


interface NodeSidebarProps {
    nodes: Node[];
    onAddNode: (nodeData: any) => void;
    onDeleteNode: (nodeId: string) => void;
    onUpdateNode: (nodeId: string, data: NodeData) => void;
}

export const NodeSidebarModular: React.FC<NodeSidebarProps> = ({
    nodes,
    onAddNode,
    onDeleteNode,
    onUpdateNode,
}) => {
    // Local state for dialog management
    const [open, setOpen] = useState(false);
    const [selectedNode, setSelectedNode] = useState<Node>();
    const [nodeData, setNodeData] = useState<NodeData>();

    const handleOpen = () => {
        setOpen(true);
    };



    const handleEditNode = (node: Node) => {
        setSelectedNode(node);
        setNodeData({
            id: node.id,
            name: node.data?.name || "",
            description: node.data?.description || "",
            roles: node.data?.roles || []
        });
        setOpen(true);
    };

    const handleDeleteNode = (nodeId: string) => {
        onDeleteNode(nodeId);
    };

    const handleConfirm = (updatedNodeData: NodeData) => {
        console.debug("handleConfirm", updatedNodeData);
        if (updatedNodeData.id) {
            // Update existing node
            onUpdateNode(updatedNodeData.id, updatedNodeData);
        } else {
            // Add new node
            const newNode = {
                id: `node-${Date.now()}`,
                type: "defaultNode", // Set the correct node type
                position: { x: Math.random() * 400, y: Math.random() * 400 },
                data: {
                    name: updatedNodeData.name,
                    description: updatedNodeData.description,
                    roles: updatedNodeData.roles
                }
            };
            onAddNode(newNode);
        }
        setOpen(false);
        setNodeData(undefined);
    };

    // Convert all nodes to sidebar format - no separation
    const sidebarNodes = convertNodesToSidebarFormat(nodes);

    return (
        <Box className="node-sidebar">
            {/* Add Node Button */}
            <Box className="sidebar-section">
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleOpen}
                    fullWidth
                    size="medium"
                    className="sidebar-save-button"
                    sx={{ mb: 2 }}
                >
                    Add New State
                </Button>
            </Box>

            {/* Workflow Nodes Section */}
            <SidebarSection
                title="All States"
                nodes={sidebarNodes}
                onEditNode={(node) => {
                    const originalNode = nodes.find(n => n.id === node.id);
                    if (originalNode) {
                        handleEditNode(originalNode);
                    }
                }}
                onDeleteNode={handleDeleteNode}
                onDragStart={handleDragStart}
            />

            {/* Add/Edit Node Dialog */}
            <NodeEditDialog
                open={open}
                nodeData={nodeData}
                onConfirm={handleConfirm}
            />
        </Box>
    );
}; 