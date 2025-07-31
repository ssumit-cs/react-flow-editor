import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Typography,
    Box,
    Chip,
} from "@mui/material";
import { roleOptions } from "../../shared/constants";

interface NodeEditData {
    name: string;
    description: string;
    roles: string[];
}

interface NodeEditDialogProps {
    open: boolean;
    title: string;
    nodeData: NodeEditData;
    onClose: () => void;
    onConfirm: () => void;
    onDataChange: (data: NodeEditData) => void;
}

export const NodeEditDialog: React.FC<NodeEditDialogProps> = ({
    open,
    title,
    nodeData,
    onClose,
    onConfirm,
    onDataChange,
}) => {
    const handleRoleToggle = (role: string) => {
        const newRoles = nodeData.roles.includes(role)
            ? nodeData.roles.filter((r) => r !== role)
            : [...nodeData.roles, role];

        onDataChange({
            ...nodeData,
            roles: newRoles,
        });
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>{title}</DialogTitle>
            <DialogContent>
                <TextField
                    autoFocus
                    margin="dense"
                    label="State Name"
                    type="text"
                    fullWidth
                    variant="outlined"
                    value={nodeData.name}
                    onChange={(e) =>
                        onDataChange({
                            ...nodeData,
                            name: e.target.value,
                        })
                    }
                    sx={{ mb: 2 }}
                />

                <TextField
                    margin="dense"
                    label="Description"
                    type="text"
                    fullWidth
                    variant="outlined"
                    multiline
                    rows={3}
                    value={nodeData.description}
                    onChange={(e) =>
                        onDataChange({
                            ...nodeData,
                            description: e.target.value,
                        })
                    }
                    sx={{ mb: 2 }}
                />

                <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
                    Roles (Multi-select):
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {roleOptions.map((role) => (
                        <Chip
                            key={role}
                            label={role}
                            onClick={() => handleRoleToggle(role)}
                            color={nodeData.roles.includes(role) ? "primary" : "default"}
                            variant={nodeData.roles.includes(role) ? "filled" : "outlined"}
                            sx={{ cursor: "pointer" }}
                        />
                    ))}
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button onClick={onConfirm} variant="contained">
                    {title.includes("Add") ? "Add State" : "Update"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}; 