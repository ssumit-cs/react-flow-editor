import React from "react";
import { BaseNode } from "./BaseNode";
import { getRandomColor } from "../utils/colorUtils";

interface PaymentProviderProps {
  data: {
    name?: string;
    code?: string;
    description?: string;
    roles?: string[];
    category?: string;
    onDelete?: (e: React.MouseEvent, id: string) => void;
  };
  selected: boolean;
  id: string;
}

export default function PaymentProvider({ data, selected, id }: PaymentProviderProps) {
  const nodeColor = getRandomColor(data.name || "Payment Provider");

  const handleDelete = (e: React.MouseEvent) => {
    if (data.onDelete) {
      data.onDelete(e, id);
    }
  };

  return (
    <BaseNode
      title={data.name || "Payment Provider"}
      nodeColor={nodeColor}
      selected={selected}
      description={data.description}
      roles={data.roles}
      category={data.category}
      onDelete={handleDelete}
    />
  );
} 