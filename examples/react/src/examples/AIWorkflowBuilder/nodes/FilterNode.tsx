import { memo, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function FilterNode({ data, id }: NodeProps) {
  useEffect(() => {
    if (data.onChange) {
      data.onChange(id, data);
    }
  }, [data.filterType, data.condition, data.field, data.operator, data.value]);

  return (
    <div className="custom-node filter-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <span className="node-icon">📊</span>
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
          <label>Filter Type:</label>
          <select 
            value={data.filterType || 'simple'}
            onChange={(e) => data.onChange?.(id, { ...data, filterType: e.target.value })}
            className="node-select"
          >
            <option value="simple">Simple Filter</option>
            <option value="advanced">Advanced (Code)</option>
          </select>
        </div>
        {data.filterType === 'simple' ? (
          <>
            <div className="input-group">
              <label>Field:</label>
              <input
                type="text"
                value={data.field || ''}
                onChange={(e) => data.onChange?.(id, { ...data, field: e.target.value })}
                placeholder="age"
                className="node-input"
              />
            </div>
            <div className="input-group">
              <label>Operator:</label>
              <select 
                value={data.operator || 'equals'}
                onChange={(e) => data.onChange?.(id, { ...data, operator: e.target.value })}
                className="node-select"
              >
                <option value="equals">Equals (==)</option>
                <option value="notEquals">Not Equals (!=)</option>
                <option value="greaterThan">Greater Than (&gt;)</option>
                <option value="lessThan">Less Than (&lt;)</option>
                <option value="contains">Contains</option>
                <option value="startsWith">Starts With</option>
                <option value="endsWith">Ends With</option>
              </select>
            </div>
            <div className="input-group">
              <label>Value:</label>
              <input
                type="text"
                value={data.value || ''}
                onChange={(e) => data.onChange?.(id, { ...data, value: e.target.value })}
                placeholder="18"
                className="node-input"
              />
            </div>
          </>
        ) : (
          <div className="input-group">
            <label>Filter Function:</label>
            <textarea
              value={data.condition || ''}
              onChange={(e) => data.onChange?.(id, { ...data, condition: e.target.value })}
              placeholder="item => item.age > 18 && item.active"
              rows={3}
              className="node-input"
            />
          </div>
        )}
        {data.executionResult && (
          <div className="execution-result">
            <strong>📊 Filtered:</strong>
            <pre>{JSON.stringify(data.executionResult, null, 2)}</pre>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default memo(FilterNode);
