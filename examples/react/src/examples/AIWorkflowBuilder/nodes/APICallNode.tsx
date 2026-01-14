import { memo, useState, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function APICallNode({ data, id }: NodeProps) {
  const [url, setUrl] = useState(data.url || '');
  const [method, setMethod] = useState(data.method || 'GET');

  useEffect(() => {
    data.url = url;
    data.method = method;
  }, [url, method, data]);

  return (
    <div className="workflow-node api-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <span className="node-icon">🌐</span>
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
        <div className="form-group">
          <label>Method:</label>
          <select value={method} onChange={(e) => setMethod(e.target.value)}>
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>
        <div className="form-group">
          <label>URL:</label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://api.example.com/data"
          />
        </div>
        {data.executionResult && (
          <div className="execution-result">
            <div className="execution-result-label">📊 Result Preview</div>
            <div className="execution-result-data">
              {JSON.stringify(data.executionResult, null, 2).slice(0, 200)}
              {JSON.stringify(data.executionResult).length > 200 && '...'}
            </div>
          </div>
        )}
        <div className="node-info">
          <small>ID: {id}</small>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default memo(APICallNode);
