import { Node, Edge } from "reactflow";
import { ServerNode } from "../types";

export const createNewNode = (
    type: string,
    position: { x: number; y: number },
    data: any
): Node => {
    return {
        id: `node-${Date.now()}`,
        type,
        position,
        data: {
            name: data.name || "",
            description: data.description || "",
            roles: data.roles || [],
            category: data.category || "Custom",
            isServerNode: data.isServerNode || false,
            serverNodeId: data.serverNodeId || null,
            ...data
        },
    };
};

export const updateNodeData = (
    node: Node,
    updates: Partial<Node['data']>
): Node => {
    return {
        ...node,
        data: {
            ...node.data,
            ...updates,
        },
    };
};

export const filterNodesByServerId = (
    nodes: Node[],
    serverNodeId: string
): Node[] => {
    return nodes.filter(node => 
        node.data?.serverNodeId === serverNodeId ||
        (node.data?.isServerNode && node.data?.serverNodeId === serverNodeId)
    );
};

export const updateNodesByServerNode = (
    nodes: Node[],
    serverNode: ServerNode,
    setNodes: (nodes: Node[]) => void
) => {
    const updatedNodes = nodes.map(node => {
        if (node.data?.serverNodeId === serverNode.id) {
            return {
                ...node,
                data: {
                    ...node.data,
                    name: serverNode.name,
                    description: serverNode.description,
                    roles: serverNode.roles,
                    category: serverNode.category,
                }
            };
        }
        return node;
    });
    setNodes(updatedNodes);
};

export const removeNodesByServerId = (
    nodes: Node[],
    serverNodeId: string,
    setNodes: (nodes: Node[]) => void
) => {
    const filteredNodes = nodes.filter(node => node.data?.serverNodeId !== serverNodeId);
    setNodes(filteredNodes);
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            document.body.removeChild(textArea);
            return true;
        } catch (fallbackErr) {
            document.body.removeChild(textArea);
            return false;
        }
    }
};

export const generateWorkflowExport = (
    instanceId: string,
    nodes: Node[],
    edges: Edge[],
    serverNodes: ServerNode[],
    customNodes: ServerNode[],
    connectionMode: string
) => {
    return {
        instanceId,
        nodes,
        edges,
        serverNodes,
        customNodes,
        metadata: {
            savedAt: new Date().toISOString(),
            totalNodes: nodes.length,
            totalEdges: edges.length,
            totalServerNodes: serverNodes.length,
            totalCustomNodes: customNodes.length,
            connectionMode,
        }
    };
}; 