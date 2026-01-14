# AI Integration Guide

This guide shows how to integrate real AI services into the workflow builder.

## Option 1: OpenAI Integration

```typescript
// utils/aiWorkflowGenerator.ts
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_API_KEY,
});

export async function generateWorkflowFromPrompt(prompt: string): Promise<WorkflowResult> {
  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      {
        role: "system",
        content: `You are a workflow generator. Convert user descriptions into workflow JSON.
        
Available node types:
- apiCall: { type: 'apiCall', data: { label, url, method } }
- transform: { type: 'transform', data: { label, transformation } }
- condition: { type: 'condition', data: { label, condition } }
- output: { type: 'output', data: { label, format } }

Return JSON with nodes array and edges array.`
      },
      {
        role: "user",
        content: prompt
      }
    ],
    response_format: { type: "json_object" }
  });

  const result = JSON.parse(completion.choices[0].message.content);
  return {
    nodes: result.nodes.map((node, i) => ({
      ...node,
      id: `${node.type}-${Date.now()}-${i}`,
      position: { x: 250, y: 200 + i * 150 }
    })),
    edges: result.edges
  };
}
```

## Option 2: Anthropic Claude Integration

```typescript
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.VITE_ANTHROPIC_API_KEY,
});

export async function generateWorkflowFromPrompt(prompt: string): Promise<WorkflowResult> {
  const message = await anthropic.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `Generate a workflow from this description: ${prompt}
        
Return JSON with nodes and edges arrays. Available node types: apiCall, transform, condition, output.`
      }
    ],
  });

  const content = message.content[0];
  if (content.type === 'text') {
    const result = JSON.parse(content.text);
    return processWorkflowResult(result);
  }
}
```

## Option 3: Local LLM (Ollama)

```typescript
export async function generateWorkflowFromPrompt(prompt: string): Promise<WorkflowResult> {
  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'llama2',
      prompt: `Generate a workflow JSON from: ${prompt}`,
      stream: false,
    }),
  });

  const data = await response.json();
  return parseWorkflowFromText(data.response);
}
```

## Environment Setup

Create a `.env` file in the examples/react directory:

```env
VITE_OPENAI_API_KEY=sk-...
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

## Install Dependencies

```bash
# For OpenAI
npm install openai

# For Anthropic
npm install @anthropic-ai/sdk

# For local development
npm install dotenv
```

## Prompt Engineering Tips

### Good Prompts
✅ "Fetch weather from https://api.weather.com, convert temp to Celsius, send email if > 30"
✅ "Get users from API, filter by active status, transform to CSV, save to file"
✅ "Call payment endpoint, check if amount > 1000, send to approval queue"

### Bad Prompts
❌ "Make a workflow"
❌ "Do something with data"
❌ "Process information"

## Advanced: Workflow Execution with AI

You can also use AI to execute workflows:

```typescript
export async function executeWorkflowWithAI(nodes: Node[], edges: Edge[], initialData: any) {
  const workflowDescription = generateWorkflowDescription(nodes, edges);
  
  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      {
        role: "system",
        content: "You are a workflow executor. Execute the workflow step by step."
      },
      {
        role: "user",
        content: `Execute this workflow with data: ${JSON.stringify(initialData)}
        
Workflow: ${workflowDescription}`
      }
    ]
  });

  return completion.choices[0].message.content;
}
```

## Testing

Test your AI integration with these example prompts:

1. **Simple API Call**
   - "Fetch data from https://jsonplaceholder.typicode.com/users"

2. **Data Transformation**
   - "Get posts from API and extract only titles and IDs"

3. **Conditional Logic**
   - "Fetch todos, check if completed is true, send notification"

4. **Complex Workflow**
   - "Get weather data, convert to Celsius, if temp > 25 send email, otherwise log to console"

## Cost Optimization

- Cache common workflow patterns
- Use cheaper models for simple workflows (gpt-3.5-turbo)
- Implement rate limiting
- Add user confirmation before execution
- Store generated workflows for reuse

## Security Considerations

- Never expose API keys in client-side code
- Use environment variables
- Implement server-side proxy for AI calls
- Validate and sanitize AI-generated code
- Add execution sandboxing
- Implement user permissions
