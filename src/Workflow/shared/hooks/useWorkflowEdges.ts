import { useCallback } from "react";
import { Edge } from "reactflow";

export const useWorkflowEdges = (
    edges: Edge[],
    setEdges: (edges: Edge[]) => void,
    setShowEdgeEditDialog: (show: boolean) => void,
    setEditingEdge: (edge: Edge | null) => void,
    setEditingEdgeName: (name: string) => void,
    setEditingEdgeRoles: (roles: string[]) => void
) => {
    const handleEditEdge = useCallback((edge: Edge) => {
        setEditingEdge(edge);
        setEditingEdgeName(edge.data?.label || "");
        setEditingEdgeRoles(edge.data?.roles || []);
        setShowEdgeEditDialog(true);
    }, [setEditingEdge, setEditingEdgeName, setEditingEdgeRoles, setShowEdgeEditDialog]);

    const handleDeleteEdge = useCallback((edgeId: string) => {
        setEdges(edges.filter((edge) => edge.id !== edgeId));
    }, [edges, setEdges]);

    const handleEdgeEditConfirm = useCallback((
        editingEdge: Edge | null,
        editingEdgeName: string,
        editingEdgeRoles: string[],
        setShowEdgeEditDialog: (show: boolean) => void,
        setEditingEdge: (edge: Edge | null) => void,
        setEditingEdgeName: (name: string) => void,
        setEditingEdgeRoles: (roles: string[]) => void
    ) => {
        if (!editingEdge) return;

        setEdges(edges.map((edge) =>
            edge.id === editingEdge.id
                ? {
                    ...edge,
                    data: {
                        ...edge.data,
                        label: editingEdgeName,
                        roles: editingEdgeRoles,
                    },
                }
                : edge
        ));

        setShowEdgeEditDialog(false);
        setEditingEdge(null);
        setEditingEdgeName("");
        setEditingEdgeRoles([]);
    }, [edges, setEdges]);

    const handleEdgeEditCancel = useCallback((
        setShowEdgeEditDialog: (show: boolean) => void,
        setEditingEdge: (edge: Edge | null) => void,
        setEditingEdgeName: (name: string) => void,
        setEditingEdgeRoles: (roles: string[]) => void
    ) => {
        setShowEdgeEditDialog(false);
        setEditingEdge(null);
        setEditingEdgeName("");
        setEditingEdgeRoles([]);
    }, []);

    return {
        handleEditEdge,
        handleDeleteEdge,
        handleEdgeEditConfirm,
        handleEdgeEditCancel,
    };
}; 