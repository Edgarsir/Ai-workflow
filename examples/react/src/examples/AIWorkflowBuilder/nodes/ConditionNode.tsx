import { memo, useState } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function ConditionNode({ data, id }: NodeProps) {
  const [condition, setCondition] = useState(data.condition || '');

  return (
    <div className="workflow-node condition-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <span className="node-icon">🔀</span>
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
          <label>Condition:</label>
          <input
            type="text"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            placeholder="e.g., data.temperature > 30"
          />
        </div>
        <div className="node-info">
          <small>ID: {id}</small>
        </div>
      </div>
      <Handle type="source" position={Position.Left} id="false" />
      <Handle type="source" position={Position.Right} id="true" />
    </div>
  );
}

export default memo(ConditionNode);
