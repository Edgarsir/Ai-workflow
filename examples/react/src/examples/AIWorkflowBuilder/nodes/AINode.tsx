import { memo, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function AINode({ data, id }: NodeProps) {
  useEffect(() => {
    if (data.onChange) {
      data.onChange(id, data);
    }
  }, [data.prompt, data.model, data.temperature, data.maxTokens]);

  return (
    <div className="custom-node ai-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <span className="node-icon">🤖</span>
        <strong>{data.label}</strong>
        {data.onDelete && (
          <button
            onClick={() => data.onDelete(id)}
            className="node-delete-btn"
            title="Delete node"
          >
            ×
          </button>
        )}
      </div>
      <div className="node-content">
        <div className="input-group">
          <label>AI Model:</label>
          <select 
            value={data.model || 'gpt-3.5-turbo'}
            onChange={(e) => data.onChange?.(id, { ...data, model: e.target.value })}
            className="node-select"
          >
            <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
            <option value="gpt-4">GPT-4</option>
            <option value="gpt-4-turbo">GPT-4 Turbo</option>
            <option value="claude-3">Claude 3</option>
          </select>
        </div>
        <div className="input-group">
          <label>Prompt Template:</label>
          <textarea
            value={data.prompt || ''}
            onChange={(e) => data.onChange?.(id, { ...data, prompt: e.target.value })}
            placeholder="Analyze this data: {{data}}"
            rows={3}
            className="node-input"
          />
          <small style={{ color: '#6e6e6e', fontSize: '11px' }}>
            Use {'{{data}}'} to reference input data
          </small>
        </div>
        <div className="input-group">
          <label>Temperature: {data.temperature || 0.7}</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={data.temperature || 0.7}
            onChange={(e) => data.onChange?.(id, { ...data, temperature: parseFloat(e.target.value) })}
            className="node-slider"
          />
        </div>
        <div className="input-group">
          <label>Max Tokens:</label>
          <input
            type="number"
            value={data.maxTokens || 1000}
            onChange={(e) => data.onChange?.(id, { ...data, maxTokens: parseInt(e.target.value) })}
            className="node-input"
            min="100"
            max="4000"
          />
        </div>
        {data.executionResult && (
          <div className="execution-result">
            <strong>🤖 AI Response:</strong>
            <pre>{JSON.stringify(data.executionResult, null, 2)}</pre>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default memo(AINode);
