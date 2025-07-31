import React from "react";
import { EdgeLabelRenderer } from "reactflow";

interface EdgeConnectionPointProps {
  x: number;
  y: number;
}

export const EdgeConnectionPoint: React.FC<EdgeConnectionPointProps> = ({ x, y }) => {
  return (
    <EdgeLabelRenderer>
      <div
        style={{
          position: "absolute",
          transform: `translate(-50%, -50%) translate(${x}px,${y}px)`,
          zIndex: 2000,
          pointerEvents: "all",
        }}
      >
        <div
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: "#1976d2",
            border: "2px solid white",
            cursor: "grab",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          }}
        />
      </div>
    </EdgeLabelRenderer>
  );
}; 