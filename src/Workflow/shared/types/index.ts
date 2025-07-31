import { Node, Edge } from "reactflow";

export interface WorkflowInstanceProps {
    instanceId: string;
    initialNodesData?: Node[];
    initialEdgesData?: Edge[];
    defaultWorkflowJson?: any;
}

export interface WorkflowManagerProps {
    instanceId: string;
    defaultWorkflowJson?: any;
}

export interface NodeData {
    name?: string;
    description?: string;
    roles?: string[];
    category?: string;
    isServerNode?: boolean;
    serverNodeId?: string;
    [key: string]: any;
}

export interface ServerNode {
    id: string;
    type: string;
    name: string;
    description: string;
    roles: string[];
    category: string;
}

export interface ContextMenuState {
    mouseX: number;
    mouseY: number;
    nodeId: string | null;
}

export interface EditingNodeData {
    name: string;
    description: string;
    roles: string[];
}

export interface WorkflowState {
    nodes: Node[];
    edges: Edge[];
    serverNodes: ServerNode[];
    customNodes: ServerNode[];
}

export interface WorkflowExportData {
    instanceId: string;
    nodes: Node[];
    edges: Edge[];
    serverNodes: ServerNode[];
    customNodes: ServerNode[];
    metadata: {
        savedAt: string;
        totalNodes: number;
        totalEdges: number;
        totalServerNodes: number;
        totalCustomNodes: number;
        connectionMode: string;
    };
} 