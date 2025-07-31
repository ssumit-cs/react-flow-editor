import React from "react";
import { EdgeProps } from "reactflow";
import { getEdgePath, getEdgeCenter } from "../../shared/utils/edgeUtils";
import { EdgeArrow } from "./EdgeArrow";
import { EdgeLabel } from "./EdgeLabel";
import { EdgeConnectionPoint } from "./EdgeConnectionPoint";

interface CustomEdgeProps extends EdgeProps {
    onEditEdge?: (edge: any) => void;
    onDeleteEdge?: (edgeId: string) => void;
}

export const CustomEdgeModular: React.FC<CustomEdgeProps> = ({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    data,
    selected,
    onEditEdge,
    onDeleteEdge,
}) => {
    const { path, arrowX, arrowY, pathPoints } = getEdgePath(
        sourceX,
        sourceY,
        targetX,
        targetY,
        sourcePosition,
        targetPosition
    );

    const edgeCenter = getEdgeCenter(pathPoints, sourceX, sourceY, targetX, targetY);

    const handleLabelClick = () => {
        if (onEditEdge) {
            onEditEdge({
                id,
                sourceX,
                sourceY,
                targetX,
                targetY,
                sourcePosition,
                targetPosition,
                data,
                selected,
            });
        }
    };

    const handleDeleteClick = () => {
        if (onDeleteEdge) {
            onDeleteEdge(id);
        }
    };

    return (
        <>
            <EdgeArrow id={id} />

            {/* Edge Path with Arrow */}
            <path
                d={path}
                stroke="#1976d2"
                strokeWidth="0.8"
                fill="none"
                markerEnd={`url(#arrow-${id})`}
                style={{
                    cursor: "pointer",
                    pointerEvents: "all",
                }}
            />

            <EdgeLabel
                id={id}
                centerX={edgeCenter.x}
                centerY={edgeCenter.y}
                label={data?.label || "Connection"}
                onEdit={handleLabelClick}
                onDelete={handleDeleteClick}
            />

            {/* Connection Points for Dragging - only show source point */}
            <EdgeConnectionPoint x={sourceX} y={sourceY} />
        </>
    );
}; 