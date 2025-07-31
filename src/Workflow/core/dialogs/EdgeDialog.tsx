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
import { Edge } from "reactflow";
import { roleOptions } from "../../shared/constants";

interface EdgeDialogProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    edgeName: string;
    setEdgeName: (name: string) => void;
    edgeRoles: string[];
    setEdgeRoles: (roles: string[]) => void;
    roleOptions?: string[];
}

export const EdgeDialog: React.FC<EdgeDialogProps> = ({
    open,
    onClose,
    onConfirm,
    title,
    edgeName,
    setEdgeName,
    edgeRoles,
    setEdgeRoles,
    roleOptions: customRoleOptions = roleOptions,
}) => {
    const handleRoleToggle = (role: string) => {
        const newRoles = edgeRoles.includes(role)
            ? edgeRoles.filter((r) => r !== role)
            : [...edgeRoles, role];
        setEdgeRoles(newRoles);
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>{title}</DialogTitle>
            <DialogContent>
                <Box className="edge-dialog-content">
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Connection Name"
                        type="text"
                        fullWidth
                        variant="outlined"
                        value={edgeName}
                        onChange={(e) => setEdgeName(e.target.value)}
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
                                color={edgeRoles.includes(role) ? "primary" : "default"}
                                variant={edgeRoles.includes(role) ? "filled" : "outlined"}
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