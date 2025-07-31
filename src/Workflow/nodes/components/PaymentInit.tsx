import React from "react";
import { BaseNode } from "./BaseNode";
import { getRandomColor } from "../utils/colorUtils";

interface PaymentInitProps {
  data: {
    name?: string;
    amount?: string;
    description?: string;
    roles?: string[];
    category?: string;
    onDelete?: (e: React.MouseEvent, id: string) => void;
  };
  selected: boolean;
  id: string;
}

export default function PaymentInit({ data, selected, id }: PaymentInitProps) {
  const nodeColor = getRandomColor(data.name || "Payment Init");

  const handleDelete = (e: React.MouseEvent) => {
    if (data.onDelete) {
      data.onDelete(e, id);
    }
  };

  return (
    <BaseNode
      title={data.name || "Payment Init"}
      nodeColor={nodeColor}
      selected={selected}
      description={data.description}
      roles={data.roles}
      category={data.category}
      onDelete={handleDelete}
    />
  );
} 