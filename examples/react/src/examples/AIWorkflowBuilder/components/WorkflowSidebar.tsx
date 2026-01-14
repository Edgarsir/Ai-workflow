import { memo } from 'react';

interface WorkflowSidebarProps {
  onAddNode: (type: string) => void;
  onClearWorkflow: () => void;
  onExecuteWorkflow: () => void;
}

function WorkflowSidebar({ onAddNode, onClearWorkflow, onExecuteWorkflow }: WorkflowSidebarProps) {
  const nodeTypes = [
    { type: 'webScraper', label: 'Web Scraper', icon: '🕷️', description: 'Scrape any website' },
    { type: 'apiCall', label: 'API Call', icon: '🌐', description: 'Make HTTP requests' },
    { type: 'transform', label: 'Transform', icon: '⚙️', description: 'Transform data' },
    { type: 'condition', label: 'Condition', icon: '🔀', description: 'Branch logic' },
    { type: 'output', label: 'Output', icon: '📤', description: 'Send results' },
  ];

  return (
    <div className="workflow-sidebar">
      <div className="sidebar-header">
        <h2>✨ AI Workflow Builder</h2>
        <p>Build workflows with AI or drag-and-drop</p>
      </div>

      <div className="sidebar-section">
        <h3>Available Nodes</h3>
        <div className="node-list">
          {nodeTypes.map((node) => (
            <div
              key={node.type}
              className="node-item"
              onClick={() => onAddNode(node.type)}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('application/reactflow', node.type);
                e.dataTransfer.effectAllowed = 'move';
              }}
            >
              <span className="node-item-icon">{node.icon}</span>
              <div className="node-item-content">
                <strong>{node.label}</strong>
                <small>{node.description}</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h3>Actions</h3>
        <button className="action-btn execute-btn" onClick={onExecuteWorkflow}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
          Execute Workflow
        </button>
        <button className="action-btn clear-btn" onClick={onClearWorkflow}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
          Clear Workflow
        </button>
      </div>

      <div className="sidebar-footer">
        <small>💡 Use the AI prompt node to generate workflows automatically from natural language descriptions</small>
      </div>
    </div>
  );
}

export default memo(WorkflowSidebar);
