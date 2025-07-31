import { useCallback } from "react";
import { Connection, Edge, addEdge } from "reactflow";
import { roleOptions } from "../constants";

export const useWorkflowConnections = (
    edges: Edge[],
    setEdges: (edges: Edge[] | ((edges: Edge[]) => Edge[])) => void,
    setShowEdgeNameDialog: (show: boolean) => void,
    setPendingConnection: (connection: Connection | null) => void
) => {
    // Connection validation function to allow flexible connections
    const isValidConnection = useCallback((connection: Connection) => {
        // Allow connections between any handles
        // This enables bottom-to-top, top-to-bottom, left-to-right, etc.
        return true;
    }, []);

    const onConnect = useCallback(
        (connection: Connection) => {
            // Validate the connection
            if (!isValidConnection(connection)) {
                return;
            }

            // Store the pending connection and show the dialog
            setPendingConnection(connection);
            setShowEdgeNameDialog(true);
        },
        [isValidConnection, setPendingConnection, setShowEdgeNameDialog]
    );

    const handleRoleToggle = useCallback((role: string, isEditing: boolean = false) => {
        if (isEditing) {
            // Handle editing edge roles
            return;
        }
        // Handle new edge roles
    }, []);

    const handleEdgeNameConfirm = useCallback((
        pendingConnection: Connection | null,
        edgeName: string,
        edgeRoles: string[],
        setShowEdgeNameDialog: (show: boolean) => void,
        setPendingConnection: (connection: Connection | null) => void,
        setEdgeName: (name: string) => void,
        setEdgeRoles: (roles: string[]) => void
    ) => {
        if (!pendingConnection) return;

        const newEdge: Edge = {
            id: `edge-${Date.now()}`,
            source: pendingConnection.source!,
            target: pendingConnection.target!,
            sourceHandle: pendingConnection.sourceHandle!,
            targetHandle: pendingConnection.targetHandle!,
            type: "customEdge",
            data: {
                label: edgeName,
                roles: edgeRoles,
            },
        };

        setEdges((eds: Edge[]) => addEdge(newEdge, eds));
        setShowEdgeNameDialog(false);
        setPendingConnection(null);
        setEdgeName("");
        setEdgeRoles([]);
    }, [setEdges]);

    const handleEdgeNameCancel = useCallback((
        setShowEdgeNameDialog: (show: boolean) => void,
        setPendingConnection: (connection: Connection | null) => void,
        setEdgeName: (name: string) => void,
        setEdgeRoles: (roles: string[]) => void
    ) => {
        setShowEdgeNameDialog(false);
        setPendingConnection(null);
        setEdgeName("");
        setEdgeRoles([]);
    }, []);

    return {
        isValidConnection,
        onConnect,
        handleRoleToggle,
        handleEdgeNameConfirm,
        handleEdgeNameCancel,
    };
}; 