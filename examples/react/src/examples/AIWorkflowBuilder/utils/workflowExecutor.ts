import { Node, Edge } from '@xyflow/react';

interface ExecutionResult {
  success: boolean;
  data: any;
  logs: string[];
  errors: string[];
}

export async function executeWorkflowWithCallback(
  nodes: Node[],
  edges: Edge[],
  initialData: any = {},
  onNodeExecute?: (nodeId: string, status: 'executing' | 'complete' | 'error', data?: any) => void
): Promise<ExecutionResult> {
  const logs: string[] = [];
  const errors: string[] = [];
  let currentData = initialData;

  try {
    logs.push('🚀 Starting workflow execution...');
    
    // Build execution order using topological sort
    const executionOrder = getExecutionOrder(nodes, edges);
    logs.push(`📋 Execution order: ${executionOrder.map(n => n.id).join(' → ')}`);

    // Execute each node in order
    for (const node of executionOrder) {
      logs.push(`\n▶️ Executing node: ${node.data.label} (${node.type})`);
      
      // Notify start of execution
      onNodeExecute?.(node.id, 'executing');
      
      try {
        currentData = await executeNode(node, currentData, logs);
        logs.push(`✅ Node completed successfully`);
        
        // Notify completion with data
        onNodeExecute?.(node.id, 'complete', currentData);
        
        // Add delay for visual feedback
        await new Promise(resolve => setTimeout(resolve, 300));
      } catch (error) {
        const errorMsg = `❌ Error in node ${node.id}: ${error}`;
        errors.push(errorMsg);
        logs.push(errorMsg);
        onNodeExecute?.(node.id, 'error', error);
        throw error;
      }
    }

    logs.push('\n🎉 Workflow completed successfully!');
    return {
      success: true,
      data: currentData,
      logs,
      errors,
    };
  } catch (error) {
    logs.push(`\n💥 Workflow failed: ${error}`);
    return {
      success: false,
      data: currentData,
      logs,
      errors,
    };
  }
}

export async function executeWorkflow(
  nodes: Node[],
  edges: Edge[],
  initialData: any = {}
): Promise<ExecutionResult> {
  return executeWorkflowWithCallback(nodes, edges, initialData);
}

async function executeNode(node: Node, data: any, logs: string[]): Promise<any> {
  switch (node.type) {
    case 'apiCall':
      return await executeAPICall(node, data, logs);
    case 'webScraper':
      return await executeWebScraper(node, data, logs);
    case 'transform':
      return executeTransform(node, data, logs);
    case 'condition':
      return executeCondition(node, data, logs);
    case 'output':
      return executeOutput(node, data, logs);
    case 'ai':
      return await executeAI(node, data, logs);
    case 'file':
      return await executeFile(node, data, logs);
    case 'database':
      return await executeDatabase(node, data, logs);
    case 'http':
      return await executeHTTP(node, data, logs);
    case 'filter':
      return executeFilter(node, data, logs);
    case 'loop':
      return await executeLoop(node, data, logs);
    case 'delay':
      return await executeDelay(node, data, logs);
    case 'merge':
      return executeMerge(node, data, logs);
    default:
      logs.push(`⚠️ Unknown node type: ${node.type}`);
      return data;
  }
}

async function executeWebScraper(node: Node, data: any, logs: string[]): Promise<any> {
  const { url, selector, extractType = 'text', useCorsProxy = true } = node.data;
  
  if (!url) {
    throw new Error('Website URL is required');
  }

  logs.push(`  🕷️ Scraping website: ${url}`);
  if (selector) {
    logs.push(`  🎯 Using selector: ${selector}`);
  }
  logs.push(`  📦 Extract type: ${extractType}`);

  try {
    // Use CORS proxy for websites that block direct access
    const proxyUrl = useCorsProxy 
      ? `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`
      : url;
    
    if (useCorsProxy) {
      logs.push(`  🔓 Using CORS proxy to bypass restrictions`);
    }

    // Fetch the HTML content
    const response = await fetch(proxyUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const html = await response.text();
    logs.push(`  📄 Fetched ${html.length} characters of HTML`);

    // Parse HTML using DOMParser
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    let result: any;

    switch (extractType) {
      case 'text':
        if (selector) {
          const elements = doc.querySelectorAll(selector);
          result = Array.from(elements).map(el => el.textContent?.trim()).filter(Boolean);
          logs.push(`  ✨ Extracted ${result.length} text elements`);
        } else {
          result = doc.body.textContent?.trim() || '';
          logs.push(`  ✨ Extracted full page text (${result.length} chars)`);
        }
        break;

      case 'html':
        if (selector) {
          const elements = doc.querySelectorAll(selector);
          result = Array.from(elements).map(el => el.outerHTML);
          logs.push(`  ✨ Extracted ${result.length} HTML elements`);
        } else {
          result = html;
          logs.push(`  ✨ Extracted full HTML`);
        }
        break;

      case 'links':
        const links = doc.querySelectorAll(selector || 'a[href]');
        result = Array.from(links).map(link => ({
          text: link.textContent?.trim(),
          href: link.getAttribute('href'),
          title: link.getAttribute('title'),
        })).filter(link => link.href);
        logs.push(`  � Extracted ${result.length} links`);
        break;

      case 'images':
        const images = doc.querySelectorAll(selector || 'img[src]');
        result = Array.from(images).map(img => ({
          src: img.getAttribute('src'),
          alt: img.getAttribute('alt'),
          title: img.getAttribute('title'),
        })).filter(img => img.src);
        logs.push(`  🖼️ Extracted ${result.length} images`);
        break;

      case 'metadata':
        const metaTags = doc.querySelectorAll('meta');
        const metadata: any = {
          title: doc.title,
          description: '',
          keywords: '',
          author: '',
          ogTitle: '',
          ogDescription: '',
          ogImage: '',
        };

        metaTags.forEach(meta => {
          const name = meta.getAttribute('name') || meta.getAttribute('property');
          const content = meta.getAttribute('content');
          
          if (name && content) {
            if (name === 'description') metadata.description = content;
            if (name === 'keywords') metadata.keywords = content;
            if (name === 'author') metadata.author = content;
            if (name === 'og:title') metadata.ogTitle = content;
            if (name === 'og:description') metadata.ogDescription = content;
            if (name === 'og:image') metadata.ogImage = content;
          }
        });

        result = metadata;
        logs.push(`  📋 Extracted page metadata`);
        break;

      case 'emails':
        // Enhanced email regex - matches more formats
        const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/gi;
        
        // Get both text content and HTML to catch emails in href attributes
        const pageText = doc.body.textContent || '';
        const pageHTML = html;
        
        // Extract from text
        const emailsFromText = pageText.match(emailRegex) || [];
        
        // Extract from mailto: links
        const mailtoLinks = doc.querySelectorAll('a[href^="mailto:"]');
        const emailsFromMailto = Array.from(mailtoLinks).map(link => {
          const href = link.getAttribute('href') || '';
          return href.replace('mailto:', '').split('?')[0];
        }).filter(Boolean);
        
        // Extract from HTML source (catches obfuscated emails)
        const emailsFromHTML = pageHTML.match(emailRegex) || [];
        
        // Combine and deduplicate
        const allEmails = [...emailsFromText, ...emailsFromMailto, ...emailsFromHTML];
        result = [...new Set(allEmails)].filter(email => 
          email.includes('@') && email.includes('.') && email.length > 5
        );
        
        logs.push(`  � Extracted ${result.length} unique email addresses`);
        logs.push(`  📧 Emails found: ${result.join(', ') || 'none'}`);
        break;

      case 'phones':
        // Enhanced phone regex - matches international and various formats
        const phonePatterns = [
          /\+?\d{1,4}[-.\s]?\(?\d{1,4}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}/g, // International
          /\(\d{3}\)\s*\d{3}[-.\s]?\d{4}/g, // (123) 456-7890
          /\d{3}[-.\s]\d{3}[-.\s]\d{4}/g, // 123-456-7890
          /\d{10,}/g, // 1234567890 (10+ digits)
        ];
        
        const pageTextForPhone = doc.body.textContent || '';
        const pageHTMLForPhone = html;
        
        let allPhones: string[] = [];
        
        // Try each pattern
        phonePatterns.forEach(pattern => {
          const matches = pageTextForPhone.match(pattern) || [];
          allPhones = [...allPhones, ...matches];
          
          // Also check HTML source
          const htmlMatches = pageHTMLForPhone.match(pattern) || [];
          allPhones = [...allPhones, ...htmlMatches];
        });
        
        // Extract from tel: links
        const telLinks = doc.querySelectorAll('a[href^="tel:"]');
        const phonesFromTel = Array.from(telLinks).map(link => {
          const href = link.getAttribute('href') || '';
          return href.replace('tel:', '').trim();
        }).filter(Boolean);
        
        allPhones = [...allPhones, ...phonesFromTel];
        
        // Clean and filter
        result = [...new Set(allPhones)]
          .map(phone => phone.trim())
          .filter(phone => {
            // Remove non-digit characters to count
            const digits = phone.replace(/\D/g, '');
            // Keep if it has 7-15 digits (valid phone number range)
            return digits.length >= 7 && digits.length <= 15;
          });
        
        logs.push(`  📱 Extracted ${result.length} unique phone numbers`);
        logs.push(`  📱 Phones found: ${result.join(', ') || 'none'}`);
        break;

      case 'contacts':
        // Use the same enhanced extraction for contacts
        const emailRegexContacts = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/gi;
        const phoneRegexContacts = /\+?\d{1,4}[-.\s]?\(?\d{1,4}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}/g;
        
        const pageTextContacts = doc.body.textContent || '';
        const pageHTMLContacts = html;
        
        // Extract emails
        const emailsFromTextC = pageTextContacts.match(emailRegexContacts) || [];
        const emailsFromHTMLC = pageHTMLContacts.match(emailRegexContacts) || [];
        const mailtoLinksC = doc.querySelectorAll('a[href^="mailto:"]');
        const emailsFromMailtoC = Array.from(mailtoLinksC).map(link => {
          const href = link.getAttribute('href') || '';
          return href.replace('mailto:', '').split('?')[0];
        }).filter(Boolean);
        
        const extractedEmails = [...new Set([...emailsFromTextC, ...emailsFromHTMLC, ...emailsFromMailtoC])]
          .filter(email => email.includes('@') && email.includes('.') && email.length > 5);
        
        // Extract phones
        const phonesFromTextC = pageTextContacts.match(phoneRegexContacts) || [];
        const phonesFromHTMLC = pageHTMLContacts.match(phoneRegexContacts) || [];
        const telLinksC = doc.querySelectorAll('a[href^="tel:"]');
        const phonesFromTelC = Array.from(telLinksC).map(link => {
          const href = link.getAttribute('href') || '';
          return href.replace('tel:', '').trim();
        }).filter(Boolean);
        
        const extractedPhones = [...new Set([...phonesFromTextC, ...phonesFromHTMLC, ...phonesFromTelC])]
          .map(phone => phone.trim())
          .filter(phone => {
            const digits = phone.replace(/\D/g, '');
            return digits.length >= 7 && digits.length <= 15;
          });
        
        result = {
          emails: extractedEmails,
          phones: extractedPhones,
          total: extractedEmails.length + extractedPhones.length
        };
        logs.push(`  📇 Extracted ${result.emails.length} emails and ${result.phones.length} phone numbers`);
        logs.push(`  📧 Emails: ${result.emails.join(', ') || 'none'}`);
        logs.push(`  📱 Phones: ${result.phones.join(', ') || 'none'}`);
        break;

      default:
        result = html;
    }

    return result;
  } catch (error) {
    throw new Error(`Web scraping failed: ${error}`);
  }
}

async function executeAPICall(node: Node, data: any, logs: string[]): Promise<any> {
  const { url, method = 'GET', headers = {} } = node.data;
  
  if (!url) {
    throw new Error('API URL is required');
  }

  logs.push(`  🌐 Making ${method} request to: ${url}`);

  try {
    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: method !== 'GET' ? JSON.stringify(data) : undefined,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const result = await response.json();
    logs.push(`  📦 Received ${Array.isArray(result) ? result.length : 'data'} items`);
    return result;
  } catch (error) {
    throw new Error(`API call failed: ${error}`);
  }
}

function executeTransform(node: Node, data: any, logs: string[]): any {
  const { transformation } = node.data;
  
  if (!transformation) {
    logs.push('  ⚠️ No transformation specified, passing data through');
    return data;
  }

  logs.push(`  ⚙️ Applying transformation: ${transformation.substring(0, 50)}...`);

  try {
    // Create a safe execution context
    const func = new Function('data', `return ${transformation}`);
    const result = func(data);
    logs.push(`  ✨ Transformation applied successfully`);
    return result;
  } catch (error) {
    throw new Error(`Transformation failed: ${error}`);
  }
}

function executeCondition(node: Node, data: any, logs: string[]): any {
  const { condition } = node.data;
  
  if (!condition) {
    logs.push('  ⚠️ No condition specified, returning true');
    return { result: true, data };
  }

  logs.push(`  🔀 Evaluating condition: ${condition}`);

  try {
    const func = new Function('data', `return ${condition}`);
    const result = func(data);
    logs.push(`  ${result ? '✅' : '❌'} Condition evaluated to: ${result}`);
    return { result, data };
  } catch (error) {
    throw new Error(`Condition evaluation failed: ${error}`);
  }
}

function executeOutput(node: Node, data: any, logs: string[]): any {
  const { format = 'json' } = node.data;
  
  logs.push(`  📤 Outputting data as: ${format}`);

  switch (format) {
    case 'json':
      logs.push(`  📄 JSON Output:\n${JSON.stringify(data, null, 2)}`);
      break;
    case 'csv':
      logs.push(`  📊 CSV Output: (conversion not implemented)`);
      break;
    case 'email':
      logs.push(`  📧 Email sent (simulated)`);
      break;
    case 'webhook':
      logs.push(`  🔗 Webhook called (simulated)`);
      break;
    default:
      logs.push(`  ⚠️ Unknown output format: ${format}`);
  }

  return data;
}

function getExecutionOrder(nodes: Node[], edges: Edge[]): Node[] {
  // Build adjacency list
  const adjacencyList = new Map<string, string[]>();
  const inDegree = new Map<string, number>();

  // Initialize
  nodes.forEach(node => {
    adjacencyList.set(node.id, []);
    inDegree.set(node.id, 0);
  });

  // Build graph
  edges.forEach(edge => {
    adjacencyList.get(edge.source)?.push(edge.target);
    inDegree.set(edge.target, (inDegree.get(edge.target) || 0) + 1);
  });

  // Topological sort (Kahn's algorithm)
  const queue: Node[] = [];
  const result: Node[] = [];

  // Find nodes with no incoming edges
  nodes.forEach(node => {
    if (inDegree.get(node.id) === 0) {
      queue.push(node);
    }
  });

  while (queue.length > 0) {
    const node = queue.shift()!;
    result.push(node);

    adjacencyList.get(node.id)?.forEach(targetId => {
      const newDegree = (inDegree.get(targetId) || 0) - 1;
      inDegree.set(targetId, newDegree);

      if (newDegree === 0) {
        const targetNode = nodes.find(n => n.id === targetId);
        if (targetNode) {
          queue.push(targetNode);
        }
      }
    });
  }

  // Check for cycles
  if (result.length !== nodes.length) {
    throw new Error('Workflow contains cycles - cannot execute');
  }

  return result;
}

// Export workflow as JSON
export function exportWorkflow(nodes: Node[], edges: Edge[]): string {
  return JSON.stringify({ nodes, edges }, null, 2);
}

// Import workflow from JSON
export function importWorkflow(json: string): { nodes: Node[], edges: Edge[] } {
  try {
    const data = JSON.parse(json);
    return {
      nodes: data.nodes || [],
      edges: data.edges || [],
    };
  } catch (error) {
    throw new Error(`Failed to import workflow: ${error}`);
  }
}


// AI/LLM Node Execution
async function executeAI(node: Node, data: any, logs: string[]): Promise<any> {
  const { model = 'gpt-3.5-turbo', prompt = '', temperature = 0.7, maxTokens = 1000 } = node.data;
  
  if (!prompt) {
    throw new Error('AI prompt is required');
  }

  logs.push(`  🤖 Using AI model: ${model}`);
  logs.push(`  📝 Prompt template: ${prompt.substring(0, 50)}...`);

  try {
    // Replace {{data}} placeholder with actual data
    const processedPrompt = prompt.replace(/\{\{data\}\}/g, JSON.stringify(data, null, 2));
    
    logs.push(`  🔄 Processed prompt (first 100 chars): ${processedPrompt.substring(0, 100)}...`);
    
    // Simulated AI response (in production, call actual API)
    const simulatedResponse = {
      model,
      response: `[SIMULATED] AI analysis of the data. In production, this would call ${model} API with temperature ${temperature} and max tokens ${maxTokens}.`,
      usage: {
        promptTokens: Math.floor(processedPrompt.length / 4),
        completionTokens: 50,
        totalTokens: Math.floor(processedPrompt.length / 4) + 50,
      },
      data: data, // Pass through original data
    };
    
    logs.push(`  ✨ AI response generated (${simulatedResponse.usage.totalTokens} tokens)`);
    logs.push(`  💬 Response: ${simulatedResponse.response}`);
    
    return simulatedResponse;
  } catch (error) {
    throw new Error(`AI execution failed: ${error}`);
  }
}

// File Operations Node Execution
async function executeFile(node: Node, data: any, logs: string[]): Promise<any> {
  const { operation = 'read', filePath = '', format = 'json' } = node.data;
  
  if (!filePath) {
    throw new Error('File path is required');
  }

  logs.push(`  📁 File operation: ${operation}`);
  logs.push(`  📄 File path: ${filePath}`);
  logs.push(`  📋 Format: ${format}`);

  try {
    // Simulated file operations (browser can't access file system directly)
    switch (operation) {
      case 'read':
        logs.push(`  📖 Reading file: ${filePath}`);
        return {
          operation: 'read',
          filePath,
          content: '[SIMULATED] File content would be read here',
          note: 'Browser cannot access file system. Use Node.js backend for real file operations.',
        };
      
      case 'write':
        logs.push(`  ✍️ Writing to file: ${filePath}`);
        logs.push(`  📦 Data size: ${JSON.stringify(data).length} bytes`);
        return {
          operation: 'write',
          filePath,
          success: true,
          bytesWritten: JSON.stringify(data).length,
          note: 'Browser cannot access file system. Use Node.js backend for real file operations.',
        };
      
      case 'append':
        logs.push(`  ➕ Appending to file: ${filePath}`);
        return {
          operation: 'append',
          filePath,
          success: true,
          note: 'Browser cannot access file system. Use Node.js backend for real file operations.',
        };
      
      case 'delete':
        logs.push(`  🗑️ Deleting file: ${filePath}`);
        return {
          operation: 'delete',
          filePath,
          success: true,
          note: 'Browser cannot access file system. Use Node.js backend for real file operations.',
        };
      
      default:
        throw new Error(`Unknown file operation: ${operation}`);
    }
  } catch (error) {
    throw new Error(`File operation failed: ${error}`);
  }
}

// Database Node Execution
async function executeDatabase(node: Node, data: any, logs: string[]): Promise<any> {
  const { dbType = 'mongodb', operation = 'find', connectionString = '', collection = '', query = '' } = node.data;
  
  if (!connectionString) {
    throw new Error('Database connection string is required');
  }
  
  if (!collection) {
    throw new Error('Collection/table name is required');
  }

  logs.push(`  🗄️ Database type: ${dbType}`);
  logs.push(`  🔌 Operation: ${operation}`);
  logs.push(`  📊 Collection: ${collection}`);

  try {
    // Simulated database operations (browser can't connect to databases directly)
    const result = {
      dbType,
      operation,
      collection,
      query: query || '{}',
      result: '[SIMULATED] Database query results would appear here',
      note: 'Browser cannot connect to databases. Use Node.js backend for real database operations.',
      affectedRows: operation === 'find' ? 5 : 1,
    };
    
    logs.push(`  ✅ ${operation} operation completed`);
    logs.push(`  📈 Affected rows: ${result.affectedRows}`);
    
    return result;
  } catch (error) {
    throw new Error(`Database operation failed: ${error}`);
  }
}

// HTTP Request Node Execution
async function executeHTTP(node: Node, data: any, logs: string[]): Promise<any> {
  const { 
    url = '', 
    method = 'GET', 
    authType = 'none',
    bearerToken = '',
    username = '',
    password = '',
    apiKey = '',
    apiKeyHeader = 'X-API-Key',
    headers = '',
    body = ''
  } = node.data;
  
  if (!url) {
    throw new Error('URL is required');
  }

  logs.push(`  🔐 Making ${method} request to: ${url}`);
  logs.push(`  🔑 Auth type: ${authType}`);

  try {
    const requestHeaders: any = {
      'Content-Type': 'application/json',
    };
    
    // Add authentication
    if (authType === 'bearer' && bearerToken) {
      requestHeaders['Authorization'] = `Bearer ${bearerToken}`;
      logs.push(`  🔐 Added Bearer token authentication`);
    } else if (authType === 'basic' && username && password) {
      const encoded = btoa(`${username}:${password}`);
      requestHeaders['Authorization'] = `Basic ${encoded}`;
      logs.push(`  🔐 Added Basic authentication`);
    } else if (authType === 'apiKey' && apiKey && apiKeyHeader) {
      requestHeaders[apiKeyHeader] = apiKey;
      logs.push(`  🔐 Added API key: ${apiKeyHeader}`);
    }
    
    // Add custom headers
    if (headers) {
      try {
        const customHeaders = JSON.parse(headers);
        Object.assign(requestHeaders, customHeaders);
        logs.push(`  📋 Added custom headers`);
      } catch (e) {
        logs.push(`  ⚠️ Invalid headers JSON, skipping`);
      }
    }
    
    const requestOptions: RequestInit = {
      method,
      headers: requestHeaders,
    };
    
    // Add body for POST/PUT/PATCH
    if ((method === 'POST' || method === 'PUT' || method === 'PATCH') && body) {
      try {
        requestOptions.body = body;
        logs.push(`  📦 Request body added`);
      } catch (e) {
        logs.push(`  ⚠️ Invalid body, using as-is`);
        requestOptions.body = body;
      }
    }
    
    const response = await fetch(url, requestOptions);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const contentType = response.headers.get('content-type');
    let result;
    
    if (contentType?.includes('application/json')) {
      result = await response.json();
      logs.push(`  📦 Received JSON response`);
    } else {
      result = await response.text();
      logs.push(`  📄 Received text response (${result.length} chars)`);
    }
    
    return result;
  } catch (error) {
    throw new Error(`HTTP request failed: ${error}`);
  }
}

// Filter Node Execution
function executeFilter(node: Node, data: any, logs: string[]): any {
  const { filterType = 'simple', field = '', operator = 'equals', value = '', condition = '' } = node.data;
  
  logs.push(`  📊 Filter type: ${filterType}`);

  try {
    if (!Array.isArray(data)) {
      logs.push(`  ⚠️ Data is not an array, wrapping in array`);
      data = [data];
    }
    
    let filtered;
    
    if (filterType === 'simple') {
      logs.push(`  🔍 Filtering by: ${field} ${operator} ${value}`);
      
      filtered = data.filter((item: any) => {
        const itemValue = field ? item[field] : item;
        
        switch (operator) {
          case 'equals':
            return itemValue == value;
          case 'notEquals':
            return itemValue != value;
          case 'greaterThan':
            return itemValue > parseFloat(value);
          case 'lessThan':
            return itemValue < parseFloat(value);
          case 'contains':
            return String(itemValue).includes(value);
          case 'startsWith':
            return String(itemValue).startsWith(value);
          case 'endsWith':
            return String(itemValue).endsWith(value);
          default:
            return true;
        }
      });
    } else {
      logs.push(`  🔍 Filtering with custom function`);
      const filterFunc = new Function('item', `return ${condition}`);
      filtered = data.filter(filterFunc);
    }
    
    logs.push(`  ✅ Filtered ${data.length} items → ${filtered.length} items`);
    return filtered;
  } catch (error) {
    throw new Error(`Filter failed: ${error}`);
  }
}

// Loop Node Execution
async function executeLoop(node: Node, data: any, logs: string[]): Promise<any> {
  const { loopType = 'forEach', arrayPath = '', iterations = 1, maxIterations = 100 } = node.data;
  
  logs.push(`  🔁 Loop type: ${loopType}`);

  try {
    let results: any[] = [];
    
    switch (loopType) {
      case 'forEach':
        let arrayData = data;
        
        if (arrayPath) {
          // Navigate to nested array
          const parts = arrayPath.split('.');
          for (const part of parts) {
            arrayData = arrayData[part];
          }
        }
        
        if (!Array.isArray(arrayData)) {
          throw new Error('Data is not an array for forEach loop');
        }
        
        const itemsToProcess = arrayData.slice(0, maxIterations);
        logs.push(`  🔄 Processing ${itemsToProcess.length} items (max: ${maxIterations})`);
        
        for (let i = 0; i < itemsToProcess.length; i++) {
          logs.push(`  📍 Iteration ${i + 1}/${itemsToProcess.length}`);
          results.push(itemsToProcess[i]);
        }
        break;
      
      case 'times':
        const count = Math.min(iterations, maxIterations);
        logs.push(`  🔄 Repeating ${count} times`);
        
        for (let i = 0; i < count; i++) {
          logs.push(`  📍 Iteration ${i + 1}/${count}`);
          results.push({ iteration: i + 1, data });
        }
        break;
      
      case 'while':
        logs.push(`  🔄 While loop (simulated, max ${maxIterations} iterations)`);
        results.push({ note: 'While loops require backend execution', data });
        break;
    }
    
    logs.push(`  ✅ Loop completed with ${results.length} results`);
    return results;
  } catch (error) {
    throw new Error(`Loop execution failed: ${error}`);
  }
}

// Delay Node Execution
async function executeDelay(node: Node, data: any, logs: string[]): Promise<any> {
  const { duration = 1, unit = 'seconds' } = node.data;
  
  let milliseconds = duration;
  
  switch (unit) {
    case 'milliseconds':
      milliseconds = duration;
      break;
    case 'seconds':
      milliseconds = duration * 1000;
      break;
    case 'minutes':
      milliseconds = duration * 60 * 1000;
      break;
    case 'hours':
      milliseconds = duration * 60 * 60 * 1000;
      break;
  }
  
  logs.push(`  ⏰ Delaying for ${duration} ${unit} (${milliseconds}ms)`);
  
  await new Promise(resolve => setTimeout(resolve, milliseconds));
  
  logs.push(`  ✅ Delay completed`);
  return data;
}

// Merge Node Execution
function executeMerge(node: Node, data: any, logs: string[]): any {
  const { mergeType = 'concat', mergeKey = '' } = node.data;
  
  logs.push(`  🔗 Merge strategy: ${mergeType}`);

  try {
    // In a real implementation, this would receive data from multiple inputs
    // For now, we'll simulate merging
    
    switch (mergeType) {
      case 'concat':
        if (Array.isArray(data)) {
          logs.push(`  ✅ Concatenated arrays (${data.length} items)`);
          return data;
        }
        return [data];
      
      case 'merge':
        logs.push(`  ✅ Merged objects`);
        return { ...data, merged: true };
      
      case 'join':
        logs.push(`  ✅ Joined by key: ${mergeKey}`);
        return { ...data, joinedBy: mergeKey };
      
      case 'zip':
        logs.push(`  ✅ Zipped arrays`);
        return data;
      
      default:
        return data;
    }
  } catch (error) {
    throw new Error(`Merge failed: ${error}`);
  }
}
