import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      color="#8b5cf6"
      inputs={[
        { id: 'system', label: 'System Prompt' },
        { id: 'prompt', label: 'User Prompt' },
      ]}
      outputs={[{ id: 'response', label: 'Response' }]}
    >
      <div style={{ fontSize: 11, color: '#4a6080', lineHeight: 1.5 }}>
        <div style={{ marginBottom: 2 }}>↙ System Prompt</div>
        <div>↙ User Prompt</div>
      </div>
      <div style={{ fontSize: 11, color: '#64748b' }}>Generates a response using an LLM.</div>
    </BaseNode>
  );
};
