import React from "react";
import { BaseNode } from "./BaseNode";
import { getRandomColor } from "../utils/colorUtils";

interface DefaultNodeProps {
  data: {
    name?: string;
    country?: string;
    currency?: string;
    countryCode?: string;
    description?: string;
    roles?: string[];
    category?: string;
    onDelete?: (e: React.MouseEvent, id: string) => void;
  };
  selected: boolean;
  id: string;
}

export default function DefaultNode({ data, selected, id }: DefaultNodeProps) {
  const nodeColor = getRandomColor(data.name || "Default State");

  const handleDelete = (e: React.MouseEvent) => {
    if (data.onDelete) {
      data.onDelete(e, id);
    }
  };

  return (
    <BaseNode
      title={data.name || "Default State"}
      nodeColor={nodeColor}
      selected={selected}
      description={data.description}
      roles={data.roles}
      category={data.category}
      onDelete={handleDelete}
    />
  );
} 