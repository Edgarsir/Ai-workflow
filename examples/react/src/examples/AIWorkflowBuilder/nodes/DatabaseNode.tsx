import { memo, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

function DatabaseNode({ data, id }: NodeProps) {
  useEffect(() => {
    if (data.onChange) {
      data.onChange(id, data);
    }
  }, [data.operation, data.connectionString, data.query, data.collection]);

  return (
    <div className="custom-node database-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <span className="node-icon">🗄️</span>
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
          <label>Database Type:</label>
          <select 
            value={data.dbType || 'mongodb'}
            onChange={(e) => data.onChange?.(id, { ...data, dbType: e.target.value })}
            className="node-select"
          >
            <option value="mongodb">MongoDB</option>
            <option value="postgresql">PostgreSQL</option>
            <option value="mysql">MySQL</option>
            <option value="sqlite">SQLite</option>
            <option value="redis">Redis</option>
          </select>
        </div>
        <div className="input-group">
          <label>Operation:</label>
          <select 
            value={data.operation || 'find'}
            onChange={(e) => data.onChange?.(id, { ...data, operation: e.target.value })}
            className="node-select"
          >
            <option value="find">Find/Select</option>
            <option value="insert">Insert</option>
            <option value="update">Update</option>
            <option value="delete">Delete</option>
          </select>
        </div>
        <div className="input-group">
          <label>Connection String:</label>
          <input
            type="text"
            value={data.connectionString || ''}
            onChange={(e) => data.onChange?.(id, { ...data, connectionString: e.target.value })}
            placeholder="mongodb://localhost:27017/mydb"
            className="node-input"
          />
        </div>
        <div className="input-group">
          <label>Collection/Table:</label>
          <input
            type="text"
            value={data.collection || ''}
            onChange={(e) => data.onChange?.(id, { ...data, collection: e.target.value })}
            placeholder="users"
            className="node-input"
          />
        </div>
        <div className="input-group">
          <label>Query/Filter:</label>
          <textarea
            value={data.query || ''}
            onChange={(e) => data.onChange?.(id, { ...data, query: e.target.value })}
            placeholder='{"age": {"$gt": 18}}'
            rows={3}
            className="node-input"
          />
        </div>
        {data.executionResult && (
          <div className="execution-result">
            <strong>📊 Result:</strong>
            <pre>{JSON.stringify(data.executionResult, null, 2)}</pre>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default memo(DatabaseNode);
