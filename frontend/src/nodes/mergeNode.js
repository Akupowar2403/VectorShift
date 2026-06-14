import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const [strategy, setStrategy] = useState(data?.strategy || 'concat');

  return (
    <BaseNode
      id={id}
      title="Merge"
      color="#06b6d4"
      inputs={[
        { id: 'input1', label: 'Input 1' },
        { id: 'input2', label: 'Input 2' },
      ]}
      outputs={[{ id: 'merged', label: 'Merged' }]}
    >
      <div className="vs-field">
        <label>Strategy</label>
        <select className="vs-select" value={strategy} onChange={e => setStrategy(e.target.value)}>
          <option value="concat">Concatenate</option>
          <option value="zip">Zip</option>
          <option value="union">Union</option>
        </select>
      </div>
    </BaseNode>
  );
};
