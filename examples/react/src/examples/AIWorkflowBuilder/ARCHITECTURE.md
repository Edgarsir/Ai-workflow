# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     AI Workflow Builder                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐         ┌─────────────────────────────┐  │
│  │   Sidebar    │         │      React Flow Canvas      │  │
│  │              │         │                             │  │
│  │ - Node List  │         │  ┌────────────────────┐    │  │
│  │ - Actions    │         │  │  AI Prompt Node    │    │  │
│  │ - Tips       │         │  │  🤖                │    │  │
│  │              │         │  └─────────┬──────────┘    │  │
│  │ [Execute]    │         │            │               │  │
│  │ [Clear]      │         │  ┌─────────▼──────────┐    │  │
│  │              │         │  │   API Call Node    │    │  │
│  └──────────────┘         │  │   🌐               │    │  │
│                           │  └─────────┬──────────┘    │  │
│                           │            │               │  │
│                           │  ┌─────────▼──────────┐    │  │
│                           │  │  Transform Node    │    │  │
│                           │  │  ⚙️                │    │  │
│                           │  └─────────┬──────────┘    │  │
│                           │            │               │  │
│                           │  ┌─────────▼──────────┐    │  │
│                           │  │  Condition Node    │    │  │
│                           │  │  🔀                │    │  │
│                           │  └────┬────────┬──────┘    │  │
│                           │       │        │           │  │
│                           │  ┌────▼───┐ ┌─▼────┐      │  │
│                           │  │Output 1│ │Output│      │  │
│                           │  │📤      │ │📤    │      │  │
│                           │  └────────┘ └──────┘      │  │
│                           │                             │  │
│                           │  [MiniMap] [Controls]       │  │
│                           └─────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
AIWorkflowBuilder (index.tsx)
├── WorkflowSidebar
│   ├── Node List
│   ├── Action Buttons
│   └── Footer Tips
│
└── ReactFlow
    ├── Custom Nodes
    │   ├── AIPromptNode
    │   ├── APICallNode
    │   ├── TransformNode
    │   ├── ConditionNode
    │   └── OutputNode
    │
    ├── Controls
    ├── MiniMap
    ├── Background
    └── Panel (Loading State)
```

## Data Flow

```
┌──────────────┐
│ User Input   │
│ (AI Prompt)  │
└──────┬───────┘
       │
       ▼
┌──────────────────────┐
│ AI Workflow          │
│ Generator            │
│ - Parse prompt       │
│ - Extract entities   │
│ - Generate nodes     │
│ - Create edges       │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ React Flow State     │
│ - nodes[]            │
│ - edges[]            │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ Visual Canvas        │
│ (User can edit)      │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ Workflow Executor    │
│ - Topological sort   │
│ - Execute nodes      │
│ - Pass data          │
│ - Handle errors      │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ Results & Logs       │
│ - Console output     │
│ - Alert dialog       │
│ - Final data         │
└──────────────────────┘
```

## State Management

```
┌─────────────────────────────────────────┐
│         Application State               │
├─────────────────────────────────────────┤
│                                         │
│  nodes: Node[]                          │
│  ├── id: string                         │
│  ├── type: string                       │
│  ├── position: { x, y }                 │
│  └── data: NodeData                     │
│                                         │
│  edges: Edge[]                          │
│  ├── id: string                         │
│  ├── source: string                     │
│  ├── target: string                     │
│  └── sourceHandle?: string              │
│                                         │
│  isGenerating: boolean                  │
│                                         │
└─────────────────────────────────────────┘
```

## Node Type Architecture

```
┌──────────────────────────────────────────────────────┐
│                   Base Node                          │
│  - Handle (input/output)                             │
│  - Header (icon + label)                             │
│  - Content (configuration)                           │
│  - Styling                                           │
└──────────────────────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┬──────────────┐
        │               │               │              │
┌───────▼──────┐ ┌──────▼──────┐ ┌─────▼──────┐ ┌────▼──────┐
│ AI Prompt    │ │  API Call   │ │ Transform  │ │ Condition │
│              │ │             │ │            │ │           │
│ - Textarea   │ │ - Method    │ │ - Code     │ │ - Logic   │
│ - Generate   │ │ - URL       │ │ - Preview  │ │ - Branch  │
│   Button     │ │ - Headers   │ │            │ │           │
└──────────────┘ └─────────────┘ └────────────┘ └───────────┘
```

## Execution Flow

```
1. Parse Workflow
   ├── Build adjacency list
   ├── Calculate in-degrees
   └── Detect cycles

2. Topological Sort
   ├── Find nodes with no dependencies
   ├── Process in order
   └── Update dependencies

3. Execute Nodes
   ├── API Call
   │   ├── Fetch data
   │   ├── Handle response
   │   └── Pass to next
   │
   ├── Transform
   │   ├── Apply function
   │   ├── Transform data
   │   └── Pass to next
   │
   ├── Condition
   │   ├── Evaluate expression
   │   ├── Choose branch
   │   └── Pass to next
   │
   └── Output
       ├── Format data
       ├── Send/save
       └── Return result

4. Collect Results
   ├── Aggregate logs
   ├── Handle errors
   └── Return to user
```

## AI Generation Pipeline

```
User Prompt
    │
    ▼
┌─────────────────┐
│ Prompt Analysis │
│ - Keywords      │
│ - Entities      │
│ - Intent        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Node Generation │
│ - API calls     │
│ - Transforms    │
│ - Conditions    │
│ - Outputs       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Edge Creation   │
│ - Connect nodes │
│ - Define flow   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Position Layout │
│ - Calculate X,Y │
│ - Spacing       │
└────────┬────────┘
         │
         ▼
    Workflow JSON
```

## File Dependencies

```
index.tsx
├── nodes/
│   ├── AIPromptNode.tsx
│   ├── APICallNode.tsx
│   ├── TransformNode.tsx
│   ├── ConditionNode.tsx
│   └── OutputNode.tsx
│
├── components/
│   └── WorkflowSidebar.tsx
│
├── utils/
│   ├── aiWorkflowGenerator.ts
│   └── workflowExecutor.ts
│
└── styles.css
```

## API Integration Points

```
┌──────────────────────────────────────┐
│         External Services            │
├──────────────────────────────────────┤
│                                      │
│  AI Services (Future)                │
│  ├── OpenAI GPT-4                    │
│  ├── Anthropic Claude                │
│  └── Local LLMs                      │
│                                      │
│  User APIs                           │
│  ├── REST endpoints                  │
│  ├── GraphQL                         │
│  └── Webhooks                        │
│                                      │
│  Output Destinations                 │
│  ├── Email services                  │
│  ├── Webhook endpoints               │
│  ├── File storage                    │
│  └── Databases                       │
│                                      │
└──────────────────────────────────────┘
```

## Security Architecture

```
┌──────────────────────────────────────┐
│         Security Layers              │
├──────────────────────────────────────┤
│                                      │
│  Input Validation                    │
│  ├── Sanitize prompts                │
│  ├── Validate URLs                   │
│  └── Check code syntax               │
│                                      │
│  Execution Sandbox                   │
│  ├── Limited scope                   │
│  ├── No eval() direct use            │
│  └── Function constructor            │
│                                      │
│  API Security                        │
│  ├── CORS handling                   │
│  ├── Rate limiting                   │
│  └── Authentication                  │
│                                      │
│  Data Protection                     │
│  ├── No sensitive data in logs       │
│  ├── Secure storage                  │
│  └── Encryption (future)             │
│                                      │
└──────────────────────────────────────┘
```

## Performance Considerations

```
┌──────────────────────────────────────┐
│         Optimization                 │
├──────────────────────────────────────┤
│                                      │
│  React Optimization                  │
│  ├── memo() for nodes                │
│  ├── useCallback for handlers        │
│  └── Lazy loading                    │
│                                      │
│  Workflow Execution                  │
│  ├── Async operations                │
│  ├── Parallel execution (future)     │
│  └── Caching results                 │
│                                      │
│  Rendering                           │
│  ├── Virtual scrolling               │
│  ├── Debounced updates               │
│  └── Optimized re-renders            │
│                                      │
└──────────────────────────────────────┘
```

## Extension Points

```
┌──────────────────────────────────────┐
│      Extensibility                   │
├──────────────────────────────────────┤
│                                      │
│  Custom Nodes                        │
│  └── Add new node types              │
│                                      │
│  Custom Executors                    │
│  └── Add execution logic             │
│                                      │
│  AI Providers                        │
│  └── Integrate AI services           │
│                                      │
│  Storage Backends                    │
│  └── Save/load workflows             │
│                                      │
│  Plugins                             │
│  └── Extend functionality            │
│                                      │
└──────────────────────────────────────┘
```

## Technology Stack

```
┌─────────────────────────────────────┐
│         Frontend Stack              │
├─────────────────────────────────────┤
│                                     │
│  React 18                           │
│  └── Component framework            │
│                                     │
│  TypeScript                         │
│  └── Type safety                    │
│                                     │
│  React Flow (@xyflow/react)         │
│  ├── Visual editor                  │
│  ├── Node management                │
│  └── Edge connections               │
│                                     │
│  Zustand (via React Flow)           │
│  └── State management               │
│                                     │
│  CSS3                               │
│  ├── Gradients                      │
│  ├── Animations                     │
│  └── Responsive design              │
│                                     │
└─────────────────────────────────────┘
```

## Deployment Architecture

```
┌─────────────────────────────────────┐
│         Deployment Options          │
├─────────────────────────────────────┤
│                                     │
│  Static Hosting                     │
│  ├── Vercel                         │
│  ├── Netlify                        │
│  └── GitHub Pages                   │
│                                     │
│  With Backend                       │
│  ├── Node.js server                 │
│  ├── Database                       │
│  └── AI API proxy                   │
│                                     │
│  Containerized                      │
│  ├── Docker                         │
│  └── Kubernetes                     │
│                                     │
└─────────────────────────────────────┘
```
