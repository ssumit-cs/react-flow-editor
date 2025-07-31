import { useCallback } from "react";
import { Node, Edge } from "reactflow";
import { WorkflowExportData } from "../types";
import { copyToClipboard } from "../utils/workflowUtils";

export const useWorkflowExport = (
    instanceId: string,
    nodes: Node[],
    edges: Edge[],
    connectionMode: string,
    setShowAlert: (show: boolean) => void,
    setAlertMessage: (message: string) => void
) => {
    const handleSaveWorkflow = useCallback(async (workflowData?: any) => {
        const finalWorkflowData: WorkflowExportData = workflowData || {
            instanceId,
            nodes: nodes,
            edges: edges,
            serverNodes: [],
            customNodes: [],
            metadata: {
                savedAt: new Date().toISOString(),
                totalNodes: nodes.length,
                totalEdges: edges.length,
                totalServerNodes: 0,
                totalCustomNodes: 0,
                connectionMode: connectionMode,
            }
        };

        // Create a detailed response message
        const responseMessage = `✅ Workflow Saved Successfully!

📊 Summary:
• Instance ID: ${instanceId}
• Total Nodes: ${finalWorkflowData.metadata.totalNodes}
• Total Edges: ${finalWorkflowData.metadata.totalEdges}
• Connection Mode: ${finalWorkflowData.metadata.connectionMode}
• Saved At: ${new Date(finalWorkflowData.metadata.savedAt).toLocaleString()}

📄 Complete JSON Response:
${JSON.stringify(finalWorkflowData, null, 2)}

💡 JSON data has been copied to clipboard automatically!`;

        console.log(`=== WORKFLOW EXPORTED (${instanceId}) ===`);
        console.log("Workflow Data:", finalWorkflowData);
        console.log("JSON String:", JSON.stringify(finalWorkflowData, null, 2));
        console.log("======================");

        // Copy JSON to clipboard
        const jsonString = JSON.stringify(finalWorkflowData, null, 2);
        const copySuccess = await copyToClipboard(jsonString);

        if (!copySuccess) {
            // If copy failed, add manual copy instructions
            const manualCopyMessage = responseMessage + "\n\n⚠️ Auto-copy failed. Please manually copy the JSON above.";
            setAlertMessage(manualCopyMessage);
        } else {
            setAlertMessage(responseMessage);
        }

        setShowAlert(true);
    }, [instanceId, nodes, edges, connectionMode, setShowAlert, setAlertMessage]);

    return {
        handleSaveWorkflow,
    };
}; 