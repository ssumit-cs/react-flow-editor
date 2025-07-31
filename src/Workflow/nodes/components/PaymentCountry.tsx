import React from "react";
import { BaseNode } from "./BaseNode";
import { getRandomColor } from "../utils/colorUtils";

interface PaymentCountryProps {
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

export default function PaymentCountry({ data, selected, id }: PaymentCountryProps) {
  const nodeColor = getRandomColor(data.name || "Payment Country");

  const handleDelete = (e: React.MouseEvent) => {
    if (data.onDelete) {
      data.onDelete(e, id);
    }
  };

  return (
    <BaseNode
      title={data.name || "Payment Country"}
      nodeColor={nodeColor}
      selected={selected}
      description={data.description}
      roles={data.roles}
      category={data.category}
      onDelete={handleDelete}
    />
  );
} 