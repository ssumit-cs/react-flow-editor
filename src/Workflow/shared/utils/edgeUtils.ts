export interface PathPoint {
  x: number;
  y: number;
}

export interface EdgePathResult {
  path: string;
  arrowX: number;
  arrowY: number;
  pathPoints: PathPoint[];
}

export const getEdgePath = (
  sourceX: number,
  sourceY: number,
  targetX: number,
  targetY: number,
  sourcePosition: string,
  targetPosition: string
): EdgePathResult => {
  const offset = 2; // Distance from node edge for floating arrow positioning

  let path = "";
  let arrowX = targetX;
  let arrowY = targetY;
  let pathPoints: PathPoint[] = [];

  // Helper function to get the correct floating arrow position based on target position
  const getFloatingArrowPosition = (targetPos: string, x: number, y: number) => {
    switch (targetPos) {
      case "left":
        return { x: x + offset, y };
      case "right":
        return { x: x - offset, y };
      case "top":
        return { x, y: y + offset };
      case "bottom":
        return { x, y: y - offset };
      default:
        return { x, y };
    }
  };

  // Helper function to create floating arrow path
  const createFloatingArrowPath = (sourceX: number, sourceY: number, targetX: number, targetY: number, targetPos: string) => {
    const arrowPos = getFloatingArrowPosition(targetPos, targetX, targetY);

    // Create a path that ends with a floating arrow pointing toward the target
    let path = "";
    let pathPoints: PathPoint[] = [];

    if (sourcePosition === "right" && targetPosition === "left") {
      // Horizontal connection: right to left with floating arrow
      const midX = (sourceX + targetX) / 2;
      path = `M ${sourceX} ${sourceY} L ${midX} ${sourceY} L ${midX} ${targetY} L ${arrowPos.x} ${arrowPos.y}`;
      pathPoints = [
        { x: sourceX, y: sourceY },
        { x: midX, y: sourceY },
        { x: midX, y: targetY },
        { x: arrowPos.x, y: arrowPos.y }
      ];
    } else if (sourcePosition === "left" && targetPosition === "right") {
      // Horizontal connection: left to right with floating arrow
      const midX = (sourceX + targetX) / 2;
      path = `M ${sourceX} ${sourceY} L ${midX} ${sourceY} L ${midX} ${targetY} L ${arrowPos.x} ${arrowPos.y}`;
      pathPoints = [
        { x: sourceX, y: sourceY },
        { x: midX, y: sourceY },
        { x: midX, y: targetY },
        { x: arrowPos.x, y: arrowPos.y }
      ];
    } else if (sourcePosition === "bottom" && targetPosition === "top") {
      // Vertical connection: bottom to top with floating arrow
      const midY = (sourceY + targetY) / 2;
      path = `M ${sourceX} ${sourceY} L ${sourceX} ${midY} L ${targetX} ${midY} L ${arrowPos.x} ${arrowPos.y}`;
      pathPoints = [
        { x: sourceX, y: sourceY },
        { x: sourceX, y: midY },
        { x: targetX, y: midY },
        { x: arrowPos.x, y: arrowPos.y }
      ];
    } else if (sourcePosition === "top" && targetPosition === "bottom") {
      // Vertical connection: top to bottom with floating arrow
      const midY = (sourceY + targetY) / 2;
      path = `M ${sourceX} ${sourceY} L ${sourceX} ${midY} L ${targetX} ${midY} L ${arrowPos.x} ${arrowPos.y}`;
      pathPoints = [
        { x: sourceX, y: sourceY },
        { x: sourceX, y: midY },
        { x: targetX, y: midY },
        { x: arrowPos.x, y: arrowPos.y }
      ];
    } else if (sourcePosition === "right" && targetPosition === "top") {
      // Right to top with floating arrow
      const midX = sourceX + (targetX - sourceX) / 2;
      path = `M ${sourceX} ${sourceY} L ${midX} ${sourceY} L ${midX} ${arrowPos.y} L ${arrowPos.x} ${arrowPos.y}`;
      pathPoints = [
        { x: sourceX, y: sourceY },
        { x: midX, y: sourceY },
        { x: midX, y: arrowPos.y },
        { x: arrowPos.x, y: arrowPos.y }
      ];
    } else if (sourcePosition === "right" && targetPosition === "bottom") {
      // Right to bottom with floating arrow
      const midX = sourceX + (targetX - sourceX) / 2;
      path = `M ${sourceX} ${sourceY} L ${midX} ${sourceY} L ${midX} ${arrowPos.y} L ${arrowPos.x} ${arrowPos.y}`;
      pathPoints = [
        { x: sourceX, y: sourceY },
        { x: midX, y: sourceY },
        { x: midX, y: arrowPos.y },
        { x: arrowPos.x, y: arrowPos.y }
      ];
    } else if (sourcePosition === "left" && targetPosition === "top") {
      // Left to top with floating arrow
      const midX = sourceX + (targetX - sourceX) / 2;
      path = `M ${sourceX} ${sourceY} L ${midX} ${sourceY} L ${midX} ${arrowPos.y} L ${arrowPos.x} ${arrowPos.y}`;
      pathPoints = [
        { x: sourceX, y: sourceY },
        { x: midX, y: sourceY },
        { x: midX, y: arrowPos.y },
        { x: arrowPos.x, y: arrowPos.y }
      ];
    } else if (sourcePosition === "left" && targetPosition === "bottom") {
      // Left to bottom with floating arrow
      const midX = sourceX + (targetX - sourceX) / 2;
      path = `M ${sourceX} ${sourceY} L ${midX} ${sourceY} L ${midX} ${arrowPos.y} L ${arrowPos.x} ${arrowPos.y}`;
      pathPoints = [
        { x: sourceX, y: sourceY },
        { x: midX, y: sourceY },
        { x: midX, y: arrowPos.y },
        { x: arrowPos.x, y: arrowPos.y }
      ];
    } else if (sourcePosition === "top" && targetPosition === "left") {
      // Top to left with floating arrow
      const midY = sourceY + (targetY - sourceY) / 2;
      path = `M ${sourceX} ${sourceY} L ${sourceX} ${midY} L ${arrowPos.x} ${midY} L ${arrowPos.x} ${arrowPos.y}`;
      pathPoints = [
        { x: sourceX, y: sourceY },
        { x: sourceX, y: midY },
        { x: arrowPos.x, y: midY },
        { x: arrowPos.x, y: arrowPos.y }
      ];
    } else if (sourcePosition === "top" && targetPosition === "right") {
      // Top to right with floating arrow
      const midY = sourceY + (targetY - sourceY) / 2;
      path = `M ${sourceX} ${sourceY} L ${sourceX} ${midY} L ${arrowPos.x} ${midY} L ${arrowPos.x} ${arrowPos.y}`;
      pathPoints = [
        { x: sourceX, y: sourceY },
        { x: sourceX, y: midY },
        { x: arrowPos.x, y: midY },
        { x: arrowPos.x, y: arrowPos.y }
      ];
    } else if (sourcePosition === "bottom" && targetPosition === "left") {
      // Bottom to left with floating arrow
      const midY = sourceY + (targetY - sourceY) / 2;
      path = `M ${sourceX} ${sourceY} L ${sourceX} ${midY} L ${arrowPos.x} ${midY} L ${arrowPos.x} ${arrowPos.y}`;
      pathPoints = [
        { x: sourceX, y: sourceY },
        { x: sourceX, y: midY },
        { x: arrowPos.x, y: midY },
        { x: arrowPos.x, y: arrowPos.y }
      ];
    } else if (sourcePosition === "bottom" && targetPosition === "right") {
      // Bottom to right with floating arrow
      const midY = sourceY + (targetY - sourceY) / 2;
      path = `M ${sourceX} ${sourceY} L ${sourceX} ${midY} L ${arrowPos.x} ${midY} L ${arrowPos.x} ${arrowPos.y}`;
      pathPoints = [
        { x: sourceX, y: sourceY },
        { x: sourceX, y: midY },
        { x: arrowPos.x, y: midY },
        { x: arrowPos.x, y: arrowPos.y }
      ];
    } else {
      // Default diagonal with floating arrow
      const midX = sourceX + (targetX - sourceX) / 2;
      const midY = sourceY + (targetY - sourceY) / 2;
      path = `M ${sourceX} ${sourceY} L ${midX} ${sourceY} L ${midX} ${targetY} L ${arrowPos.x} ${arrowPos.y}`;
      pathPoints = [
        { x: sourceX, y: sourceY },
        { x: midX, y: sourceY },
        { x: midX, y: targetY },
        { x: arrowPos.x, y: arrowPos.y }
      ];
    }

    return { path, arrowX: arrowPos.x, arrowY: arrowPos.y, pathPoints };
  };

  // Create floating arrow path
  const result = createFloatingArrowPath(sourceX, sourceY, targetX, targetY, targetPosition);
  return result;
};

export const getEdgeCenter = (pathPoints: PathPoint[], sourceX: number, sourceY: number, targetX: number, targetY: number) => {
  if (pathPoints.length === 0) {
    // Fallback to simple center calculation
    const centerX = (sourceX + targetX) / 2;
    const centerY = (sourceY + targetY) / 2;
    return { x: centerX, y: centerY };
  }

  // Calculate the middle point of the path
  const totalLength = pathPoints.length;
  const middleIndex = Math.floor(totalLength / 2);

  let centerX, centerY;

  if (totalLength % 2 === 0) {
    // Even number of points, average the middle two
    const point1 = pathPoints[middleIndex - 1];
    const point2 = pathPoints[middleIndex];
    centerX = (point1.x + point2.x) / 2;
    centerY = (point1.y + point2.y) / 2;
  } else {
    // Odd number of points, use the middle point
    const middlePoint = pathPoints[middleIndex];
    centerX = middlePoint.x;
    centerY = middlePoint.y;
  }

  // No offset - label appears exactly at the center of the edge
  const result = { x: centerX, y: centerY };

  return result;
}; 