import React from "react";
import { Box, Button, Divider } from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";
import { Node } from "reactflow";
import { ServerNode } from "../../shared/types";
import { useSidebarState } from "../../shared/hooks/useSidebarState";
import { getNodeTypeLabel, handleDragStart, generateWorkflowData } from "../../shared/utils/sidebarUtils";
import { NodeEditDialog } from "./NodeEditDialog";
import { SidebarSection } from "./SidebarSection";

interface NodeData {
    name?: string;
    description?: string;
    roles?: string[];
    [key: string]: any;
}

interface NodeSidebarProps {
    nodes: Node[];
    onAddNode: (nodeData: Partial<Node>) => void;
    onDeleteNode: (nodeId: string) => void;
    onUpdateNode: (nodeId: string, data: NodeData) => void;
    onSaveWorkflow: (workflowData: any) => void;
    defaultWorkflowJson?: any;
    onEditServerNode?: (node: ServerNode) => void;
    onDeleteServerNode?: (nodeId: string) => void;
    onEditCustomNode?: (node: ServerNode) => void;
    onDeleteCustomNode?: (nodeId: string) => void;
}

export const NodeSidebarModular: React.FC<NodeSidebarProps> = ({
    nodes,
    onAddNode,
    onDeleteNode,
    onUpdateNode,
    onSaveWorkflow,
    defaultWorkflowJson,
    onEditServerNode,
    onDeleteServerNode,
    onEditCustomNode,
    onDeleteCustomNode,
}) => {
    const {
        open,
        serverNodes,
        customNodes,
        loading,
        showServerNodeEditDialog,
        showCustomNodeEditDialog,
        newNodeData,
        editingNodeData,
        handleOpen,
        handleClose,
        handleServerNodeEdit,
        handleCustomNodeEdit,
        handleServerNodeEditConfirm,
        handleCustomNodeEditConfirm,
        handleServerNodeDelete,
        handleCustomNodeDelete,
        handleAddCustomNode,
        loadServerNodes,
        setNewNodeData,
        setEditingNodeData,
        setShowServerNodeEditDialog,
        setShowCustomNodeEditDialog,
    } = useSidebarState(defaultWorkflowJson);

    const handleServerNodeEditConfirmWithCallback = () => {
        const updatedNode = handleServerNodeEditConfirm();
        if (updatedNode && onEditServerNode) {
            onEditServerNode(updatedNode);
        }
    };

    const handleCustomNodeEditConfirmWithCallback = () => {
        const updatedNode = handleCustomNodeEditConfirm();
        if (updatedNode && onEditCustomNode) {
            onEditCustomNode(updatedNode);
        }
    };

    const handleServerNodeDeleteWithCallback = (nodeId: string) => {
        handleServerNodeDelete(nodeId);
        onDeleteNode(nodeId);
        if (onDeleteServerNode) {
            onDeleteServerNode(nodeId);
        }
    };

    const handleCustomNodeDeleteWithCallback = (nodeId: string) => {
        handleCustomNodeDelete(nodeId);
        onDeleteNode(nodeId);
        if (onDeleteCustomNode) {
            onDeleteCustomNode(nodeId);
        }
    };

    const handleSaveWorkflow = () => {
        const workflowData = generateWorkflowData(nodes, serverNodes, customNodes);
        onSaveWorkflow(workflowData);
    };

    return (
        <Box className="node-sidebar">
            {/* Add State Button at Top */}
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
                    Add State
                </Button>
            </Box>

            {/* Server Nodes Section */}
            <SidebarSection
                title="Server States"
                nodes={serverNodes}
                loading={loading}
                showRefreshButton={true}
                onRefresh={loadServerNodes}
                onEditNode={handleServerNodeEdit}
                onDeleteNode={handleServerNodeDeleteWithCallback}
                onDragStart={handleDragStart}
                getNodeTypeLabel={getNodeTypeLabel}
            />

            <Divider className="sidebar-divider" />

            {/* Custom Nodes Section */}
            <SidebarSection
                title="Custom States"
                nodes={customNodes}
                onEditNode={handleCustomNodeEdit}
                onDeleteNode={handleCustomNodeDeleteWithCallback}
                onDragStart={handleDragStart}
                getNodeTypeLabel={getNodeTypeLabel}
            />

            <Divider className="sidebar-divider" />

            {/* Current Nodes Section */}
            <SidebarSection
                title="Workflow States"
                nodes={nodes.map(node => ({
                    id: node.id,
                    type: node.type || 'unknown',
                    name: node.data?.name || "Unnamed Node",
                    description: node.data?.description || "",
                    roles: node.data?.roles || [],
                    category: node.data?.category || "Workflow"
                }))}
                getNodeTypeLabel={getNodeTypeLabel}
            />

            {/* Add Custom State Dialog */}
            <NodeEditDialog
                open={open}
                title="Add Custom State"
                nodeData={newNodeData}
                onClose={handleClose}
                onConfirm={handleAddCustomNode}
                onDataChange={setNewNodeData}
            />

            {/* Server Node Edit Dialog */}
            <NodeEditDialog
                open={showServerNodeEditDialog}
                title="Edit Server Node"
                nodeData={editingNodeData}
                onClose={() => setShowServerNodeEditDialog(false)}
                onConfirm={handleServerNodeEditConfirmWithCallback}
                onDataChange={setEditingNodeData}
            />

            {/* Custom Node Edit Dialog */}
            <NodeEditDialog
                open={showCustomNodeEditDialog}
                title="Edit Custom Node"
                nodeData={editingNodeData}
                onClose={() => setShowCustomNodeEditDialog(false)}
                onConfirm={handleCustomNodeEditConfirmWithCallback}
                onDataChange={setEditingNodeData}
            />
        </Box>
    );
}; 