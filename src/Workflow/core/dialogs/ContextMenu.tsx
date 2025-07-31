import React from "react";
import { Menu, MenuItem, IconButton } from "@mui/material";
import { Edit as EditIcon, Delete as DeleteIcon } from "@mui/icons-material";
import { ContextMenuState } from "../../shared/types";

interface ContextMenuProps {
    contextMenu: ContextMenuState | null;
    onClose: () => void;
    onEdit: () => void;
    onDelete: () => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({
    contextMenu,
    onClose,
    onEdit,
    onDelete,
}) => {
    return (
        <Menu
            open={contextMenu !== null}
            onClose={onClose}
            anchorReference="anchorPosition"
            anchorPosition={
                contextMenu !== null
                    ? { top: contextMenu.mouseY, left: contextMenu.mouseX }
                    : undefined
            }
        >
            <MenuItem onClick={onEdit}>
                <EditIcon sx={{ mr: 1, fontSize: 16 }} />
                Edit Node
            </MenuItem>
            <MenuItem onClick={onDelete} sx={{ color: 'error.main' }}>
                <DeleteIcon sx={{ mr: 1, fontSize: 16 }} />
                Delete Node
            </MenuItem>
        </Menu>
    );
}; 