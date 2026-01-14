# Live Demo Guide

Try these workflows right now to see the AI Workflow Builder in action!

## 🚀 Quick Demos (Copy & Paste)

### Demo 1: Simple API Fetch (30 seconds)

**AI Prompt:**
```
Fetch users from https://jsonplaceholder.typicode.com/users
```

**What happens:**
- Creates an API Call node
- Creates an Output node
- Connects them automatically
- Click Execute to see 10 users

**Expected Result:**
```json
[
  {
    "id": 1,
    "name": "Leanne Graham",
    "email": "Sincere@april.biz",
    ...
  }
]
```

---

### Demo 2: Data Transformation (1 minute)

**AI Prompt:**
```
Get posts from https://jsonplaceholder.typicode.com/posts, 
transform to only show titles
```

**What happens:**
- API Call → Fetch posts
- Transform → Extract titles
- Output → Display results

**Expected Result:**
```json
[
  "sunt aut facere repellat provident",
  "qui est esse",
  ...
]
```

---

### Demo 3: Conditional Logic (2 minutes)

**AI Prompt:**
```
Fetch todos from https://jsonplaceholder.typicode.com/todos,
check if completed is true,
output completed ones
```

**What happens:**
- API Call → Get todos
- Condition → Filter completed
- Output → Show results

**Expected Result:**
Only completed todos are shown.

---

### Demo 4: Weather Check (2 minutes)

**AI Prompt:**
```
Fetch weather from https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,
check if temperature is greater than 15,
send notification
```

**What happens:**
- API Call → Get weather
- Condition → Check temperature
- Output → Notification (simulated)

**Expected Result:**
Conditional output based on current temperature.

---

### Demo 5: Complex Pipeline (3 minutes)

**AI Prompt:**
```
Get users from https://jsonplaceholder.typicode.com/users,
transform to extract names and emails,
filter users with .biz emails,
output as JSON
```

**What happens:**
- API Call → Fetch users
- Transform → Extract fields
- Transform → Filter by domain
- Output → Final JSON

**Expected Result:**
Filtered list of users with .biz emails.

---

## 🎯 Manual Testing Workflows

### Test 1: Basic Connection

1. Drag **API Call** node to canvas
2. Configure URL: `https://jsonplaceholder.typicode.com/posts/1`
3. Drag **Output** node below it
4. Connect them
5. Click **Execute Workflow**

**Expected:** Single post object displayed

---

### Test 2: Data Transformation

1. Add **API Call** node
   - URL: `https://jsonplaceholder.typicode.com/users`
2. Add **Transform** node
   - Code: `data.map(u => ({ name: u.name, email: u.email }))`
3. Add **Output** node
4. Connect all three
5. Execute

**Expected:** Simplified user objects

---

### Test 3: Branching Logic

1. Add **API Call** node
   - URL: `https://jsonplaceholder.typicode.com/posts/1`
2. Add **Condition** node
   - Condition: `data.userId === 1`
3. Add two **Output** nodes
4. Connect:
   - API → Condition
   - Condition (right/true) → Output 1
   - Condition (left/false) → Output 2
5. Execute

**Expected:** Output 1 receives data (userId is 1)

---

## 🧪 Advanced Testing

### Test 4: Multiple Transformations

**Workflow:**
```
API Call (users)
    ↓
Transform (extract names)
    ↓
Transform (sort alphabetically)
    ↓
Transform (take first 5)
    ↓
Output
```

**Transformations:**
1. `data.map(u => u.name)`
2. `data.sort()`
3. `data.slice(0, 5)`

**Expected:** First 5 names alphabetically

---

### Test 5: Error Handling

**Workflow:**
```
API Call (invalid URL)
    ↓
Output
```

**URL:** `https://invalid-url-that-does-not-exist.com/api`

**Expected:** Error message in console, workflow fails gracefully

---

### Test 6: Complex Condition

**Workflow:**
```
API Call (todos)
    ↓
Transform (count completed)
    ↓
Condition (more than 50% complete)
    ↓
Output
```

**Transform:** 
```javascript
{
  total: data.length,
  completed: data.filter(t => t.completed).length,
  percentage: (data.filter(t => t.completed).length / data.length) * 100
}
```

**Condition:** `data.percentage > 50`

**Expected:** Branching based on completion rate

---

## 📊 Performance Testing

### Test 7: Large Dataset

**API:** `https://jsonplaceholder.typicode.com/photos` (5000 items)

**Workflow:**
```
API Call (photos)
    ↓
Transform (extract IDs)
    ↓
Transform (count)
    ↓
Output
```

**Expected:** Handles large dataset smoothly

---

### Test 8: Multiple API Calls

**Workflow:**
```
API Call (users)
    ↓
Transform (extract first user ID)
    ↓
API Call (posts by user)
    ↓
Output
```

**Transform:** `data[0].id`

**API 2 URL:** `https://jsonplaceholder.typicode.com/posts?userId=${data}`

**Expected:** Sequential API calls work

---

## 🎨 UI/UX Testing

### Test 9: Node Manipulation

1. Add 5 different node types
2. Move them around
3. Connect in various patterns
4. Delete some connections
5. Delete some nodes
6. Reconnect differently

**Expected:** Smooth interactions, no crashes

---

### Test 10: Zoom and Pan

1. Create a large workflow (10+ nodes)
2. Zoom in/out using mouse wheel
3. Pan by dragging background
4. Use minimap to navigate
5. Use fit view button

**Expected:** Smooth navigation

---

## 🐛 Edge Case Testing

### Test 11: Empty Workflow

1. Clear all nodes
2. Click Execute

**Expected:** Error message or warning

---

### Test 12: Disconnected Nodes

1. Add 3 nodes
2. Don't connect them
3. Execute

**Expected:** Only connected nodes execute

---

### Test 13: Circular Reference

1. Add 3 nodes in a circle
2. Connect: A → B → C → A
3. Execute

**Expected:** Cycle detection error

---

### Test 14: Invalid Transformation

**Transform Code:** `this is not valid javascript`

**Expected:** Error caught and displayed

---

### Test 15: Missing Configuration

1. Add API Call node
2. Leave URL empty
3. Execute

**Expected:** Validation error

---

## 📝 Checklist for Complete Testing

- [ ] AI generation works
- [ ] Manual node creation works
- [ ] Drag and drop works
- [ ] Node connections work
- [ ] Node deletion works
- [ ] Edge deletion works
- [ ] Workflow execution works
- [ ] API calls succeed
- [ ] Transformations apply correctly
- [ ] Conditions branch properly
- [ ] Output displays results
- [ ] Console logs are clear
- [ ] Error handling works
- [ ] UI is responsive
- [ ] Zoom/pan works
- [ ] Minimap works
- [ ] Clear workflow works
- [ ] Multiple workflows work
- [ ] Large datasets work
- [ ] Invalid inputs handled

---

## 🎓 Learning Path

### Beginner (Day 1)
1. Try Demo 1-3
2. Understand basic nodes
3. Learn to connect nodes
4. Execute simple workflows

### Intermediate (Day 2)
1. Try Demo 4-5
2. Create custom transformations
3. Use conditional logic
4. Chain multiple operations

### Advanced (Day 3)
1. Try all advanced tests
2. Create complex workflows
3. Handle errors gracefully
4. Optimize performance

### Expert (Day 4+)
1. Integrate real AI
2. Add custom nodes
3. Build production workflows
4. Contribute improvements

---

## 🚨 Known Limitations

1. **AI Generation**: Currently simulated, not real AI
2. **Execution**: Runs in browser, limited by CORS
3. **Storage**: No persistence, workflows lost on refresh
4. **Collaboration**: Single user only
5. **Scheduling**: No automated execution

---

## 💡 Tips for Best Results

1. **Start Simple**: Test with basic workflows first
2. **Check Console**: Always monitor browser console
3. **Use Public APIs**: Test with free, open APIs
4. **Validate URLs**: Ensure APIs are accessible
5. **Test Incrementally**: Add one node at a time
6. **Save Work**: Export JSON before closing
7. **Read Logs**: Execution logs show everything
8. **Handle Errors**: Add conditions to check for errors

---

## 🎉 Success Criteria

You've mastered the AI Workflow Builder when you can:

✅ Create workflows using AI prompts
✅ Build workflows manually
✅ Connect nodes properly
✅ Write transformations
✅ Use conditional logic
✅ Execute workflows successfully
✅ Debug errors
✅ Handle edge cases
✅ Optimize performance
✅ Build production-ready workflows

---

## 📞 Need Help?

- Check QUICKSTART.md for basics
- Read EXAMPLES.md for inspiration
- Review INTEGRATION.md for AI setup
- See ARCHITECTURE.md for technical details
- Join xyflow Discord for support

Happy workflow building! 🚀
