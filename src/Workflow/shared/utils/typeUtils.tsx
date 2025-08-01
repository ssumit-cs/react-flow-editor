import React, { useMemo } from "react";
import { nodeTypes } from "../constants";
import { CustomEdge } from "../../edges/components";

// Type creation functions
export const createEdgeTypes = (onEditEdge: any, onDeleteEdge: any) => ({
    customEdge: (props: any) => (
        <CustomEdge
            {...props}
            onEditEdge={onEditEdge}
            onDeleteEdge={onDeleteEdge}
        />
    ),
});

export const createNodeTypes = (onDeleteNode: any) => ({
    defaultNode: (props: any) => {
        const NodeComponent = nodeTypes.defaultNode;
        return <NodeComponent {...props} data={{ ...props.data, onDelete: onDeleteNode }} />;
    }
});

