import { useCallback, useState } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Node,
  Edge,
  BackgroundVariant,
  Panel,
} from '@xyflow/react';
import APICallNode from './nodes/APICallNode';
import TransformNode from './nodes/TransformNode';
import ConditionNode from './nodes/ConditionNode';
import OutputNode from './nodes/OutputNode';
import WebScraperNode from './nodes/WebScraperNode';
import AINode from './nodes/AINode';
import FileNode from './nodes/FileNode';
import DatabaseNode from './nodes/DatabaseNode';
import HTTPNode from './nodes/HTTPNode';
import FilterNode from './nodes/FilterNode';
import LoopNode from './nodes/LoopNode';
import DelayNode from './nodes/DelayNode';
import MergeNode from './nodes/MergeNode';
import { generateWorkflowFromPrompt } from './utils/aiWorkflowGenerator';

import '@xyflow/react/dist/style.css';
import './styles.css';

const nodeTypes = {
  apiCall: APICallNode,
  webScraper: WebScraperNode,
  transform: TransformNode,
  condition: ConditionNode,
  output: OutputNode,
  ai: AINode,
  file: FileNode,
  database: DatabaseNode,
  http: HTTPNode,
  filter: FilterNode,
  loop: LoopNode,
  delay: DelayNode,
  merge: MergeNode,
};

const initialNodes: Node[] = [];

function AIWorkflowBuilder() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [executingNodeId, setExecutingNodeId] = useState<string | null>(null);
  const [executionResults, setExecutionResults] = useState<Record<string, any>>({});
  const [aiPrompt, setAiPrompt] = useState('');

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds: Edge[]) => addEdge(params, eds)),
    [setEdges]
  );

  const handleGenerateWorkflow = useCallback(async () => {
    if (!aiPrompt.trim()) return;
    
    setIsGenerating(true);
    try {
      const { nodes: newNodes, edges: newEdges } = await generateWorkflowFromPrompt(aiPrompt);
      
      // Add onChange and onDelete handlers to all generated nodes
      const nodesWithHandlers = newNodes.map(node => ({
        ...node,
        data: {
          ...node.data,
          onChange: (nodeId: string, newData: any) => {
            setNodes((nds) =>
              nds.map((n) =>
                n.id === nodeId ? { ...n, data: newData } : n
              )
            );
          },
          onDelete: (nodeId: string) => {
            setNodes((nds) => nds.filter((n) => n.id !== nodeId));
            setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
          },
        },
      }));
      
      setNodes(nodesWithHandlers);
      setEdges(newEdges);
    } catch (error) {
      console.error('Failed to generate workflow:', error);
      alert('Failed to generate workflow. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, [aiPrompt, setNodes, setEdges]);

  const handleAddNode = useCallback((type: string) => {
    const newNode: Node = {
      id: `${type}-${Date.now()}`,
      type,
      position: { 
        x: Math.random() * 400 + 100, 
        y: Math.random() * 400 + 100 
      },
      data: {
        ...getDefaultNodeData(type),
        onChange: (nodeId: string, newData: any) => {
          setNodes((nds) =>
            nds.map((node) =>
              node.id === nodeId ? { ...node, data: newData } : node
            )
          );
        },
        onDelete: (nodeId: string) => {
          setNodes((nds) => nds.filter((node) => node.id !== nodeId));
          setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
        },
      },
    };
    setNodes((nds: Node[]) => [...nds, newNode]);
  }, [setNodes, setEdges]);

  const handleClearWorkflow = useCallback(() => {
    setNodes(initialNodes);
    setEdges([]);
  }, [setNodes, setEdges]);

  const handleExecuteWorkflow = useCallback(async () => {
    const { executeWorkflowWithCallback } = await import('./utils/workflowExecutor');
    
    try {
      setExecutionResults({});
      
      const result = await executeWorkflowWithCallback(
        nodes, 
        edges, 
        { message: 'Starting workflow...' },
        (nodeId: string, status: string, data?: any) => {
          // Update node status during execution
          setExecutingNodeId(nodeId);
          
          if (status === 'complete') {
            setExecutionResults(prev => ({ ...prev, [nodeId]: data }));
            setTimeout(() => setExecutingNodeId(null), 500);
          }
        }
      );
      
      console.log('Workflow Execution Result:', result);
      console.log('Logs:', result.logs.join('\n'));
      
      if (result.success) {
        alert(`✅ Workflow executed successfully!\n\nCheck console for detailed logs.`);
      } else {
        alert(`❌ Workflow failed!\n\nErrors: ${result.errors.join('\n')}\n\nCheck console for details.`);
      }
    } catch (error) {
      console.error('Execution error:', error);
      alert(`💥 Execution error: ${error}`);
    } finally {
      setExecutingNodeId(null);
    }
  }, [nodes, edges]);

  // Update nodes with execution state
  const nodesWithHandlers = nodes.map((node: Node) => {
    const isExecuting = executingNodeId === node.id;
    const hasResult = executionResults[node.id];
    
    return {
      ...node,
      className: `${node.className || ''} ${isExecuting ? 'executing' : ''} ${hasResult ? 'executed' : ''}`.trim(),
      data: {
        ...node.data,
        executionResult: executionResults[node.id],
      },
    };
  });

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', background: '#0f0f0f' }}>
      {/* Top Toolbar - n8n style */}
      <div style={{ 
        height: '65px', 
        background: '#1a1a1a', 
        borderBottom: '1px solid #2a2a2a',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        justifyContent: 'space-between',
        zIndex: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '18px', fontWeight: 600, color: '#ff6d5a' }}>✨</span>
            <span style={{ fontSize: '14px', color: '#ececec', fontWeight: 500 }}>My workflow</span>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginLeft: '20px' }}>
            <button 
              onClick={handleExecuteWorkflow}
              style={{
                background: '#ff6d5a',
                color: 'white',
                border: 'none',
                padding: '8px 20px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s'
              }}
            >
              Execute
            </button>
            <button 
              onClick={handleClearWorkflow}
              style={{
                background: 'transparent',
                color: '#ececec',
                border: '1px solid #3a3a3a',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              Clear
            </button>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '12px', color: '#6e6e6e' }}>
            {nodes.length} nodes • {edges.length} connections
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Left Sidebar - n8n style */}
        <div style={{
          width: '65px',
          background: '#1a1a1a',
          borderRight: '1px solid #2a2a2a',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '20px 0',
          gap: '8px',
          overflowY: 'auto'
        }}>
          {[
            { type: 'webScraper', icon: '🕷️', title: 'Web Scraper' },
            { type: 'http', icon: '🔐', title: 'HTTP Request' },
            { type: 'apiCall', icon: '🌐', title: 'API Call' },
            { type: 'ai', icon: '🤖', title: 'AI/LLM' },
            { type: 'database', icon: '🗄️', title: 'Database' },
            { type: 'file', icon: '📁', title: 'File Operations' },
            { type: 'transform', icon: '⚙️', title: 'Transform' },
            { type: 'filter', icon: '📊', title: 'Filter Data' },
            { type: 'merge', icon: '🔗', title: 'Merge Data' },
            { type: 'condition', icon: '🔀', title: 'Condition' },
            { type: 'loop', icon: '🔁', title: 'Loop' },
            { type: 'delay', icon: '⏰', title: 'Delay' },
            { type: 'output', icon: '📤', title: 'Output' },
          ].map(({ type, icon, title }) => (
            <button
              key={type}
              onClick={() => handleAddNode(type)}
              style={{
                width: '45px',
                height: '45px',
                background: '#2a2a2a',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s'
              }}
              title={title}
              onMouseEnter={(e) => e.currentTarget.style.background = '#3a3a3a'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#2a2a2a'}
            >
              {icon}
            </button>
          ))}
        </div>

        {/* Main Canvas */}
        <div style={{ flex: 1, position: 'relative', background: '#0f0f0f' }}>
          <ReactFlow
            nodes={nodesWithHandlers}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            fitView
          >
            <MiniMap 
              style={{
                background: '#1a1a1a',
                border: '1px solid #2a2a2a',
                borderRadius: '8px'
              }}
              maskColor="rgba(0, 0, 0, 0.6)"
            />
            <Controls 
              style={{
                background: '#1a1a1a',
                border: '1px solid #2a2a2a',
                borderRadius: '8px'
              }}
            />
            <Background variant={BackgroundVariant.Dots} color="#2a2a2a" gap={16} size={1} />
            {isGenerating && (
              <Panel position="top-center">
                <div className="generating-panel">
                  <svg className="spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" opacity="0.25"/>
                    <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/>
                  </svg>
                  Generating workflow from AI prompt...
                </div>
              </Panel>
            )}
          </ReactFlow>
        </div>

        {/* Right Panel - AI Prompt Generator */}
        <div style={{
          width: '450px',
          background: '#1a1a1a',
          borderLeft: '1px solid #2a2a2a',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '20px',
            borderBottom: '1px solid #2a2a2a'
          }}>
            <h3 style={{ 
              margin: '0 0 8px 0', 
              fontSize: '16px', 
              fontWeight: 600, 
              color: '#ececec',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span style={{ fontSize: '20px' }}>✨</span>
              AI Workflow Generator
            </h3>
            <p style={{ 
              margin: 0, 
              fontSize: '13px', 
              color: '#6e6e6e',
              lineHeight: '1.5'
            }}>
              Describe your workflow and let AI generate the nodes for you
            </p>
          </div>

          <div style={{ 
            flex: 1, 
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            overflowY: 'auto'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #10a37f 0%, #0d8a6a 100%)',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: '0 4px 12px rgba(16, 163, 127, 0.15)'
            }}>
              <textarea
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                    handleGenerateWorkflow();
                  }
                }}
                placeholder="Describe your workflow... e.g., 'Scrape emails from news.ycombinator.com and save to JSON'"
                rows={6}
                style={{
                  width: '100%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '8px',
                  padding: '12px',
                  color: 'white',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  resize: 'none',
                  outline: 'none',
                  marginBottom: '12px'
                }}
              />
              <button 
                onClick={handleGenerateWorkflow}
                disabled={!aiPrompt.trim() || isGenerating}
                style={{
                  width: '100%',
                  background: 'rgba(255, 255, 255, 0.9)',
                  color: '#0d8a6a',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: aiPrompt.trim() && !isGenerating ? 'pointer' : 'not-allowed',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'all 0.2s',
                  opacity: aiPrompt.trim() && !isGenerating ? 1 : 0.5
                }}
              >
                {isGenerating ? (
                  <>
                    <svg className="spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" opacity="0.25"/>
                      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/>
                    </svg>
                    Generating...
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                    </svg>
                    Generate Workflow
                  </>
                )}
              </button>
              <div style={{ 
                marginTop: '8px', 
                fontSize: '12px', 
                color: 'rgba(255, 255, 255, 0.7)',
                textAlign: 'center'
              }}>
                💡 Press Cmd/Ctrl + Enter to generate
              </div>
            </div>

            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '8px' 
            }}>
              <div style={{ 
                fontSize: '13px', 
                fontWeight: 500, 
                color: '#ececec',
                marginBottom: '4px'
              }}>
                Quick Examples:
              </div>
              <button
                onClick={() => setAiPrompt('Scrape emails and phone numbers from news.ycombinator.com')}
                style={{
                  background: '#2a2a2a',
                  color: '#ececec',
                  border: '1px solid #3a3a3a',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s'
                }}
              >
                🕷️ Scrape contact info from website
              </button>
              <button
                onClick={() => setAiPrompt('Fetch user data from API, filter by age > 18, and save to file')}
                style={{
                  background: '#2a2a2a',
                  color: '#ececec',
                  border: '1px solid #3a3a3a',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s'
                }}
              >
                📊 Fetch, filter, and save data
              </button>
              <button
                onClick={() => setAiPrompt('Scrape articles, analyze with AI, and send email if important')}
                style={{
                  background: '#2a2a2a',
                  color: '#ececec',
                  border: '1px solid #3a3a3a',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s'
                }}
              >
                🤖 AI-powered content analysis
              </button>
              <button
                onClick={() => setAiPrompt('Query database, loop through results, delay 1 second, and merge data')}
                style={{
                  background: '#2a2a2a',
                  color: '#ececec',
                  border: '1px solid #3a3a3a',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s'
                }}
              >
                🗄️ Database workflow with loops
              </button>
              <button
                onClick={() => setAiPrompt('HTTP request with bearer token, transform to CSV, save to file')}
                style={{
                  background: '#2a2a2a',
                  color: '#ececec',
                  border: '1px solid #3a3a3a',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s'
                }}
              >
                🔐 Authenticated API workflow
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getDefaultNodeData(type: string) {
  switch (type) {
    case 'apiCall':
      return { 
        label: 'API Call',
        url: '',
        method: 'GET',
        headers: {},
      };
    case 'webScraper':
      return {
        label: 'Web Scraper',
        url: '',
        selector: '',
        extractType: 'text',
      };
    case 'transform':
      return { 
        label: 'Transform Data',
        transformation: '',
      };
    case 'condition':
      return { 
        label: 'Condition',
        condition: '',
      };
    case 'output':
      return { 
        label: 'Output',
        format: 'json',
      };
    case 'ai':
      return {
        label: 'AI/LLM',
        model: 'gpt-3.5-turbo',
        prompt: '',
        temperature: 0.7,
        maxTokens: 1000,
      };
    case 'file':
      return {
        label: 'File Operations',
        operation: 'read',
        filePath: '',
        format: 'json',
      };
    case 'database':
      return {
        label: 'Database',
        dbType: 'mongodb',
        operation: 'find',
        connectionString: '',
        collection: '',
        query: '',
      };
    case 'http':
      return {
        label: 'HTTP Request',
        url: '',
        method: 'GET',
        authType: 'none',
      };
    case 'filter':
      return {
        label: 'Filter Data',
        filterType: 'simple',
        field: '',
        operator: 'equals',
        value: '',
      };
    case 'loop':
      return {
        label: 'Loop',
        loopType: 'forEach',
        arrayPath: '',
        maxIterations: 100,
      };
    case 'delay':
      return {
        label: 'Delay',
        duration: 1,
        unit: 'seconds',
      };
    case 'merge':
      return {
        label: 'Merge Data',
        mergeType: 'concat',
      };
    default:
      return { label: 'Node' };
  }
}

export default AIWorkflowBuilder;
