import { useState, useCallback } from "react";
import { Node, Edge, Connection, ConnectionMode, useNodesState, useEdgesState } from "reactflow";
import { initialEdges, initialNodes } from "../constants";
import { ContextMenuState, EditingNodeData } from "../types";

export const useWorkflowState = (
    initialNodesData: Node[] = initialNodes,
    initialEdgesData: Edge[] = initialEdges
) => {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodesData);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdgesData);
    const [connectionMode] = useState<ConnectionMode>(ConnectionMode.Loose);

    // Alert states
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState("");

    // Edge dialog states
    const [showEdgeNameDialog, setShowEdgeNameDialog] = useState(false);
    const [pendingConnection, setPendingConnection] = useState<Connection | null>(null);
    const [edgeName, setEdgeName] = useState("");
    const [edgeRoles, setEdgeRoles] = useState<string[]>([]);
    const [editingEdge, setEditingEdge] = useState<Edge | null>(null);
    const [showEdgeEditDialog, setShowEdgeEditDialog] = useState(false);
    const [editingEdgeName, setEditingEdgeName] = useState("");
    const [editingEdgeRoles, setEditingEdgeRoles] = useState<string[]>([]);

    // Node edit/delete states
    const [editingNode, setEditingNode] = useState<Node | null>(null);
    const [showNodeEditDialog, setShowNodeEditDialog] = useState(false);
    const [editingNodeData, setEditingNodeData] = useState<EditingNodeData>({
        name: "",
        description: "",
        roles: [],
    });
    const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);

    const handleCloseAlert = useCallback(() => {
        setShowAlert(false);
    }, []);

    const resetEdgeDialogStates = useCallback(() => {
        setShowEdgeNameDialog(false);
        setPendingConnection(null);
        setEdgeName("");
        setEdgeRoles([]);
        setEditingEdge(null);
        setShowEdgeEditDialog(false);
        setEditingEdgeName("");
        setEditingEdgeRoles([]);
    }, []);

    const resetNodeDialogStates = useCallback(() => {
        setEditingNode(null);
        setShowNodeEditDialog(false);
        setEditingNodeData({
            name: "",
            description: "",
            roles: [],
        });
        setContextMenu(null);
    }, []);

    return {
        // State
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

        // Actions
        handleCloseAlert,
        resetEdgeDialogStates,
        resetNodeDialogStates,
    };
}; 