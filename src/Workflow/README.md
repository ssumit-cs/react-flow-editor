# Workflow Module Structure

This directory contains a modular React Flow workflow editor with a clean, organized structure.

## 📁 Directory Structure

```
src/Workflow/
├── core/                    # Core workflow functionality
│   ├── dialogs/            # Dialog components (ContextMenu, EdgeDialog, NodeDialog)
│   └── sidebar/            # Sidebar components (NodeSidebarModular)
├── nodes/                  # Node-related functionality
│   ├── components/         # Node UI components (PaymentInit, PaymentCountry, PaymentProvider, BaseNode)
│   └── utils/              # Node utilities (colorUtils, nodeStyles)
├── edges/                  # Edge-related functionality
│   └── components/         # Edge UI components (CustomEdgeModular, EdgeArrow, EdgeLabel, EdgeConnectionPoint)
├── shared/                 # Shared functionality
│   ├── hooks/              # Shared hooks (useWorkflowState, useWorkflowConnections, etc.)
│   ├── utils/              # Shared utilities (edgeUtils, workflowUtils, typeUtils, etc.)
│   ├── types/              # Shared types (WorkflowInstanceProps, ServerNode, etc.)
│   └── constants/          # Shared constants (nodeTypes, roleOptions, etc.)
└── WorkflowManager.tsx  # Main entry point
```

## 🎯 Benefits

1. **Modular Design**: Each module has a specific responsibility
2. **Clean Imports**: Clear import paths and organized exports
3. **Maintainable**: Easy to find and modify specific functionality
4. **Scalable**: Easy to add new features to specific modules
5. **Type Safe**: Proper TypeScript support throughout

## 📦 Module Exports

### Core Module
- `ContextMenu`: Right-click context menu for nodes
- `EdgeDialog`: Dialog for editing edge properties
- `NodeDialog`: Dialog for editing node properties
- `NodeSidebar`: Main sidebar component

### Nodes Module
- `PaymentInit`: Payment initialization node
- `PaymentCountry`: Payment country selection node
- `PaymentProvider`: Payment provider selection node
- `BaseNode`: Base node component with common functionality

### Edges Module
- `CustomEdge`: Custom edge component with labels and arrows
- `EdgeArrow`: Edge arrow component
- `EdgeLabel`: Edge label component
- `EdgeConnectionPoint`: Edge connection point component

### Shared Module
- **Hooks**: All workflow state management hooks
- **Utils**: Utility functions for edges, nodes, and workflow
- **Types**: TypeScript type definitions
- **Constants**: Application constants and configurations

## 🚀 Usage

```typescript
import { WorkflowManager } from './Workflow/WorkflowManager';

// Use in your app
<WorkflowManager 
  instanceId="workflow-1"
  defaultWorkflowJson={workflowData}
/>
```

## 🔧 Development

- **Adding Nodes**: Add new node components to `nodes/components/`
- **Adding Edges**: Add new edge components to `edges/components/`
- **Adding Hooks**: Add new hooks to `shared/hooks/`
- **Adding Utils**: Add new utilities to `shared/utils/`

## ✅ Status

- ✅ Build successful
- ✅ All imports working
- ✅ TypeScript compilation successful
- ✅ Clean modular structure
- ✅ No unused files 