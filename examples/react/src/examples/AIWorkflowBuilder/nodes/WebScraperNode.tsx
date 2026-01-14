import { memo, useState, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function WebScraperNode({ data, id }: NodeProps) {
  const [url, setUrl] = useState(data.url || '');
  const [selector, setSelector] = useState(data.selector || '');
  const [extractType, setExtractType] = useState(data.extractType || 'text');
  const [useCorsProxy, setUseCorsProxy] = useState(data.useCorsProxy !== false);

  // Update node data when values change
  useEffect(() => {
    data.url = url;
    data.selector = selector;
    data.extractType = extractType;
    data.useCorsProxy = useCorsProxy;
  }, [url, selector, extractType, useCorsProxy, data]);

  return (
    <div className="workflow-node scraper-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <span className="node-icon">🕷️</span>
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
          <label>Website URL:</label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
          />
        </div>
        <div className="form-group">
          <label>CSS Selector:</label>
          <input
            type="text"
            value={selector}
            onChange={(e) => setSelector(e.target.value)}
            placeholder="h1, .title, #content"
          />
          <small style={{ color: '#6e6e6e', fontSize: '10px', marginTop: '4px', display: 'block' }}>
            Leave empty to get full HTML
          </small>
        </div>
        <div className="form-group">
          <label>Extract:</label>
          <select value={extractType} onChange={(e) => setExtractType(e.target.value)}>
            <option value="text">Text Content</option>
            <option value="html">HTML</option>
            <option value="links">All Links</option>
            <option value="images">All Images</option>
            <option value="emails">Email Addresses</option>
            <option value="phones">Phone Numbers</option>
            <option value="contacts">Emails + Phones</option>
            <option value="metadata">Page Metadata</option>
          </select>
        </div>
        <div className="form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={useCorsProxy}
              onChange={(e) => setUseCorsProxy(e.target.checked)}
              style={{ width: 'auto', margin: 0 }}
            />
            <span style={{ fontSize: '12px', color: '#ececec' }}>Use CORS Proxy (bypass restrictions)</span>
          </label>
          <small style={{ color: '#6e6e6e', fontSize: '10px', marginTop: '4px', display: 'block' }}>
            ✅ Enable this to scrape any website
          </small>
        </div>
        {data.executionResult && (
          <div className="execution-result">
            <div className="execution-result-label">📊 Scraped Data</div>
            <div className="execution-result-data">
              {typeof data.executionResult === 'string' 
                ? data.executionResult.slice(0, 200)
                : JSON.stringify(data.executionResult, null, 2).slice(0, 200)}
              {(typeof data.executionResult === 'string' ? data.executionResult.length : JSON.stringify(data.executionResult).length) > 200 && '...'}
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

export default memo(WebScraperNode);
