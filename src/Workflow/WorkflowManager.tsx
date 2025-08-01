import React, { useMemo, useCallback } from "react";
import ReactFlow, {
    Background,
    Controls,
    Panel,
    ReactFlowProvider,
} from "reactflow";
import "reactflow/dist/style.css";
import { Box, Button } from "@mui/material";
import {
    WorkflowInstanceProps,
    WorkflowManagerProps,
} from "./shared/types";
import {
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
    ContextMenu
} from "./core/dialogs/index";

import {
    NodeSidebarModular,
} from "./core/sidebar/NodeSidebarModular";
import { createEdgeTypes, createNodeTypes } from "./shared/utils/typeUtils";
import { NodeData } from "./core/sidebar/utils";

const WorkflowInstance: React.FC<WorkflowInstanceProps> = ({
    instanceId,
    initialNodesData = initialNodes,
    initialEdgesData = initialEdges,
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
    } = useWorkflowExport(instanceId, nodes, edges, connectionMode);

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

    const handleAddNode = (nodeData: any) => {
        if (nodeData.id && nodeData.position && nodeData.data) {
            const newNode = {
                id: nodeData.id,
                type: nodeData.type,
                position: nodeData.position,
                data: nodeData.data
            };
            setNodes(prev => [...prev, newNode]);
        }
    };

    const handleDeleteNode = (nodeId: string) => {
        handleNodeDelete(nodeId);
    };

    const handleUpdateNode = (nodeId: string, updatedData: Partial<NodeData>) => {
        setNodes(prevNodes =>
            prevNodes.map(node =>
                node.id === nodeId
                    ? { ...node, data: { ...node.data, ...updatedData } }
                    : node
            )
        );
    };

    return (
        <Box className="workflow-container">
            <NodeSidebarModular
                onAddNode={handleAddNode}
                onDeleteNode={handleDeleteNode}
                onUpdateNode={handleUpdateNode}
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
                        <Box className="workflow-panel"></Box>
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
            />
        </ReactFlowProvider>
    );
}; 