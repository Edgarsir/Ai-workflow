import { memo, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function LoopNode({ data, id }: NodeProps) {
  useEffect(() => {
    if (data.onChange) {
      data.onChange(id, data);
    }
  }, [data.loopType, data.arrayPath, data.maxIterations]);

  return (
    <div className="custom-node loop-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <span className="node-icon">🔁</span>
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
          <label>Loop Type:</label>
          <select 
            value={data.loopType || 'forEach'}
            onChange={(e) => data.onChange?.(id, { ...data, loopType: e.target.value })}
            className="node-select"
          >
            <option value="forEach">For Each Item</option>
            <option value="while">While Condition</option>
            <option value="times">Repeat N Times</option>
          </select>
        </div>
        {data.loopType === 'forEach' && (
          <div className="input-group">
            <label>Array Path:</label>
            <input
              type="text"
              value={data.arrayPath || ''}
              onChange={(e) => data.onChange?.(id, { ...data, arrayPath: e.target.value })}
              placeholder="data.items or leave empty for root array"
              className="node-input"
            />
          </div>
        )}
        {data.loopType === 'while' && (
          <div className="input-group">
            <label>Condition:</label>
            <input
              type="text"
              value={data.condition || ''}
              onChange={(e) => data.onChange?.(id, { ...data, condition: e.target.value })}
              placeholder="data.count < 10"
              className="node-input"
            />
          </div>
        )}
        {data.loopType === 'times' && (
          <div className="input-group">
            <label>Iterations:</label>
            <input
              type="number"
              value={data.iterations || 1}
              onChange={(e) => data.onChange?.(id, { ...data, iterations: parseInt(e.target.value) })}
              className="node-input"
              min="1"
            />
          </div>
        )}
        <div className="input-group">
          <label>Max Iterations (safety):</label>
          <input
            type="number"
            value={data.maxIterations || 100}
            onChange={(e) => data.onChange?.(id, { ...data, maxIterations: parseInt(e.target.value) })}
            className="node-input"
            min="1"
            max="1000"
          />
        </div>
        {data.executionResult && (
          <div className="execution-result">
            <strong>🔁 Loop Result:</strong>
            <pre>{JSON.stringify(data.executionResult, null, 2)}</pre>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} id="loop" />
      <Handle type="source" position={Position.Right} id="done" style={{ background: '#10a37f' }} />
    </div>
  );
}

export default memo(LoopNode);
