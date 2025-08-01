import React, { useState, useMemo } from "react";
import { Box, Typography } from "@mui/material";
import { Handle, Position } from "reactflow";

interface BaseNodeProps {
  title: string;
  nodeColor: string;
  selected: boolean;
  description?: string;
  roles?: string[];
  category?: string;
  onDelete: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
}

export const BaseNode: React.FC<BaseNodeProps> = ({
  title,
  nodeColor,
  selected,
  description,
  roles,
  category,
  onDelete,
  children
}) => {
  const [isHovered, setIsHovered] = useState(false);



  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(e);
  };

  // Dynamic handle generation based on node dimensions
  const baseHandleStyle = {
    border: "2px solid white",
    width: "8px",
    height: "8px",
    opacity: isHovered || selected ? 1 : 0,
    transition: "opacity 0.3s ease",
    cursor: "crosshair",
  };

  // Different colors for source and target handles
  const sourceHandleStyle = {
    ...baseHandleStyle,
    background: "#4CAF50", // Green for source handles
  };

  const targetHandleStyle = {
    ...baseHandleStyle,
    background: "#2196F3", // Blue for target handles
  };

  // Generate handles dynamically for each side
  const generateHandles = useMemo(() => {
    const handles = [];
    const handleCount = 20; // 20 handles per side = 80 total

    // Determine which handles to show based on state
    const showSourceHandles = isHovered && !selected; // Show source on hover (but not when selected)
    const showTargetHandles = selected; // Show target when selected (connection mode)

    // Debug logging
    console.log('Handle visibility:', { isHovered, selected, showSourceHandles, showTargetHandles });

    // Top handles
    for (let i = 0; i < handleCount; i++) {
      const isSource = i % 2 === 1; // Odd indices are source handles
      const shouldShow = (isSource && showSourceHandles) || (!isSource && showTargetHandles);

      if (shouldShow) {
        const percentage = (i / (handleCount - 1)) * 100;
        const handleStyle = isSource ? sourceHandleStyle : targetHandleStyle;
        handles.push(
          <Handle
            key={`top-${i}`}
            type={isSource ? "source" : "target"}
            position={Position.Top}
            id={`top-${i}`}
            style={{
              ...handleStyle,
              top: -4,
              left: `${percentage}%`,
              transform: "translateX(-50%)",
            }}
          />
        );
      }
    }

    // Bottom handles
    for (let i = 0; i < handleCount; i++) {
      const isSource = i % 2 === 1; // Odd indices are source handles
      const shouldShow = (isSource && showSourceHandles) || (!isSource && showTargetHandles);

      if (shouldShow) {
        const percentage = (i / (handleCount - 1)) * 100;
        const handleStyle = isSource ? sourceHandleStyle : targetHandleStyle;
        handles.push(
          <Handle
            key={`bottom-${i}`}
            type={isSource ? "source" : "target"}
            position={Position.Bottom}
            id={`bottom-${i}`}
            style={{
              ...handleStyle,
              bottom: -4,
              left: `${percentage}%`,
              transform: "translateX(-50%)",
            }}
          />
        );
      }
    }

    // Left handles
    for (let i = 0; i < handleCount; i++) {
      const isSource = i % 2 === 1; // Odd indices are source handles
      const shouldShow = (isSource && showSourceHandles) || (!isSource && showTargetHandles);

      if (shouldShow) {
        const percentage = (i / (handleCount - 1)) * 100;
        const handleStyle = isSource ? sourceHandleStyle : targetHandleStyle;
        handles.push(
          <Handle
            key={`left-${i}`}
            type={isSource ? "source" : "target"}
            position={Position.Left}
            id={`left-${i}`}
            style={{
              ...handleStyle,
              left: -4,
              top: `${percentage}%`,
              transform: "translateY(-50%)",
            }}
          />
        );
      }
    }

    // Right handles
    for (let i = 0; i < handleCount; i++) {
      const isSource = i % 2 === 1; // Odd indices are source handles
      const shouldShow = (isSource && showSourceHandles) || (!isSource && showTargetHandles);

      if (shouldShow) {
        const percentage = (i / (handleCount - 1)) * 100;
        const handleStyle = isSource ? sourceHandleStyle : targetHandleStyle;
        const handleId = `right-${i}`;
        const handleType = isSource ? "source" : "target";

        console.log(`Creating handle: ${handleId}, type: ${handleType}, isSource: ${isSource}`);

        handles.push(
          <Handle
            key={handleId}
            type={handleType}
            position={Position.Right}
            id={handleId}
            style={{
              ...handleStyle,
              right: -4,
              top: `${percentage}%`,
              transform: "translateY(-50%)",
            }}
          />
        );
      }
    }

    console.log('Generated handles count:', handles.length);
    return handles;
  }, [sourceHandleStyle, targetHandleStyle, isHovered, selected]);

  return (
    <Box
      sx={{
        minWidth: 120,
        maxWidth: 180,
        minHeight: 32,
        bgcolor: "white",
        border: "1px solid",
        borderColor: selected ? "primary.main" : "#ddd",
        borderRadius: 1,
        p: 1.5,
        boxShadow: selected ? 2 : 1,
        position: "relative",
        "&:hover": {
          boxShadow: 3,
        },
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Dynamic handles around the perimeter */}
      {generateHandles}

      {/* Simple node name only */}
      <Box sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "32px"
      }}>
        <Typography
          variant="subtitle2"
          sx={{
            fontWeight: 600,
            color: nodeColor,
            fontSize: "0.85rem",
            textAlign: "center",
            lineHeight: 1.2,
          }}
        >
          {title}
        </Typography>
      </Box>

      {/* Delete button - only visible on hover or selection */}
      <Box
        onClick={handleDeleteClick}
        sx={{
          position: "absolute",
          top: 3,
          right: 3,
          width: 16,
          height: 16,
          borderRadius: "50%",
          bgcolor: "error.main",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "10px",
          cursor: "pointer",
          opacity: 0,
          transition: "opacity 0.2s ease",
          "&:hover": {
            bgcolor: "error.dark",
          },
          // Show on hover or selection
          "&:hover, .react-flow__node:hover &, .react-flow__node.selected &": {
            opacity: 1,
          },
        }}
      >
        ×
      </Box>
    </Box>
  );
}; 