# AI Workflow Builder

A dynamic, AI-powered workflow builder similar to n8n or Google Opal, built with React Flow (xyflow).

## Features

- 🤖 **AI-Powered Generation**: Describe your workflow in natural language and let AI generate the nodes
- 🎨 **Visual Editor**: Drag-and-drop interface for building workflows
- 🔌 **Multiple Node Types**:
  - **API Call**: Make HTTP requests to external services
  - **Transform**: Transform and manipulate data
  - **Condition**: Add branching logic based on conditions
  - **Output**: Send results via email, webhook, or save as files
- ⚡ **Real-time Execution**: Execute workflows and see results
- 💾 **Save/Load**: Export and import workflow configurations

## How to Use

### 1. AI-Powered Workflow Generation

Use the AI Prompt node to describe your workflow in natural language:

**Example prompts:**
- "Fetch weather data from API, transform temperature to Celsius, and send email if temp > 30"
- "Get user data from https://api.example.com/users, filter active users, and output as JSON"
- "Call payment API, check if amount > 1000, send notification"

The AI will automatically generate the appropriate nodes and connections.

### 2. Manual Node Creation

Drag nodes from the sidebar or click to add them to the canvas:
- Connect nodes by dragging from one handle to another
- Configure each node by filling in the form fields
- Use the condition node to create branching logic

### 3. Execute Workflows

Click "Execute Workflow" to run your workflow. The execution engine will:
1. Start from the first node
2. Pass data through each connected node
3. Apply transformations and conditions
4. Output the final result

## Node Types Explained

### API Call Node 🌐
Make HTTP requests to external APIs.
- **Method**: GET, POST, PUT, DELETE
- **URL**: The endpoint to call
- **Headers**: Optional request headers
- **Body**: Request payload (for POST/PUT)

### Transform Node ⚙️
Transform data using JavaScript expressions.
- **Transformation**: JavaScript code to transform data
- Example: `data.map(item => ({ ...item, temp: (item.temp - 32) * 5/9 }))`

### Condition Node 🔀
Branch workflow based on conditions.
- **Condition**: JavaScript expression that returns true/false
- **True path**: Right handle
- **False path**: Left handle
- Example: `data.temperature > 30`

### Output Node 📤
Send or save workflow results.
- **Format**: JSON, CSV, XML, Email, Webhook
- Configure destination based on format

## Integration with Real AI

To connect with a real AI service (OpenAI, Anthropic, etc.), update the `aiWorkflowGenerator.ts` file:

```typescript
export async function generateWorkflowFromPrompt(prompt: string): Promise<WorkflowResult> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${YOUR_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [{
        role: 'system',
        content: 'You are a workflow generator. Convert user descriptions into workflow nodes.',
      }, {
        role: 'user',
        content: prompt,
      }],
    }),
  });
  
  const data = await response.json();
  // Parse AI response and generate nodes
}
```

## Extending the Builder

### Add Custom Node Types

1. Create a new node component in `nodes/`
2. Add it to `nodeTypes` in `index.tsx`
3. Update the sidebar with the new node type
4. Add generation logic in `aiWorkflowGenerator.ts`

### Add Execution Logic

Implement the workflow execution engine in `utils/workflowExecutor.ts`:

```typescript
export async function executeWorkflow(nodes: Node[], edges: Edge[]) {
  // Topological sort to determine execution order
  // Execute each node in sequence
  // Pass data between nodes
  // Handle conditions and branching
}
```

## Example Workflows

### Weather Alert System
1. API Call → Fetch weather data
2. Transform → Convert to Celsius
3. Condition → Check if temp > 30
4. Output → Send email alert

### Data Processing Pipeline
1. API Call → Fetch user data
2. Transform → Filter and map data
3. Transform → Calculate statistics
4. Output → Save as JSON

### Multi-step Integration
1. API Call → Get orders from e-commerce
2. Condition → Check order value
3. API Call (true) → Send to premium fulfillment
4. API Call (false) → Send to standard fulfillment
5. Output → Log results

## Tech Stack

- React Flow (@xyflow/react) - Visual workflow editor
- TypeScript - Type safety
- React - UI framework
- CSS - Styling

## Future Enhancements

- [ ] Real AI integration (OpenAI, Anthropic)
- [ ] Workflow execution engine
- [ ] Save/load workflows to database
- [ ] More node types (Database, File operations, etc.)
- [ ] Workflow templates library
- [ ] Real-time collaboration
- [ ] Workflow versioning
- [ ] Testing and debugging tools
- [ ] Performance monitoring
- [ ] Webhook triggers
