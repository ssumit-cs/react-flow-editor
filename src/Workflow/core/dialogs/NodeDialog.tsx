import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Typography,
    Box,
    Chip,
} from "@mui/material";
import { EditingNodeData } from "../../shared/types";
import { roleOptions } from "../../shared/constants";

interface NodeDialogProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    editingNodeData: EditingNodeData;
    setEditingNodeData: (data: EditingNodeData) => void;
    roleOptions?: string[];
}

export const NodeDialog: React.FC<NodeDialogProps> = ({
    open,
    onClose,
    onConfirm,
    title,
    editingNodeData,
    setEditingNodeData,
    roleOptions: customRoleOptions = roleOptions,
}) => {
    const handleRoleToggle = (role: string) => {
        const newRoles = editingNodeData.roles.includes(role)
            ? editingNodeData.roles.filter((r) => r !== role)
            : [...editingNodeData.roles, role];

        setEditingNodeData({
            ...editingNodeData,
            roles: newRoles,
        });
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>{title}</DialogTitle>
            <DialogContent>
                <Box className="node-dialog-content">
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Node Name"
                        type="text"
                        fullWidth
                        variant="outlined"
                        value={editingNodeData.name}
                        onChange={(e) =>
                            setEditingNodeData({
                                ...editingNodeData,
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
                        value={editingNodeData.description}
                        onChange={(e) =>
                            setEditingNodeData({
                                ...editingNodeData,
                                description: e.target.value,
                            })
                        }
                        sx={{ mb: 2 }}
                    />

                    <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
                        Roles (Multi-select):
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {customRoleOptions.map((role) => (
                            <Chip
                                key={role}
                                label={role}
                                onClick={() => handleRoleToggle(role)}
                                color={editingNodeData.roles.includes(role) ? "primary" : "default"}
                                variant={editingNodeData.roles.includes(role) ? "filled" : "outlined"}
                                sx={{ cursor: "pointer" }}
                            />
                        ))}
                    </Box>
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button onClick={onConfirm} variant="contained">
                    Confirm
                </Button>
            </DialogActions>
        </Dialog>
    );
}; 