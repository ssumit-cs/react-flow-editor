import { useState, useEffect } from "react";
import { ServerNode } from "../types";

interface NodeEditData {
    name: string;
    description: string;
    roles: string[];
}

export const useSidebarState = (defaultWorkflowJson?: any) => {
    // Dialog states
    const [open, setOpen] = useState(false);
    const [showServerNodeEditDialog, setShowServerNodeEditDialog] = useState(false);
    const [showCustomNodeEditDialog, setShowCustomNodeEditDialog] = useState(false);

    // Node states
    const [serverNodes, setServerNodes] = useState<ServerNode[]>([]);
    const [customNodes, setCustomNodes] = useState<ServerNode[]>([]);
    const [loading, setLoading] = useState(false);

    // Editing states
    const [editingServerNode, setEditingServerNode] = useState<ServerNode | null>(null);
    const [editingCustomNode, setEditingCustomNode] = useState<ServerNode | null>(null);
    const [newNodeData, setNewNodeData] = useState<NodeEditData>({
        name: "",
        description: "",
        roles: [],
    });
    const [editingNodeData, setEditingNodeData] = useState<NodeEditData>({
        name: "",
        description: "",
        roles: [],
    });

    // Load server nodes on mount
    useEffect(() => {
        loadServerNodes();
    }, []);

    // Load default workflow if provided
    useEffect(() => {
        if (defaultWorkflowJson) {
            loadDefaultWorkflow(defaultWorkflowJson);
        }
    }, [defaultWorkflowJson]);

    const loadServerNodes = async () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setServerNodes([]); // Empty for now
            setLoading(false);
        }, 1000);
    };

    const loadDefaultWorkflow = (workflowJson: any) => {
        if (workflowJson.serverNodes) {
            setServerNodes(workflowJson.serverNodes);
        }
        if (workflowJson.customNodes) {
            setCustomNodes(workflowJson.customNodes);
        }
    };

    const resetNewNodeData = () => {
        setNewNodeData({
            name: "",
            description: "",
            roles: [],
        });
    };

    const resetEditingNodeData = () => {
        setEditingNodeData({
            name: "",
            description: "",
            roles: [],
        });
    };

    const handleOpen = () => setOpen(true);
    const handleClose = () => {
        setOpen(false);
        resetNewNodeData();
    };

    const handleServerNodeEdit = (node: ServerNode) => {
        setEditingServerNode(node);
        setEditingNodeData({
            name: node.name,
            description: node.description,
            roles: node.roles,
        });
        setShowServerNodeEditDialog(true);
    };

    const handleCustomNodeEdit = (node: ServerNode) => {
        setEditingCustomNode(node);
        setEditingNodeData({
            name: node.name,
            description: node.description,
            roles: node.roles,
        });
        setShowCustomNodeEditDialog(true);
    };

    const handleServerNodeEditConfirm = () => {
        if (!editingServerNode) return;

        const updatedNode: ServerNode = {
            ...editingServerNode,
            name: editingNodeData.name,
            description: editingNodeData.description,
            roles: editingNodeData.roles,
        };

        setServerNodes(prev =>
            prev.map(node =>
                node.id === editingServerNode.id ? updatedNode : node
            )
        );

        setShowServerNodeEditDialog(false);
        setEditingServerNode(null);
        resetEditingNodeData();

        return updatedNode;
    };

    const handleCustomNodeEditConfirm = () => {
        if (!editingCustomNode) return;

        const updatedNode: ServerNode = {
            ...editingCustomNode,
            name: editingNodeData.name,
            description: editingNodeData.description,
            roles: editingNodeData.roles,
        };

        setCustomNodes(prev =>
            prev.map(node =>
                node.id === editingCustomNode.id ? updatedNode : node
            )
        );

        setShowCustomNodeEditDialog(false);
        setEditingCustomNode(null);
        resetEditingNodeData();

        return updatedNode;
    };

    const handleServerNodeDelete = (nodeId: string) => {
        setServerNodes(prev => prev.filter(node => node.id !== nodeId));
    };

    const handleCustomNodeDelete = (nodeId: string) => {
        setCustomNodes(prev => prev.filter(node => node.id !== nodeId));
    };

    const handleAddCustomNode = () => {
        if (!newNodeData.name.trim()) {
            alert("Please enter a name for the state");
            return;
        }

        const customNode: ServerNode = {
            id: `custom-node-${Date.now()}`,
            type: "customState",
            name: newNodeData.name,
            description: newNodeData.description,
            roles: newNodeData.roles,
            category: "Custom"
        };

        setCustomNodes(prev => [...prev, customNode]);
        handleClose();
    };

    return {
        // States
        open,
        serverNodes,
        customNodes,
        loading,
        showServerNodeEditDialog,
        showCustomNodeEditDialog,
        newNodeData,
        editingNodeData,
        editingServerNode,
        editingCustomNode,

        // Actions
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

        // Setters
        setNewNodeData,
        setEditingNodeData,
        setShowServerNodeEditDialog,
        setShowCustomNodeEditDialog,
    };
}; 