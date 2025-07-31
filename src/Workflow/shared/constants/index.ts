import { PaymentInit, PaymentCountry, PaymentProvider } from "../../nodes/components";
import { CustomEdge } from "../../edges/components";

export const nodeTypes = {
    paymentInit: PaymentInit,
    paymentCountry: PaymentCountry,
    paymentProvider: PaymentProvider,
};

export const roleOptions = [
    "Admin",
    "User",
    "Manager",
    "Developer",
    "Analyst",
    "Viewer",
    "Editor",
    "Approver",
    "Validator",
    "Processor",
];

export const edgeTypes = {
    customEdge: CustomEdge,
};

// Re-export workflow constants
export * from './workflow'; 