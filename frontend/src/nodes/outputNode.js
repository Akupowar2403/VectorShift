import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      color="#f59e0b"
      inputs={[{ id: 'value', label: 'Value' }]}
    >
      <div className="vs-field">
        <label>Name</label>
        <input className="vs-input" value={currName} onChange={e => setCurrName(e.target.value)} />
      </div>
      <div className="vs-field">
        <label>Type</label>
        <select className="vs-select" value={outputType} onChange={e => setOutputType(e.target.value)}>
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </div>
    </BaseNode>
  );
};
