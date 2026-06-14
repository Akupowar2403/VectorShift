import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const APINode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || '');
  const [method, setMethod] = useState(data?.method || 'GET');

  return (
    <BaseNode
      id={id}
      title="API Call"
      color="#f97316"
      inputs={[{ id: 'body', label: 'Request Body' }]}
      outputs={[
        { id: 'response', label: 'Response' },
        { id: 'status', label: 'Status' },
      ]}
      style={{ width: 240 }}
    >
      <div className="vs-field">
        <label>Method</label>
        <select className="vs-select" value={method} onChange={e => setMethod(e.target.value)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </div>
      <div className="vs-field">
        <label>URL</label>
        <input className="vs-input" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://api.example.com/..." />
      </div>
    </BaseNode>
  );
};
