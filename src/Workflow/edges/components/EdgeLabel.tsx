import React, { useState } from "react";
import { Chip, IconButton, Tooltip } from "@mui/material";
import { Delete } from "@mui/icons-material";
import { EdgeLabelRenderer } from "reactflow";

interface EdgeLabelProps {
  id: string;
  centerX: number;
  centerY: number;
  label: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const EdgeLabel: React.FC<EdgeLabelProps> = ({
  id,
  centerX,
  centerY,
  label,
  onEdit,
  onDelete,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete();
    }
  };

  return (
    <EdgeLabelRenderer>
      <div
        style={{
          position: "absolute",
          transform: `translate(-50%, -50%) translate(${centerX}px,${centerY}px)`,
          zIndex: 1000,
          pointerEvents: "all",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Chip
          label={
            <div className="edge-chip-content">
              <span className="edge-chip-text">
                {label || "Connection"}
              </span>
              {isHovered && onDelete && (
                <Tooltip title="Delete edge" arrow>
                  <IconButton
                    size="small"
                    onClick={handleDeleteClick}
                    className="edge-delete-button"
                  >
                    <Delete sx={{ fontSize: 12 }} />
                  </IconButton>
                </Tooltip>
              )}
            </div>
          }
          onClick={onEdit}
          size="small"
          className="edge-chip"
        />
      </div>
    </EdgeLabelRenderer>
  );
}; 