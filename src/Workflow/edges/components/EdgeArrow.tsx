import React from "react";

interface EdgeArrowProps {
  id: string;
}

export const EdgeArrow: React.FC<EdgeArrowProps> = ({ id }) => {
  return (
    <defs>
      <marker
        id={`arrow-${id}`}
        markerWidth="12"
        markerHeight="12"
        refX="10"
        refY="4"
        orient="auto"
        markerUnits="strokeWidth"
      >
        <path
          d="M0,0 L0,8 L10,4 z"
          fill="#1976d2"
          stroke="#1976d2"
          strokeWidth="1"
        />
      </marker>
    </defs>
  );
}; 