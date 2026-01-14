import { memo, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function MergeNode({ data, id }: NodeProps) {
  useEffect(() => {
    if (data.onChange) {
      data.onChange(id, data);
    }
  }, [data.mergeType, data.mergeKey]);

  return (
    <div className="custom-node merge-node">
      <Handle type="target" position={Position.Top} id="input1" style={{ left: '30%' }} />
      <Handle type="target" position={Position.Top} id="input2" style={{ left: '70%' }} />
      <div className="node-header">
        <span className="node-icon">🔗</span>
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
          <label>Merge Strategy:</label>
          <select 
            value={data.mergeType || 'concat'}
            onChange={(e) => data.onChange?.(id, { ...data, mergeType: e.target.value })}
            className="node-select"
          >
            <option value="concat">Concatenate Arrays</option>
            <option value="merge">Merge Objects</option>
            <option value="join">Join by Key</option>
            <option value="zip">Zip Arrays</option>
          </select>
        </div>
        {data.mergeType === 'join' && (
          <div className="input-group">
            <label>Join Key:</label>
            <input
              type="text"
              value={data.mergeKey || ''}
              onChange={(e) => data.onChange?.(id, { ...data, mergeKey: e.target.value })}
              placeholder="id"
              className="node-input"
            />
          </div>
        )}
        <div style={{ 
          padding: '12px', 
          background: 'rgba(16, 163, 127, 0.1)', 
          borderRadius: '6px',
          fontSize: '12px',
          color: '#10a37f'
        }}>
          🔗 Combines data from multiple sources
        </div>
        {data.executionResult && (
          <div className="execution-result">
            <strong>🔗 Merged:</strong>
            <pre>{JSON.stringify(data.executionResult, null, 2)}</pre>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default memo(MergeNode);
