import React, { useState, useEffect } from "react";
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
    Autocomplete
} from "@mui/material";
import { roleOptions } from "../../shared/constants";
import { NodeData } from "./utils";


interface NodeEditDialogProps {
    open: boolean;
    nodeData?: NodeData;
    onConfirm: (nodeData: NodeData) => void;
}

export const NodeEditDialog: React.FC<NodeEditDialogProps> = ({
    open,
    nodeData,
    onConfirm,
}) => {
    // Local state for dialog open/close
    const [isOpen, setIsOpen] = useState(false);

    // Local state for form values
    const [localData, setLocalData] = useState<NodeData>({
        id: "",
        name: "",
        description: "",
        roles: []
    });

    // Update local state when nodeData changes (when dialog opens)
    useEffect(() => {
        setIsOpen(open);
        setLocalData(
            open && nodeData
                ? nodeData
                : {
                    id: "",
                    name: "",
                    description: "",
                    roles: []
                }
        );
    }, [open, nodeData]);

    const handleClose = () => {
        setIsOpen(false);
    };

    const handleRolesChange = (event: any, newValue: string[]) => {
        setLocalData({
            ...localData,
            roles: newValue,
        });
    };

    return (
        <Dialog
            open={isOpen}
            onClose={() => { }} // Prevent closing on outside click
            maxWidth="xs"
            fullWidth
            disableEscapeKeyDown
            PaperProps={{
                sx: {
                    borderRadius: 2,
                    minWidth: 320
                }
            }}
        >
            <DialogTitle sx={{
                pb: 2,
                fontSize: '1.2rem',
                fontWeight: 600,
                color: 'primary.main',
                borderBottom: '1px solid',
                borderColor: 'divider'
            }}>
                {localData.id ? "Edit State" : "Add State"}
            </DialogTitle>

            <DialogContent sx={{ pt: 3, pb: 2 }}>
                <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" sx={{ mb: 1, fontWeight: 600, color: 'text.secondary' }}>
                        State Name
                    </Typography>
                    <TextField
                        autoFocus
                        size="small"
                        placeholder="Enter state name..."
                        fullWidth
                        variant="outlined"
                        value={localData.name}
                        onChange={(e) =>
                            setLocalData({
                                ...localData,
                                name: e.target.value,
                            })
                        }
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 1.5,
                                '&:hover': {
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: 'primary.main',
                                    }
                                }
                            }
                        }}
                    />
                </Box>

                <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" sx={{ mb: 1, fontWeight: 600, color: 'text.secondary' }}>
                        Description
                    </Typography>
                    <TextField
                        size="small"
                        placeholder="Enter description..."
                        fullWidth
                        variant="outlined"
                        multiline
                        rows={3}
                        value={localData.description}
                        onChange={(e) =>
                            setLocalData({
                                ...localData,
                                description: e.target.value,
                            })
                        }
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 1.5,
                                '&:hover': {
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: 'primary.main',
                                    }
                                }
                            }
                        }}
                    />
                </Box>

                <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" sx={{ mb: 1, fontWeight: 600, color: 'text.secondary' }}>
                        Roles
                    </Typography>
                    <Autocomplete
                        multiple
                        size="small"
                        options={roleOptions}
                        value={localData.roles}
                        onChange={handleRolesChange}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                placeholder="Select roles..."
                                variant="outlined"
                                size="small"
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: 1.5,
                                        '&:hover': {
                                            '& .MuiOutlinedInput-notchedOutline': {
                                                borderColor: 'primary.main',
                                            }
                                        }
                                    }
                                }}
                            />
                        )}
                        renderTags={(value, getTagProps) =>
                            value.map((option, index) => (
                                <Chip
                                    {...getTagProps({ index })}
                                    key={option}
                                    label={option}
                                    size="small"
                                    color="primary"
                                    sx={{
                                        fontSize: '0.75rem',
                                        height: 24,
                                        borderRadius: 1,
                                        '&:hover': {
                                            backgroundColor: 'primary.light',
                                        }
                                    }}
                                />
                            ))
                        }
                    />
                </Box>
            </DialogContent>

            <DialogActions sx={{ px: 2, pb: 2, gap: 1 }}>
                <Button
                    onClick={handleClose}
                    size="small"
                    sx={{ minWidth: 60 }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={() => {
                        onConfirm(localData);
                        handleClose();
                    }}
                    variant="contained"
                    size="small"
                    sx={{ minWidth: 60 }}
                >
                    {localData.id ? "Update" : "Add"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}; 