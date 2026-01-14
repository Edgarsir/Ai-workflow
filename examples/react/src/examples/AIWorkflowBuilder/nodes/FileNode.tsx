import { memo, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function FileNode({ data, id }: NodeProps) {
  useEffect(() => {
    if (data.onChange) {
      data.onChange(id, data);
    }
  }, [data.operation, data.filePath, data.format]);

  return (
    <div className="custom-node file-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <span className="node-icon">📁</span>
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
          <label>Operation:</label>
          <select 
            value={data.operation || 'read'}
            onChange={(e) => data.onChange?.(id, { ...data, operation: e.target.value })}
            className="node-select"
          >
            <option value="read">Read File</option>
            <option value="write">Write File</option>
            <option value="append">Append to File</option>
            <option value="delete">Delete File</option>
          </select>
        </div>
        <div className="input-group">
          <label>File Path:</label>
          <input
            type="text"
            value={data.filePath || ''}
            onChange={(e) => data.onChange?.(id, { ...data, filePath: e.target.value })}
            placeholder="./data/output.json"
            className="node-input"
          />
        </div>
        <div className="input-group">
          <label>Format:</label>
          <select 
            value={data.format || 'json'}
            onChange={(e) => data.onChange?.(id, { ...data, format: e.target.value })}
            className="node-select"
          >
            <option value="json">JSON</option>
            <option value="csv">CSV</option>
            <option value="txt">Text</option>
            <option value="xml">XML</option>
          </select>
        </div>
        {data.operation === 'write' && (
          <div className="input-group">
            <label>
              <input
                type="checkbox"
                checked={data.createIfNotExists || false}
                onChange={(e) => data.onChange?.(id, { ...data, createIfNotExists: e.target.checked })}
              />
              {' '}Create if not exists
            </label>
          </div>
        )}
        {data.executionResult && (
          <div className="execution-result">
            <strong>📄 Result:</strong>
            <pre>{JSON.stringify(data.executionResult, null, 2)}</pre>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default memo(FileNode);
