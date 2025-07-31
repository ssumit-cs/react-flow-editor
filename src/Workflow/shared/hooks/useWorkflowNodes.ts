import { useCallback } from "react";
import { Node, Edge } from "reactflow";
import { ContextMenuState, EditingNodeData } from "../types";

export const useWorkflowNodes = (
    nodes: Node[],
    setNodes: (nodes: Node[]) => void,
    edges: Edge[],
    setEdges: (edges: Edge[]) => void,
    setShowNodeEditDialog: (show: boolean) => void,
    setEditingNode: (node: Node | null) => void,
    setEditingNodeData: (data: EditingNodeData) => void,
    setContextMenu: (menu: ContextMenuState | null) => void
) => {
    const handleNodeEdit = useCallback((node: Node) => {
        setEditingNode(node);
        setEditingNodeData({
            name: node.data?.name || "",
            description: node.data?.description || "",
            roles: node.data?.roles || [],
        });
        setShowNodeEditDialog(true);
    }, [setEditingNode, setEditingNodeData, setShowNodeEditDialog]);

    const handleNodeDelete = useCallback((nodeId: string) => {
        // Remove the node
        setNodes(nodes.filter((node) => node.id !== nodeId));
        // Remove all edges connected to this node
        setEdges(edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
    }, [nodes, setNodes, edges, setEdges]);

    const handleNodeEditConfirm = useCallback((
        editingNode: Node | null,
        editingNodeData: EditingNodeData,
        setShowNodeEditDialog: (show: boolean) => void,
        setEditingNode: (node: Node | null) => void,
        setEditingNodeData: (data: EditingNodeData) => void
    ) => {
        if (!editingNode) return;

        setNodes(nodes.map((node) =>
            node.id === editingNode.id
                ? {
                    ...node,
                    data: {
                        ...node.data,
                        name: editingNodeData.name,
                        description: editingNodeData.description,
                        roles: editingNodeData.roles,
                    },
                }
                : node
        ));

        setShowNodeEditDialog(false);
        setEditingNode(null);
        setEditingNodeData({
            name: "",
            description: "",
            roles: [],
        });
    }, [nodes, setNodes]);

    const handleNodeEditCancel = useCallback((
        setShowNodeEditDialog: (show: boolean) => void,
        setEditingNode: (node: Node | null) => void,
        setEditingNodeData: (data: EditingNodeData) => void
    ) => {
        setShowNodeEditDialog(false);
        setEditingNode(null);
        setEditingNodeData({
            name: "",
            description: "",
            roles: [],
        });
    }, []);

    const handleNodeRoleToggle = useCallback((
        role: string,
        editingNodeData: EditingNodeData,
        setEditingNodeData: (data: EditingNodeData) => void
    ) => {
        const newRoles = editingNodeData.roles.includes(role)
            ? editingNodeData.roles.filter((r) => r !== role)
            : [...editingNodeData.roles, role];

        setEditingNodeData({
            ...editingNodeData,
            roles: newRoles,
        });
    }, []);

    const handleNodeContextMenu = useCallback((
        event: React.MouseEvent,
        nodeId: string,
        setContextMenu: (menu: ContextMenuState | null) => void
    ) => {
        event.preventDefault();
        setContextMenu({
            mouseX: event.clientX,
            mouseY: event.clientY,
            nodeId,
        });
    }, []);

    const handleContextMenuClose = useCallback((
        setContextMenu: (menu: ContextMenuState | null) => void
    ) => {
        setContextMenu(null);
    }, []);

    const handleContextMenuAction = useCallback((
        action: 'edit' | 'delete',
        contextMenu: ContextMenuState | null,
        handleNodeEdit: (node: Node) => void,
        handleNodeDelete: (nodeId: string) => void,
        handleContextMenuClose: () => void,
        nodes: Node[]
    ) => {
        if (!contextMenu?.nodeId) return;

        const node = nodes.find(n => n.id === contextMenu.nodeId);
        if (!node) return;

        if (action === 'edit') {
            handleNodeEdit(node);
        } else if (action === 'delete') {
            handleNodeDelete(contextMenu.nodeId);
        }

        handleContextMenuClose();
    }, []);

    return {
        handleNodeEdit,
        handleNodeDelete,
        handleNodeEditConfirm,
        handleNodeEditCancel,
        handleNodeRoleToggle,
        handleNodeContextMenu,
        handleContextMenuClose,
        handleContextMenuAction,
    };
}; 