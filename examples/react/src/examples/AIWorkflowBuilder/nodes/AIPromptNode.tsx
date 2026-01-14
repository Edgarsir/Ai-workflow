import { memo, useState } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function AIPromptNode({ data }: NodeProps) {
  const [prompt, setPrompt] = useState(data.prompt || '');

  const handleGenerate = () => {
    if (data.onGenerate && prompt.trim()) {
      data.onGenerate(prompt);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleGenerate();
    }
  };

  return (
    <div className="ai-prompt-node">
      <div className="node-header">
        <span className="node-icon">✨</span>
        <strong>{data.label}</strong>
      </div>
      <div className="node-content">
        <div className="prompt-container">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your workflow... e.g., 'Fetch weather data from API, transform to Celsius, and send email if temp > 30'"
            rows={4}
            className="prompt-input"
          />
          <button 
            onClick={handleGenerate}
            className="generate-btn"
            disabled={!prompt.trim()}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
            </svg>
            Generate Workflow
          </button>
          <div className="prompt-hint">
            <small>💡 Press Cmd/Ctrl + Enter to generate</small>
          </div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default memo(AIPromptNode);
