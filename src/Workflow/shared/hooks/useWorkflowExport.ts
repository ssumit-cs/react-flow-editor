import { useCallback } from "react";
import { Node, Edge } from "reactflow";
import { WorkflowExportData } from "../types";

export const useWorkflowExport = (
    instanceId: string,
    nodes: Node[],
    edges: Edge[],
    connectionMode: string
) => {
    const handleSaveWorkflow = useCallback(async (workflowData?: any) => {
        const finalWorkflowData: WorkflowExportData = workflowData || {
            instanceId,
            nodes: nodes || [],
            edges: edges || [],
            metadata: {
                savedAt: new Date().toISOString(),
                totalNodes: (nodes && nodes.length) || 0,
                totalEdges: (edges && edges.length) || 0,
                connectionMode: connectionMode || "loose",
            }
        };

        console.log(`=== WORKFLOW EXPORTED (${instanceId || 'Unknown'}) ===`);
        console.log("Workflow Data:", finalWorkflowData);

        // Clean the data to remove circular references
        const cleanWorkflowData = {
            instanceId: finalWorkflowData.instanceId,
            nodes: finalWorkflowData.nodes?.map(node => ({
                id: node.id,
                type: node.type,
                position: node.position,
                data: {
                    name: node.data?.name,
                    description: node.data?.description,
                    roles: node.data?.roles,
                    category: node.data?.category,
                    type: node.data?.type
                }
            })) || [],
            edges: finalWorkflowData.edges?.map(edge => ({
                id: edge.id,
                source: edge.source,
                target: edge.target,
                type: edge.type,
                data: edge.data
            })) || [],
            metadata: finalWorkflowData.metadata
        };

        let jsonString;
        try {
            jsonString = JSON.stringify(cleanWorkflowData, null, 2);
            console.log("JSON String:", jsonString);
        } catch (error) {
            console.error("Error stringifying workflow data:", error);
            jsonString = JSON.stringify({
                error: "Failed to stringify workflow data",
                instanceId: instanceId || 'Unknown',
                timestamp: new Date().toISOString()
            }, null, 2);
        }

    }, [instanceId, nodes, edges, connectionMode]);

    return {
        handleSaveWorkflow,
    };
}; 