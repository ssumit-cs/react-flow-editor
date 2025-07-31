import { ServerNode } from "../types";

export const getNodeTypeLabel = (type: string): string => {
    const typeMap: { [key: string]: string } = {
        paymentInit: "Payment Init",
        paymentCountry: "Payment Country",
        paymentProvider: "Payment Provider",
        validation: "Validation",
        processing: "Processing",
        customState: "Custom State"
    };
    return typeMap[type] || type;
};

export const handleDragStart = (e: React.DragEvent, node: ServerNode) => {
    e.dataTransfer.setData("application/reactflow", JSON.stringify({
        type: node.type,
        data: {
            name: node.name,
            description: node.description,
            roles: node.roles,
            category: node.category,
            isServerNode: node.category !== "Custom",
            serverNodeId: node.id
        }
    }));
    e.dataTransfer.effectAllowed = "move";
};

export const generateWorkflowData = (nodes: any[], serverNodes: ServerNode[], customNodes: ServerNode[]) => {
    return {
        nodes: nodes,
        serverNodes: serverNodes,
        customNodes: customNodes,
        metadata: {
            savedAt: new Date().toISOString(),
            totalNodes: nodes.length,
            totalServerNodes: serverNodes.length,
            totalCustomNodes: customNodes.length,
        }
    };
}; 