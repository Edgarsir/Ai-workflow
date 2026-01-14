# Example Workflows

Here are some ready-to-use workflow examples you can try with the AI Workflow Builder.

## 1. Weather Alert System

**AI Prompt:**
```
Fetch weather data from https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m, 
check if temperature is greater than 25, and send email notification
```

**Manual Setup:**
1. API Call Node → URL: `https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m`
2. Transform Node → `data.current.temperature_2m`
3. Condition Node → `data > 25`
4. Output Node → Format: Email

## 2. User Data Pipeline

**AI Prompt:**
```
Get users from https://jsonplaceholder.typicode.com/users, 
filter users with email containing 'biz', 
transform to only include name and email, 
output as JSON
```

**Expected Result:**
- Fetches user data
- Filters by email domain
- Transforms to simplified format
- Outputs clean JSON

## 3. Todo List Processor

**AI Prompt:**
```
Fetch todos from https://jsonplaceholder.typicode.com/todos,
filter completed todos,
count the total,
output the count
```

**Manual Setup:**
1. API Call → GET `https://jsonplaceholder.typicode.com/todos`
2. Transform → `data.filter(todo => todo.completed)`
3. Transform → `{ total: data.length, items: data }`
4. Output → JSON

## 4. Multi-API Integration

**AI Prompt:**
```
Get posts from API, for each post get comments, 
combine them, and save as JSON
```

**Complex Workflow:**
1. API Call → Fetch posts
2. Transform → Extract post IDs
3. API Call → Fetch comments for each post
4. Transform → Merge posts with comments
5. Output → JSON

## 5. Data Validation Pipeline

**AI Prompt:**
```
Fetch user data, check if age is over 18, 
if yes send to approval queue, 
if no send rejection email
```

**Branching Logic:**
1. API Call → Get user data
2. Condition → `data.age >= 18`
3. Output (True branch) → Webhook to approval
4. Output (False branch) → Email rejection

## 6. E-commerce Order Processing

**AI Prompt:**
```
Get order from API, check if total is greater than 1000,
if yes apply 10% discount and send to premium fulfillment,
if no send to standard fulfillment
```

**Business Logic:**
1. API Call → Fetch order
2. Condition → `data.total > 1000`
3. Transform (True) → `{ ...data, total: data.total * 0.9, type: 'premium' }`
4. Transform (False) → `{ ...data, type: 'standard' }`
5. Output → Webhook

## 7. Real-time Data Monitoring

**AI Prompt:**
```
Fetch server metrics from monitoring API,
check if CPU usage is above 80%,
send alert if true
```

**Monitoring Setup:**
1. API Call → GET metrics endpoint
2. Transform → Extract CPU usage
3. Condition → `data.cpu > 80`
4. Output → Email/Slack alert

## 8. Content Aggregation

**AI Prompt:**
```
Get blog posts from API, 
filter posts from last 7 days,
transform to RSS format,
output as XML
```

**Content Pipeline:**
1. API Call → Fetch posts
2. Transform → Filter by date
3. Transform → Convert to RSS
4. Output → XML

## 9. Payment Processing

**AI Prompt:**
```
Get payment details, validate amount is positive,
if valid process payment and send confirmation,
if invalid send error notification
```

**Payment Flow:**
1. API Call → Get payment
2. Condition → `data.amount > 0 && data.currency`
3. API Call (True) → Process payment
4. Output → Confirmation email

## 10. Data Enrichment

**AI Prompt:**
```
Fetch user list, for each user get their location data,
merge the data, calculate distance from headquarters,
output enriched data
```

**Enrichment Pipeline:**
1. API Call → Get users
2. API Call → Get location data
3. Transform → Merge datasets
4. Transform → Calculate distances
5. Output → JSON

## Testing with Real APIs

### Free Public APIs for Testing:

1. **JSONPlaceholder** (Fake REST API)
   - Users: `https://jsonplaceholder.typicode.com/users`
   - Posts: `https://jsonplaceholder.typicode.com/posts`
   - Todos: `https://jsonplaceholder.typicode.com/todos`

2. **Open-Meteo** (Weather)
   - `https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m`

3. **REST Countries**
   - `https://restcountries.com/v3.1/all`

4. **Cat Facts**
   - `https://catfact.ninja/fact`

5. **Random User**
   - `https://randomuser.me/api/`

## Advanced Transformations

### Temperature Conversion
```javascript
data.map(item => ({
  ...item,
  celsius: (item.fahrenheit - 32) * 5/9
}))
```

### Data Filtering
```javascript
data.filter(item => item.status === 'active' && item.age > 18)
```

### Data Aggregation
```javascript
{
  total: data.length,
  sum: data.reduce((acc, item) => acc + item.value, 0),
  average: data.reduce((acc, item) => acc + item.value, 0) / data.length
}
```

### Array Mapping
```javascript
data.map(({ id, name, email }) => ({ id, name, email }))
```

### Nested Data Extraction
```javascript
data.map(item => ({
  id: item.id,
  userName: item.user.name,
  address: `${item.user.address.street}, ${item.user.address.city}`
}))
```

## Condition Examples

### Numeric Comparison
```javascript
data.temperature > 30
data.price >= 100 && data.price <= 500
```

### String Matching
```javascript
data.email.includes('@company.com')
data.status === 'active'
```

### Array Checks
```javascript
data.tags.includes('urgent')
data.items.length > 0
```

### Complex Logic
```javascript
(data.age >= 18 && data.country === 'US') || data.verified === true
```

## Tips for Building Workflows

1. **Start Simple**: Begin with a single API call and output
2. **Test Each Node**: Execute after adding each node to verify
3. **Use Console**: Check browser console for detailed logs
4. **Handle Errors**: Add condition nodes to check for errors
5. **Transform Gradually**: Break complex transformations into steps
6. **Save Often**: Export your workflow JSON regularly
7. **Use Real Data**: Test with actual API responses
8. **Document Logic**: Add comments in transformation code

## Common Patterns

### ETL (Extract, Transform, Load)
```
API Call → Transform → Transform → Output
```

### Conditional Processing
```
API Call → Condition → [True: Process A] [False: Process B]
```

### Data Enrichment
```
API Call 1 → API Call 2 → Transform (merge) → Output
```

### Validation Pipeline
```
API Call → Condition (validate) → Transform → Output
```

### Multi-step Processing
```
API Call → Transform → API Call → Transform → Output
```
