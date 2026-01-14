import { memo, useState, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function TransformNode({ data, id }: NodeProps) {
  const [transformation, setTransformation] = useState(data.transformation || '');

  useEffect(() => {
    data.transformation = transformation;
  }, [transformation, data]);

  return (
    <div className="workflow-node transform-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <span className="node-icon">⚙️</span>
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
          <label>Transformation:</label>
          <textarea
            value={transformation}
            onChange={(e) => setTransformation(e.target.value)}
            placeholder="e.g., data.map(item => ({ ...item, temp: (item.temp - 32) * 5/9 }))"
            rows={3}
          />
        </div>
        <div className="node-info">
          <small>ID: {id}</small>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default memo(TransformNode);
