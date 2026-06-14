import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

export const BaseNode = ({ id, title, color = '#6366f1', children, inputs = [], outputs = [], style = {} }) => {
  const deleteNode = useStore((s) => s.deleteNode);

  return (
    <div className="vs-node" style={style}>
      <div className="vs-node-header" style={{ borderLeftColor: color }}>
        <div className="vs-node-dot" style={{ background: color }} />
        <span className="vs-node-title">{title}</span>
        <button
          className="vs-node-delete"
          onClick={() => deleteNode(id)}
          title="Delete node"
        >
          ×
        </button>
      </div>
      <div className="vs-node-body">{children}</div>

      {inputs.map((input, idx) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={{ top: inputs.length === 1 ? '50%' : `${((idx + 1) / (inputs.length + 1)) * 100}%` }}
          className="vs-handle"
          title={input.label}
        />
      ))}

      {outputs.map((output, idx) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={{ top: outputs.length === 1 ? '50%' : `${((idx + 1) / (outputs.length + 1)) * 100}%` }}
          className="vs-handle"
          title={output.label}
        />
      ))}
    </div>
  );
};
