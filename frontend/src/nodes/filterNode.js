import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');
  const [field, setField] = useState(data?.field || '');

  return (
    <BaseNode
      id={id}
      title="Filter"
      color="#ef4444"
      inputs={[{ id: 'data', label: 'Data' }]}
      outputs={[
        { id: 'matched', label: 'Matched' },
        { id: 'unmatched', label: 'Unmatched' },
      ]}
    >
      <div className="vs-field">
        <label>Field</label>
        <input className="vs-input" value={field} onChange={e => setField(e.target.value)} placeholder="e.g. status" />
      </div>
      <div className="vs-field">
        <label>Condition</label>
        <input className="vs-input" value={condition} onChange={e => setCondition(e.target.value)} placeholder='e.g. === "active"' />
      </div>
    </BaseNode>
  );
};
