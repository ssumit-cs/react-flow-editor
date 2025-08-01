import { DefaultNode } from "../../nodes/components";
import { CustomEdge } from "../../edges/components";

export const nodeTypes = {
    defaultNode: DefaultNode,
};

export const roleOptions = [
    "Admin",
    "User",
    "Manager",
    "Developer",
    "Analyst",
    "Viewer",
    "Editor",
    "Approver",
    "Validator",
    "Processor",
];

export const edgeTypes = {
    customEdge: CustomEdge,
};

// Re-export workflow constants
export * from './workflow'; 