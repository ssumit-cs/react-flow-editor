import { useCallback } from "react";
import { Node, useReactFlow } from "reactflow";

export const useWorkflowDragDrop = (
    setNodes: (nodes: Node[] | ((nodes: Node[]) => Node[])) => void,
    handleNodeDelete: (nodeId: string) => void
) => {
    const { screenToFlowPosition } = useReactFlow();

    const onDragOver = useCallback((event: React.DragEvent) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback(
        (event: React.DragEvent) => {
            event.preventDefault();

            const data = event.dataTransfer.getData('application/reactflow');

            if (typeof data === 'undefined') {
                return;
            }

            try {
                const { type, data: nodeData } = JSON.parse(data);
                const position = screenToFlowPosition({
                    x: event.clientX,
                    y: event.clientY,
                });

                const newNode: Node = {
                    id: `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                    type,
                    position,
                    data: {
                        name: nodeData.name,
                        description: nodeData.description,
                        roles: nodeData.roles || [],
                        category: nodeData.category,
                        type: nodeData.type,
                        isTemplate: false, // Always false for workflow nodes
                        onDelete: (e: React.MouseEvent, id: string) => {
                            e.stopPropagation();
                            handleNodeDelete(id);
                        },
                        ...nodeData
                    },
                };

                setNodes((nds: Node[]) => nds.concat(newNode));
            } catch (error) {
                console.error('Error parsing dropped data:', error);
            }
        },
        [screenToFlowPosition, setNodes, handleNodeDelete]
    );

    const onNodeDragStop = useCallback((
        event: React.MouseEvent,
        node: Node,
        setNodes: (nodes: Node[]) => void,
        nodes: Node[]
    ) => {
        const snappedX = Math.round(node.position.x / 15) * 15;
        const snappedY = Math.round(node.position.y / 15) * 15;
        setNodes(
            nodes.map(n =>
                n.id === node.id
                    ? { ...n, position: { x: snappedX, y: snappedY } }
                    : n
            )
        );
    }, []);

    return {
        onDragOver,
        onDrop,
        onNodeDragStop,
    };
}; 