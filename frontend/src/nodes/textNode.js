import { useState, useEffect, useRef, useMemo } from 'react';
import { useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from './BaseNode';

const VAR_REGEX = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [nodeWidth, setNodeWidth] = useState(220);
  const textareaRef = useRef(null);
  const updateNodeInternals = useUpdateNodeInternals();

  const variables = useMemo(() => {
    const matches = [...currText.matchAll(VAR_REGEX)];
    return [...new Set(matches.map(m => m[1]))];
  }, [currText]);

  useEffect(() => {
    updateNodeInternals(id);
  }, [variables.length, id, updateNodeInternals]);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = ta.scrollHeight + 'px';

    const lines = currText.split('\n');
    const maxLen = Math.max(...lines.map(l => l.length), 15);
    setNodeWidth(Math.max(220, Math.min(480, maxLen * 8 + 48)));
  }, [currText]);

  const inputs = variables.map(v => ({ id: v, label: v }));

  return (
    <BaseNode
      id={id}
      title="Text"
      color="#3b82f6"
      inputs={inputs}
      outputs={[{ id: 'output', label: 'Output' }]}
      style={{ width: nodeWidth }}
    >
      <div className="vs-field">
        <label>Content</label>
        <textarea
          ref={textareaRef}
          className="vs-textarea"
          value={currText}
          onChange={e => setCurrText(e.target.value)}
          placeholder="Type text or use {{variable}}"
        />
      </div>
      {variables.length > 0 && (
        <div style={{ fontSize: 10, color: '#4a6080' }}>
          Variables: {variables.map(v => (
            <span key={v} style={{ marginRight: 6, color: '#3b82f6' }}>{`{{${v}}}`}</span>
          ))}
        </div>
      )}
    </BaseNode>
  );
};
