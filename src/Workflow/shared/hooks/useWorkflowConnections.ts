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
        console.log('Validating connection:', connection);

        // Check if connection has required properties
        if (!connection.source || !connection.target || !connection.sourceHandle || !connection.targetHandle) {
            console.log('Connection missing required properties');
            return false;
        }

        // Prevent self-connection
        if (connection.source === connection.target) {
            console.log('Self-connection not allowed');
            return false;
        }

        // Allow connections between any handles
        // This enables bottom-to-top, top-to-bottom, left-to-right, etc.
        console.log('Connection is valid');
        return true;
    }, []);

    const onConnect = useCallback(
        (connection: Connection) => {
            console.log('Connection attempt:', connection);

            try {
                // Validate the connection
                if (!isValidConnection(connection)) {
                    console.log('Connection invalid');
                    return;
                }

                console.log('Creating edge...');
                // Create edge immediately for testing
                const newEdge: Edge = {
                    id: `edge-${Date.now()}`,
                    source: connection.source!,
                    target: connection.target!,
                    sourceHandle: connection.sourceHandle!,
                    targetHandle: connection.targetHandle!,
                    type: "customEdge",
                    data: {
                        label: "Connection",
                        roles: [],
                    },
                };

                console.log('New edge:', newEdge);
                setEdges((eds: Edge[]) => {
                    try {
                        const updatedEdges = addEdge(newEdge, eds);
                        console.log('Updated edges:', updatedEdges);
                        return updatedEdges;
                    } catch (error) {
                        console.error('Error adding edge:', error);
                        return eds;
                    }
                });

                // Comment out dialog for now
                // setPendingConnection(connection);
                // setShowEdgeNameDialog(true);
            } catch (error) {
                console.error('Error in onConnect:', error);
            }
        },
        [isValidConnection, setEdges]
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