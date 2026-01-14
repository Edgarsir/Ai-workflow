import { Node, Edge } from '@xyflow/react';

interface WorkflowResult {
  nodes: Node[];
  edges: Edge[];
}

// Simulated AI workflow generation
// In production, this would call an actual AI API (OpenAI, Anthropic, etc.)
export async function generateWorkflowFromPrompt(prompt: string): Promise<WorkflowResult> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  const lowerPrompt = prompt.toLowerCase();
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const logs: string[] = [];
  let yPosition = 200;
  const xPosition = 250;
  const spacing = 150;

  // Parse prompt and generate appropriate nodes
  let lastNodeId = '';

  // Check for AI/LLM keywords
  if (lowerPrompt.includes('ai') || lowerPrompt.includes('gpt') || lowerPrompt.includes('analyze') || lowerPrompt.includes('summarize')) {
    const aiNodeId = `ai-${Date.now()}`;
    nodes.push({
      id: aiNodeId,
      type: 'ai',
      position: { x: xPosition, y: yPosition },
      data: {
        label: 'AI Analysis',
        model: 'gpt-3.5-turbo',
        prompt: 'Analyze this data: {{data}}',
        temperature: 0.7,
        maxTokens: 1000,
      },
    });
    lastNodeId = aiNodeId;
    yPosition += spacing;
    logs.push('✅ Added AI/LLM node');
  }

  // Check for database keywords
  if (lowerPrompt.includes('database') || lowerPrompt.includes('mongodb') || lowerPrompt.includes('sql') || lowerPrompt.includes('query')) {
    const dbNodeId = `db-${Date.now()}`;
    nodes.push({
      id: dbNodeId,
      type: 'database',
      position: { x: xPosition, y: yPosition },
      data: {
        label: 'Database Query',
        dbType: lowerPrompt.includes('mongo') ? 'mongodb' : lowerPrompt.includes('postgres') ? 'postgresql' : 'mongodb',
        operation: 'find',
        connectionString: 'mongodb://localhost:27017/mydb',
        collection: 'items',
        query: '{}',
      },
    });
    lastNodeId = dbNodeId;
    yPosition += spacing;
    logs.push('✅ Added Database node');
  }

  // Check for file operations keywords
  if (lowerPrompt.includes('file') || lowerPrompt.includes('save to') || lowerPrompt.includes('read from')) {
    const fileNodeId = `file-${Date.now()}`;
    const operation = lowerPrompt.includes('read') ? 'read' : 'write';
    nodes.push({
      id: fileNodeId,
      type: 'file',
      position: { x: xPosition, y: yPosition },
      data: {
        label: operation === 'read' ? 'Read File' : 'Write File',
        operation,
        filePath: './data/output.json',
        format: lowerPrompt.includes('csv') ? 'csv' : 'json',
      },
    });
    lastNodeId = fileNodeId;
    yPosition += spacing;
    logs.push(`✅ Added File Operations node (${operation})`);
  }

  // Check for web scraping keywords
  if (lowerPrompt.includes('scrape') || lowerPrompt.includes('extract from') || lowerPrompt.includes('get content from')) {
    const scraperNodeId = `scraper-${Date.now()}`;
    const url = extractURL(prompt);
    nodes.push({
      id: scraperNodeId,
      type: 'webScraper',
      position: { x: xPosition, y: yPosition },
      data: {
        label: 'Scrape Website',
        url: url || 'https://example.com',
        selector: extractSelector(prompt),
        extractType: extractType(prompt),
        useCorsProxy: true,
      },
    });
    lastNodeId = scraperNodeId;
    yPosition += spacing;
    
    logs.push(`✅ Added Web Scraper node${url ? ` for ${url}` : ''}`);
  }
  // Check for HTTP/API keywords with auth
  else if (lowerPrompt.includes('http') || lowerPrompt.includes('authenticated') || lowerPrompt.includes('bearer') || lowerPrompt.includes('api key')) {
    const httpNodeId = `http-${Date.now()}`;
    nodes.push({
      id: httpNodeId,
      type: 'http',
      position: { x: xPosition, y: yPosition },
      data: {
        label: 'HTTP Request',
        url: extractURL(prompt) || 'https://api.example.com/data',
        method: 'GET',
        authType: lowerPrompt.includes('bearer') ? 'bearer' : lowerPrompt.includes('api key') ? 'apiKey' : 'none',
      },
    });
    lastNodeId = httpNodeId;
    yPosition += spacing;
  }
  // Check for API/fetch keywords
  else if (lowerPrompt.includes('fetch') || lowerPrompt.includes('api') || lowerPrompt.includes('get data')) {
    const apiNodeId = `api-${Date.now()}`;
    nodes.push({
      id: apiNodeId,
      type: 'apiCall',
      position: { x: xPosition, y: yPosition },
      data: {
        label: 'Fetch Data',
        url: extractURL(prompt) || 'https://api.example.com/data',
        method: 'GET',
      },
    });
    lastNodeId = apiNodeId;
    yPosition += spacing;
  }

  // Check for filter keywords
  if (lowerPrompt.includes('filter') || lowerPrompt.includes('where') || lowerPrompt.includes('only')) {
    const filterNodeId = `filter-${Date.now()}`;
    nodes.push({
      id: filterNodeId,
      type: 'filter',
      position: { x: xPosition, y: yPosition },
      data: {
        label: 'Filter Data',
        filterType: 'simple',
        field: '',
        operator: 'equals',
        value: '',
      },
    });
    
    if (lastNodeId) {
      edges.push({
        id: `${lastNodeId}-${filterNodeId}`,
        source: lastNodeId,
        target: filterNodeId,
      });
    }
    lastNodeId = filterNodeId;
    yPosition += spacing;
  }

  // Check for loop keywords
  if (lowerPrompt.includes('loop') || lowerPrompt.includes('each') || lowerPrompt.includes('iterate') || lowerPrompt.includes('repeat')) {
    const loopNodeId = `loop-${Date.now()}`;
    nodes.push({
      id: loopNodeId,
      type: 'loop',
      position: { x: xPosition, y: yPosition },
      data: {
        label: 'Loop',
        loopType: 'forEach',
        arrayPath: '',
        maxIterations: 100,
      },
    });
    
    if (lastNodeId) {
      edges.push({
        id: `${lastNodeId}-${loopNodeId}`,
        source: lastNodeId,
        target: loopNodeId,
      });
    }
    lastNodeId = loopNodeId;
    yPosition += spacing;
  }

  // Check for delay keywords
  if (lowerPrompt.includes('delay') || lowerPrompt.includes('wait') || lowerPrompt.includes('pause')) {
    const delayNodeId = `delay-${Date.now()}`;
    const duration = extractNumber(prompt) || 1;
    nodes.push({
      id: delayNodeId,
      type: 'delay',
      position: { x: xPosition, y: yPosition },
      data: {
        label: 'Delay',
        duration,
        unit: lowerPrompt.includes('minute') ? 'minutes' : lowerPrompt.includes('hour') ? 'hours' : 'seconds',
      },
    });
    
    if (lastNodeId) {
      edges.push({
        id: `${lastNodeId}-${delayNodeId}`,
        source: lastNodeId,
        target: delayNodeId,
      });
    }
    lastNodeId = delayNodeId;
    yPosition += spacing;
  }

  // Check for merge keywords
  if (lowerPrompt.includes('merge') || lowerPrompt.includes('combine') || lowerPrompt.includes('join')) {
    const mergeNodeId = `merge-${Date.now()}`;
    nodes.push({
      id: mergeNodeId,
      type: 'merge',
      position: { x: xPosition, y: yPosition },
      data: {
        label: 'Merge Data',
        mergeType: lowerPrompt.includes('join') ? 'join' : 'concat',
      },
    });
    
    if (lastNodeId) {
      edges.push({
        id: `${lastNodeId}-${mergeNodeId}`,
        source: lastNodeId,
        target: mergeNodeId,
      });
    }
    lastNodeId = mergeNodeId;
    yPosition += spacing;
  }

  // Check for transformation keywords
  if (lowerPrompt.includes('transform') || lowerPrompt.includes('convert') || lowerPrompt.includes('map')) {
    const transformNodeId = `transform-${Date.now()}`;
    nodes.push({
      id: transformNodeId,
      type: 'transform',
      position: { x: xPosition, y: yPosition },
      data: {
        label: 'Transform Data',
        transformation: extractTransformation(prompt),
      },
    });
    
    if (lastNodeId) {
      edges.push({
        id: `${lastNodeId}-${transformNodeId}`,
        source: lastNodeId,
        target: transformNodeId,
      });
    }
    lastNodeId = transformNodeId;
    yPosition += spacing;
  }

  // Check for condition keywords
  if (lowerPrompt.includes('if') || lowerPrompt.includes('condition') || lowerPrompt.includes('when') || lowerPrompt.includes('>') || lowerPrompt.includes('<')) {
    const conditionNodeId = `condition-${Date.now()}`;
    nodes.push({
      id: conditionNodeId,
      type: 'condition',
      position: { x: xPosition, y: yPosition },
      data: {
        label: 'Check Condition',
        condition: extractCondition(prompt),
      },
    });
    
    if (lastNodeId) {
      edges.push({
        id: `${lastNodeId}-${conditionNodeId}`,
        source: lastNodeId,
        target: conditionNodeId,
      });
    }
    lastNodeId = conditionNodeId;
    yPosition += spacing;
  }

  // Check for output keywords
  if (lowerPrompt.includes('send') || lowerPrompt.includes('email') || lowerPrompt.includes('output') || lowerPrompt.includes('save')) {
    const outputNodeId = `output-${Date.now()}`;
    const outputFormat = lowerPrompt.includes('email') ? 'email' : 
                        lowerPrompt.includes('webhook') ? 'webhook' : 
                        lowerPrompt.includes('csv') ? 'csv' : 'json';
    
    nodes.push({
      id: outputNodeId,
      type: 'output',
      position: { x: xPosition, y: yPosition },
      data: {
        label: 'Send Output',
        format: outputFormat,
      },
    });
    
    if (lastNodeId) {
      edges.push({
        id: `${lastNodeId}-${outputNodeId}`,
        source: lastNodeId,
        target: outputNodeId,
      });
    }
  }

  // If no nodes were generated, create a default workflow
  if (nodes.length === 0) {
    logs.push('⚠️ No specific workflow detected, creating default template');
    nodes.push(
      {
        id: 'api-default',
        type: 'apiCall',
        position: { x: xPosition, y: 200 },
        data: { label: 'API Call', url: 'https://jsonplaceholder.typicode.com/users', method: 'GET' },
      },
      {
        id: 'transform-default',
        type: 'transform',
        position: { x: xPosition, y: 350 },
        data: { label: 'Transform Data', transformation: 'data.slice(0, 5)' },
      },
      {
        id: 'output-default',
        type: 'output',
        position: { x: xPosition, y: 500 },
        data: { label: 'Output', format: 'json' },
      }
    );
    edges.push(
      { id: 'e1', source: 'api-default', target: 'transform-default' },
      { id: 'e2', source: 'transform-default', target: 'output-default' }
    );
  }

  // Log workflow generation summary
  if (logs.length > 0) {
    console.log('🤖 AI Workflow Generation Log:');
    logs.forEach(log => console.log(`  ${log}`));
  }

  return { nodes, edges };
}

function extractURL(prompt: string): string | null {
  // Try to match full URLs
  const urlMatch = prompt.match(/https?:\/\/[^\s,]+/);
  if (urlMatch) return urlMatch[0].replace(/[,\.\)]+$/, ''); // Remove trailing punctuation
  
  // Try to match domain names without protocol
  const domainMatch = prompt.match(/(?:from|scrape|visit|get)\s+([a-zA-Z0-9-]+\.[a-zA-Z0-9.-]+)/i);
  if (domainMatch) return `https://${domainMatch[1]}`;
  
  // Look for common website patterns
  if (prompt.includes('news.ycombinator')) return 'https://news.ycombinator.com';
  if (prompt.includes('github')) return 'https://github.com';
  if (prompt.includes('reddit')) return 'https://reddit.com';
  
  return null;
}

function extractTransformation(prompt: string): string {
  if (prompt.toLowerCase().includes('celsius')) {
    return 'data.map(item => ({ ...item, temp: (item.temp - 32) * 5/9 }))';
  }
  if (prompt.toLowerCase().includes('fahrenheit')) {
    return 'data.map(item => ({ ...item, temp: item.temp * 9/5 + 32 }))';
  }
  return 'data.map(item => item)';
}

function extractCondition(prompt: string): string {
  const match = prompt.match(/(?:if|when)\s+([^,\.]+)/i);
  if (match) {
    return match[1].trim();
  }
  
  if (prompt.includes('>')) {
    const parts = prompt.split('>');
    return `${parts[0].trim()} > ${parts[1].trim()}`;
  }
  
  return 'data.value > 0';
}

function extractSelector(prompt: string): string {
  // Look for CSS selector patterns
  const selectorMatch = prompt.match(/selector[:\s]+['"]([^'"]+)['"]/i);
  if (selectorMatch) return selectorMatch[1];
  
  const classMatch = prompt.match(/class[:\s]+['"]([^'"]+)['"]/i);
  if (classMatch) return `.${classMatch[1]}`;
  
  const idMatch = prompt.match(/id[:\s]+['"]([^'"]+)['"]/i);
  if (idMatch) return `#${idMatch[1]}`;
  
  // Common patterns
  if (prompt.toLowerCase().includes('title')) return 'h1, h2, .title';
  if (prompt.toLowerCase().includes('paragraph')) return 'p';
  if (prompt.toLowerCase().includes('link')) return 'a';
  if (prompt.toLowerCase().includes('image')) return 'img';
  
  return ''; // Empty means get all content
}

function extractType(prompt: string): string {
  const lower = prompt.toLowerCase();
  
  if (lower.includes('email') && lower.includes('phone')) return 'contacts';
  if (lower.includes('contact')) return 'contacts';
  if (lower.includes('email')) return 'emails';
  if (lower.includes('phone') || lower.includes('mobile') || lower.includes('number')) return 'phones';
  if (lower.includes('link')) return 'links';
  if (lower.includes('image')) return 'images';
  if (lower.includes('metadata') || lower.includes('meta')) return 'metadata';
  if (lower.includes('html')) return 'html';
  
  return 'text'; // Default to text
}

function extractNumber(prompt: string): number | null {
  const match = prompt.match(/\d+/);
  return match ? parseInt(match[0]) : null;
}
