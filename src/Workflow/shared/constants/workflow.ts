import { Node, Edge } from "reactflow";

// Empty initial state - workflow starts clean
export const initialNodes: Node[] = [];
export const initialEdges: Edge[] = [];

// Optional default JSON for preview (can be passed as prop)
export const defaultWorkflowJson = {
  nodes: [],
  edges: [],
  serverNodes: [],
  customNodes: [],
  metadata: {
    savedAt: new Date().toISOString(),
    totalNodes: 0,
    totalEdges: 0,
    totalServerNodes: 0,
    totalCustomNodes: 0,
  }
}; 