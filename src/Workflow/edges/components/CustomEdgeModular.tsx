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
    // Simple straight line for testing
    const path = `M ${sourceX} ${sourceY} L ${targetX} ${targetY}`;
    const centerX = (sourceX + targetX) / 2;
    const centerY = (sourceY + targetY) / 2;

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
            {/* Simple Edge Path */}
            <path
                d={path}
                stroke="#1976d2"
                strokeWidth="2"
                fill="none"
                style={{
                    cursor: "pointer",
                    pointerEvents: "all",
                }}
            />

            {/* Simple Label */}
            <text
                x={centerX}
                y={centerY}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#1976d2"
                fontSize="12"
                style={{ pointerEvents: "none" }}
            >
                {data?.label || "Connection"}
            </text>
        </>
    );
}; 