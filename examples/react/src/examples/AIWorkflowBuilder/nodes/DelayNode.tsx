import { memo, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function DelayNode({ data, id }: NodeProps) {
  useEffect(() => {
    if (data.onChange) {
      data.onChange(id, data);
    }
  }, [data.duration, data.unit]);

  return (
    <div className="custom-node delay-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <span className="node-icon">⏰</span>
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
          <label>Delay Duration:</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="number"
              value={data.duration || 1}
              onChange={(e) => data.onChange?.(id, { ...data, duration: parseInt(e.target.value) })}
              className="node-input"
              min="1"
              style={{ flex: 1 }}
            />
            <select 
              value={data.unit || 'seconds'}
              onChange={(e) => data.onChange?.(id, { ...data, unit: e.target.value })}
              className="node-select"
              style={{ flex: 1 }}
            >
              <option value="milliseconds">ms</option>
              <option value="seconds">seconds</option>
              <option value="minutes">minutes</option>
              <option value="hours">hours</option>
            </select>
          </div>
        </div>
        <div style={{ 
          padding: '12px', 
          background: 'rgba(255, 193, 7, 0.1)', 
          borderRadius: '6px',
          fontSize: '12px',
          color: '#ffc107'
        }}>
          ⏱️ Will pause workflow for {data.duration || 1} {data.unit || 'seconds'}
        </div>
        {data.executionResult && (
          <div className="execution-result">
            <strong>⏰ Delayed:</strong>
            <pre>{JSON.stringify(data.executionResult, null, 2)}</pre>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default memo(DelayNode);
