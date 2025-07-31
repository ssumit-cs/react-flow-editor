import { getRandomColor } from "./nodeUtils/colorUtils";

export const getStateNodeColor = (name: string) => {
    return getRandomColor(name || "Custom State");
};

export const getStateNodeTitle = (name?: string) => {
    return name || "Custom State";
};

export const getStateNodeDescription = (description?: string) => {
    return description || "";
};

export const getStateNodeRoles = (roles?: string[]) => {
    return roles || [];
};

export const getStateNodeCategory = (category?: string) => {
    return category || "Custom";
}; 