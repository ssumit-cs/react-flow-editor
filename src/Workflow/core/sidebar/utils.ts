interface GenericNode {
    id?: string;
    name: string;
    description: string;
    roles: string[];
    category: string;
    isTemplate?: boolean;
}


export interface NodeData {
    id?: string;
    name: string;
    description: string;
    roles: string[];
    [key: string]: any;
}


export const handleDragStart = (e: React.DragEvent, node: any) => {
    console.log("handleDragStart", JSON.stringify(node));
    e.dataTransfer.setData("application/reactflow", JSON.stringify({
        type: "defaultNode", // Use the correct node type
        data: {
            name: node.data.name,
            description: node.data.description,
            roles: node.data.roles,
        }
    }));
    e.dataTransfer.effectAllowed = "move";
};

export const convertNodesToSidebarFormat = (nodes: any[]) => {
    return nodes
        .map(node => ({
            id: node.id,
            name: node.data?.name || "Unnamed State",
            description: node.data?.description || "",
            roles: node.data?.roles || []
        }));
}; 