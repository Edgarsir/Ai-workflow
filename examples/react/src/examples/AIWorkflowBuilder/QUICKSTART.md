# Quick Start Guide

Get started with the AI Workflow Builder in 5 minutes!

## Installation

1. Navigate to the React examples directory:
```bash
cd xyflow-main/examples/react
```

2. Install dependencies (if not already done):
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

4. Open your browser and navigate to the AI Workflow Builder example

## Your First Workflow (3 Ways)

### Method 1: AI-Powered (Easiest)

1. Look for the **AI Workflow Generator** node on the canvas
2. Type a description of what you want:
   ```
   Fetch users from https://jsonplaceholder.typicode.com/users and output as JSON
   ```
3. Click **Generate Workflow**
4. Watch as the AI creates the nodes automatically!
5. Click **Execute Workflow** to run it

### Method 2: Drag & Drop

1. From the left sidebar, drag an **API Call** node onto the canvas
2. Configure it:
   - URL: `https://jsonplaceholder.typicode.com/users`
   - Method: GET
3. Drag an **Output** node below it
4. Connect them by dragging from the bottom handle of API Call to the top handle of Output
5. Click **Execute Workflow**

### Method 3: Click to Add

1. Click **API Call** in the sidebar (it will appear on canvas)
2. Click **Output** in the sidebar
3. Drag to connect them
4. Configure and execute

## Example Workflows to Try

### 1. Simple Data Fetch (30 seconds)
**AI Prompt:**
```
Get data from https://jsonplaceholder.typicode.com/posts
```

### 2. Data Transformation (1 minute)
**AI Prompt:**
```
Fetch users from https://jsonplaceholder.typicode.com/users, 
transform to only show names and emails
```

### 3. Conditional Logic (2 minutes)
**AI Prompt:**
```
Get todos from https://jsonplaceholder.typicode.com/todos,
check if completed is true,
output completed ones
```

### 4. Weather Alert (2 minutes)
**AI Prompt:**
```
Fetch weather from https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,
check if temperature is greater than 20,
send notification if true
```

## Understanding the Interface

### Left Sidebar
- **Available Nodes**: Drag or click to add
- **Actions**: Execute or clear workflow
- **Tips**: Helpful hints

### Canvas
- **Zoom**: Mouse wheel or pinch
- **Pan**: Click and drag background
- **Select**: Click nodes or edges
- **Connect**: Drag from handles
- **Delete**: Select and press Delete key

### Node Types

| Icon | Type | Purpose |
|------|------|---------|
| 🤖 | AI Prompt | Generate workflows with AI |
| 🌐 | API Call | Make HTTP requests |
| ⚙️ | Transform | Modify data |
| 🔀 | Condition | Branch logic |
| 📤 | Output | Send results |

## Common Tasks

### Connect Two Nodes
1. Hover over the source node
2. Click and drag from the bottom handle (circle)
3. Drop on the target node's top handle

### Configure a Node
1. Click the node to select it
2. Fill in the form fields inside the node
3. Changes are saved automatically

### Delete a Node
1. Click to select the node
2. Press Delete or Backspace key

### Clear Everything
1. Click **Clear Workflow** in the sidebar
2. Confirm the action

### Execute Workflow
1. Ensure nodes are connected
2. Click **Execute Workflow**
3. Check browser console for detailed logs
4. View results in the alert dialog

## Keyboard Shortcuts

- **Delete/Backspace**: Delete selected nodes/edges
- **Ctrl/Cmd + Z**: Undo (coming soon)
- **Ctrl/Cmd + C**: Copy (coming soon)
- **Ctrl/Cmd + V**: Paste (coming soon)

## Troubleshooting

### Workflow Won't Execute
- ✅ Check all nodes are connected
- ✅ Verify API URLs are correct
- ✅ Check browser console for errors
- ✅ Ensure no cycles in the workflow

### AI Generation Failed
- ✅ Make your prompt more specific
- ✅ Include action words (fetch, transform, send)
- ✅ Mention specific URLs if needed
- ✅ Try a simpler workflow first

### API Call Fails
- ✅ Check the URL is accessible
- ✅ Verify CORS is enabled on the API
- ✅ Check network tab in browser DevTools
- ✅ Try the URL in a new browser tab first

### Transformation Errors
- ✅ Use valid JavaScript syntax
- ✅ Test transformations with console.log
- ✅ Check data structure matches your code
- ✅ Use simple transformations first

## Next Steps

1. **Explore Examples**: Check EXAMPLES.md for ready-to-use workflows
2. **Add AI Integration**: See INTEGRATION.md for connecting real AI services
3. **Customize Nodes**: Create your own node types
4. **Build Complex Workflows**: Combine multiple nodes
5. **Share Your Work**: Export workflows as JSON

## Tips for Success

💡 **Start Simple**: Begin with a single API call before adding complexity

💡 **Test Incrementally**: Execute after each node addition

💡 **Use Real APIs**: Test with actual endpoints from EXAMPLES.md

💡 **Read the Logs**: Console output shows exactly what's happening

💡 **Save Your Work**: Export workflows before closing the browser

💡 **Experiment**: Try different combinations and see what works

## Getting Help

- 📖 Read the full README.md
- 💬 Check the xyflow Discord community
- 🐛 Report issues on GitHub
- 📧 Contact the xyflow team

## What's Next?

Now that you've built your first workflow, try:

1. Adding multiple transformation steps
2. Creating branching logic with conditions
3. Chaining multiple API calls
4. Building a complete data pipeline
5. Integrating with real AI services

Happy workflow building! 🚀
