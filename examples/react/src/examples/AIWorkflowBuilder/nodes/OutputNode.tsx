import { memo, useState } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function OutputNode({ data, id }: NodeProps) {
  const [format, setFormat] = useState(data.format || 'json');

  return (
    <div className="workflow-node output-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <span className="node-icon">📤</span>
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
          <label>Output Format:</label>
          <select value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="json">JSON</option>
            <option value="csv">CSV</option>
            <option value="xml">XML</option>
            <option value="email">Email</option>
            <option value="webhook">Webhook</option>
          </select>
        </div>
        <div className="node-info">
          <small>ID: {id}</small>
        </div>
      </div>
    </div>
  );
}

export default memo(OutputNode);
