import React, { useMemo, useCallback } from "react";
import ReactFlow, {
    Background,
    Controls,
    Panel,
    ReactFlowProvider,
} from "reactflow";
import "reactflow/dist/style.css";
import { Box, Button, Alert, Snackbar } from "@mui/material";
import {
    WorkflowInstanceProps,
    WorkflowManagerProps,
    ServerNode,
} from "./shared/types";
import {
    nodeTypes,
    roleOptions,
    initialEdges,
    initialNodes,
} from "./shared/constants";
import {
    useWorkflowState,
    useWorkflowConnections,
    useWorkflowEdges,
    useWorkflowNodes,
    useWorkflowDragDrop,
    useWorkflowExport,
} from "./shared/hooks";

import {
    EdgeDialog,
    NodeDialog,
    ContextMenu
} from "./core/dialogs/index";

import {
    NodeSidebar,
} from "./core";
import { createEdgeTypes, createNodeTypes } from "./shared/utils/typeUtils";

const WorkflowInstance: React.FC<WorkflowInstanceProps> = ({
    instanceId,
    initialNodesData = initialNodes,
    initialEdgesData = initialEdges,
    defaultWorkflowJson
}) => {
    // Use custom hooks for state management
    const {
        nodes,
        setNodes,
        onNodesChange,
        edges,
        setEdges,
        onEdgesChange,
        connectionMode,
        showAlert,
        setShowAlert,
        alertMessage,
        setAlertMessage,
        showEdgeNameDialog,
        setShowEdgeNameDialog,
        pendingConnection,
        setPendingConnection,
        edgeName,
        setEdgeName,
        edgeRoles,
        setEdgeRoles,
        editingEdge,
        setEditingEdge,
        showEdgeEditDialog,
        setShowEdgeEditDialog,
        editingEdgeName,
        setEditingEdgeName,
        editingEdgeRoles,
        setEditingEdgeRoles,
        editingNode,
        setEditingNode,
        showNodeEditDialog,
        setShowNodeEditDialog,
        editingNodeData,
        setEditingNodeData,
        contextMenu,
        setContextMenu,
        handleCloseAlert,
        resetEdgeDialogStates,
        resetNodeDialogStates,
    } = useWorkflowState(initialNodesData, initialEdgesData);

    // Use custom hooks for different functionalities
    const {
        isValidConnection,
        onConnect,
        handleRoleToggle,
        handleEdgeNameConfirm,
        handleEdgeNameCancel,
    } = useWorkflowConnections(edges, setEdges, setShowEdgeNameDialog, setPendingConnection);

    const {
        handleEditEdge,
        handleDeleteEdge,
        handleEdgeEditConfirm,
        handleEdgeEditCancel,
    } = useWorkflowEdges(edges, setEdges, setShowEdgeEditDialog, setEditingEdge, setEditingEdgeName, setEditingEdgeRoles);

    const {
        handleNodeEdit,
        handleNodeDelete,
        handleNodeEditConfirm,
        handleNodeEditCancel,
        handleNodeRoleToggle,
        handleNodeContextMenu,
        handleContextMenuClose,
        handleContextMenuAction,
    } = useWorkflowNodes(nodes, setNodes, edges, setEdges, setShowNodeEditDialog, setEditingNode, setEditingNodeData, setContextMenu);

    const {
        onDragOver,
        onDrop,
        onNodeDragStop,
    } = useWorkflowDragDrop(setNodes, handleNodeDelete);

    const {
        handleSaveWorkflow,
    } = useWorkflowExport(instanceId, nodes, edges, connectionMode, setShowAlert, setAlertMessage);

    // Create stable callback functions for edge handlers
    const onEditEdgeCallback = useCallback((edge: any) => {
        handleEditEdge(edge);
    }, [handleEditEdge]);

    const onDeleteEdgeCallback = useCallback((edgeId: string) => {
        handleDeleteEdge(edgeId);
    }, [handleDeleteEdge]);

    const onDeleteNodeCallback = useCallback((nodeId: string) => {
        handleNodeDelete(nodeId);
    }, [handleNodeDelete]);

    // Create edge types and node types with stable references
    const edgeTypes = useMemo(() => createEdgeTypes(onEditEdgeCallback, onDeleteEdgeCallback), [onEditEdgeCallback, onDeleteEdgeCallback]);
    const nodeTypesWithHandlers = useMemo(() => createNodeTypes(onDeleteNodeCallback), [onDeleteNodeCallback]);

    const handleAddNode = () => {
        // Handle adding new nodes
    };

    const handleDeleteNode = (nodeId: string) => {
        handleNodeDelete(nodeId);
    };

    const handleUpdateNode = (nodeId: string, data: any) => {
        setNodes(nodes.map(node =>
            node.id === nodeId ? { ...node, data: { ...node.data, ...data } } : node
        ));
    };

    const handleEditServerNode = (node: ServerNode) => {
        // Handle editing server nodes
    };

    const handleDeleteServerNode = (nodeId: string) => {
        // Handle deleting server nodes
    };

    const handleEditCustomNode = (node: ServerNode) => {
        // Handle editing custom nodes
    };

    const handleDeleteCustomNode = (nodeId: string) => {
        // Handle deleting custom nodes
    };

    return (
        <Box className="workflow-container">
            <NodeSidebar
                onAddNode={handleAddNode}
                onDeleteNode={handleDeleteNode}
                onUpdateNode={handleUpdateNode}
                onSaveWorkflow={handleSaveWorkflow}
                defaultWorkflowJson={defaultWorkflowJson}
                onEditServerNode={handleEditServerNode}
                onDeleteServerNode={handleDeleteServerNode}
                onEditCustomNode={handleEditCustomNode}
                onDeleteCustomNode={handleDeleteCustomNode}
                nodes={nodes}
            />
            <Box className="workflow-main">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    nodeTypes={nodeTypesWithHandlers}
                    edgeTypes={edgeTypes}
                    connectionMode={connectionMode}
                    isValidConnection={isValidConnection}
                    onDragOver={onDragOver}
                    onDrop={onDrop}
                    onNodeContextMenu={(event, node) =>
                        handleNodeContextMenu(event, node.id, setContextMenu)
                    }
                    onNodeDragStop={(event, node) =>
                        onNodeDragStop(event, node, setNodes, nodes)
                    }
                    fitView
                    snapToGrid={true}
                    snapGrid={[15, 15]}
                    deleteKeyCode="Delete"
                    multiSelectionKeyCode="Ctrl"
                    panOnDrag={true}
                    zoomOnScroll={true}
                    zoomOnPinch={true}
                    panOnScroll={false}
                    preventScrolling={true}
                    selectionOnDrag={false}
                    selectionKeyCode="Shift"
                    nodesDraggable={true}
                    nodesConnectable={true}
                    elementsSelectable={true}
                    selectNodesOnDrag={false}
                >
                    <Background />
                    <Controls />

                    <Panel position="top-right">
                        <Box className="workflow-panel">
                            <Button
                                variant="contained"
                                color="primary"
                                size="small"
                                onClick={handleSaveWorkflow}
                                className="workflow-panel-button"
                            >
                                Save Workflow
                            </Button>
                        </Box>
                    </Panel>

                    <Panel position="top-left">
                        <Box className="workflow-panel">
                        </Box>
                    </Panel>
                </ReactFlow>

                {/* Context Menu for Nodes */}
                <ContextMenu
                    contextMenu={contextMenu}
                    onClose={() => handleContextMenuClose(setContextMenu)}
                    onEdit={() =>
                        handleContextMenuAction(
                            'edit',
                            contextMenu,
                            handleNodeEdit,
                            handleNodeDelete,
                            () => handleContextMenuClose(setContextMenu),
                            nodes
                        )
                    }
                    onDelete={() =>
                        handleContextMenuAction(
                            'delete',
                            contextMenu,
                            handleNodeEdit,
                            handleNodeDelete,
                            () => handleContextMenuClose(setContextMenu),
                            nodes
                        )
                    }
                />

                {/* Edge Name Dialog */}
                <EdgeDialog
                    open={showEdgeNameDialog}
                    onClose={() => handleEdgeNameCancel(
                        setShowEdgeNameDialog,
                        setPendingConnection,
                        setEdgeName,
                        setEdgeRoles
                    )}
                    onConfirm={() => handleEdgeNameConfirm(
                        pendingConnection,
                        edgeName,
                        edgeRoles,
                        setShowEdgeNameDialog,
                        setPendingConnection,
                        setEdgeName,
                        setEdgeRoles
                    )}
                    title="Add Connection"
                    edgeName={edgeName}
                    setEdgeName={setEdgeName}
                    edgeRoles={edgeRoles}
                    setEdgeRoles={setEdgeRoles}
                    roleOptions={roleOptions}
                />

                {/* Edge Edit Dialog */}
                <EdgeDialog
                    open={showEdgeEditDialog}
                    onClose={() => handleEdgeEditCancel(
                        setShowEdgeEditDialog,
                        setEditingEdge,
                        setEditingEdgeName,
                        setEditingEdgeRoles
                    )}
                    onConfirm={() => handleEdgeEditConfirm(
                        editingEdge,
                        editingEdgeName,
                        editingEdgeRoles,
                        setShowEdgeEditDialog,
                        setEditingEdge,
                        setEditingEdgeName,
                        setEditingEdgeRoles
                    )}
                    title="Edit Connection"
                    edgeName={editingEdgeName}
                    setEdgeName={setEditingEdgeName}
                    edgeRoles={editingEdgeRoles}
                    setEdgeRoles={setEditingEdgeRoles}
                    roleOptions={roleOptions}
                />

                {/* Node Edit Dialog */}
                <NodeDialog
                    open={showNodeEditDialog}
                    onClose={() => handleNodeEditCancel(
                        setShowNodeEditDialog,
                        setEditingNode,
                        setEditingNodeData
                    )}
                    onConfirm={() => handleNodeEditConfirm(
                        editingNode,
                        editingNodeData,
                        setShowNodeEditDialog,
                        setEditingNode,
                        setEditingNodeData
                    )}
                    title="Edit Node"
                    editingNodeData={editingNodeData}
                    setEditingNodeData={setEditingNodeData}
                    roleOptions={roleOptions}
                />

                {/* Alert Snackbar */}
                <Snackbar
                    open={showAlert}
                    autoHideDuration={12000}
                    onClose={handleCloseAlert}
                    anchorOrigin={{ vertical: "top", horizontal: "center" }}
                    sx={{ maxWidth: "90vw" }}
                >
                    <Alert
                        onClose={handleCloseAlert}
                        severity="success"
                        sx={{
                            width: "100%",
                            maxWidth: "800px",
                            maxHeight: "70vh",
                            overflow: "auto",
                            "& .MuiAlert-message": {
                                whiteSpace: "pre-wrap",
                                fontFamily: "monospace",
                                fontSize: "12px",
                                lineHeight: "1.4"
                            }
                        }}
                    >
                        {alertMessage}
                    </Alert>
                </Snackbar>
            </Box>
        </Box>
    );
};

export const WorkflowManager: React.FC<WorkflowManagerProps> = ({
    instanceId,
    defaultWorkflowJson
}) => {
    return (
        <ReactFlowProvider>
            <WorkflowInstance
                instanceId={instanceId}
                defaultWorkflowJson={defaultWorkflowJson}
            />
        </ReactFlowProvider>
    );
}; 