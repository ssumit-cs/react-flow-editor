import { Node, Edge } from "reactflow";

// Sample initial nodes for testing
export const initialNodes: Node[] = [];
export const initialEdges: Edge[] = [];

// Optional default JSON for preview (can be passed as prop)
export const defaultWorkflowJson = {
  nodes: [],
  edges: [],
  metadata: {
    savedAt: new Date().toISOString(),
    totalNodes: 0,
    totalEdges: 0
  }
}; 