import { memo, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function HTTPNode({ data, id }: NodeProps) {
  useEffect(() => {
    if (data.onChange) {
      data.onChange(id, data);
    }
  }, [data.url, data.method, data.authType, data.headers, data.body]);

  return (
    <div className="custom-node http-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <span className="node-icon">🔐</span>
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
          <label>Method:</label>
          <select 
            value={data.method || 'GET'}
            onChange={(e) => data.onChange?.(id, { ...data, method: e.target.value })}
            className="node-select"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="PATCH">PATCH</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>
        <div className="input-group">
          <label>URL:</label>
          <input
            type="text"
            value={data.url || ''}
            onChange={(e) => data.onChange?.(id, { ...data, url: e.target.value })}
            placeholder="https://api.example.com/endpoint"
            className="node-input"
          />
        </div>
        <div className="input-group">
          <label>Authentication:</label>
          <select 
            value={data.authType || 'none'}
            onChange={(e) => data.onChange?.(id, { ...data, authType: e.target.value })}
            className="node-select"
          >
            <option value="none">None</option>
            <option value="bearer">Bearer Token</option>
            <option value="basic">Basic Auth</option>
            <option value="apiKey">API Key</option>
          </select>
        </div>
        {data.authType === 'bearer' && (
          <div className="input-group">
            <label>Bearer Token:</label>
            <input
              type="password"
              value={data.bearerToken || ''}
              onChange={(e) => data.onChange?.(id, { ...data, bearerToken: e.target.value })}
              placeholder="your-token-here"
              className="node-input"
            />
          </div>
        )}
        {data.authType === 'basic' && (
          <>
            <div className="input-group">
              <label>Username:</label>
              <input
                type="text"
                value={data.username || ''}
                onChange={(e) => data.onChange?.(id, { ...data, username: e.target.value })}
                className="node-input"
              />
            </div>
            <div className="input-group">
              <label>Password:</label>
              <input
                type="password"
                value={data.password || ''}
                onChange={(e) => data.onChange?.(id, { ...data, password: e.target.value })}
                className="node-input"
              />
            </div>
          </>
        )}
        {data.authType === 'apiKey' && (
          <>
            <div className="input-group">
              <label>API Key Header:</label>
              <input
                type="text"
                value={data.apiKeyHeader || ''}
                onChange={(e) => data.onChange?.(id, { ...data, apiKeyHeader: e.target.value })}
                placeholder="X-API-Key"
                className="node-input"
              />
            </div>
            <div className="input-group">
              <label>API Key:</label>
              <input
                type="password"
                value={data.apiKey || ''}
                onChange={(e) => data.onChange?.(id, { ...data, apiKey: e.target.value })}
                className="node-input"
              />
            </div>
          </>
        )}
        <div className="input-group">
          <label>Headers (JSON):</label>
          <textarea
            value={data.headers || ''}
            onChange={(e) => data.onChange?.(id, { ...data, headers: e.target.value })}
            placeholder='{"Content-Type": "application/json"}'
            rows={2}
            className="node-input"
          />
        </div>
        {(data.method === 'POST' || data.method === 'PUT' || data.method === 'PATCH') && (
          <div className="input-group">
            <label>Body (JSON):</label>
            <textarea
              value={data.body || ''}
              onChange={(e) => data.onChange?.(id, { ...data, body: e.target.value })}
              placeholder='{"key": "value"}'
              rows={3}
              className="node-input"
            />
          </div>
        )}
        {data.executionResult && (
          <div className="execution-result">
            <strong>🔐 Response:</strong>
            <pre>{JSON.stringify(data.executionResult, null, 2)}</pre>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default memo(HTTPNode);
