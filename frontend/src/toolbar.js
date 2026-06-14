import { DraggableNode } from './draggableNode';
import { useStore } from './store';

const NODE_TYPES = [
  { type: 'customInput', label: 'Input',     color: '#10b981' },
  { type: 'customOutput', label: 'Output',   color: '#f59e0b' },
  { type: 'llm',         label: 'LLM',       color: '#8b5cf6' },
  { type: 'text',        label: 'Text',      color: '#3b82f6' },
  { type: 'filter',      label: 'Filter',    color: '#ef4444' },
  { type: 'merge',       label: 'Merge',     color: '#06b6d4' },
  { type: 'api',         label: 'API Call',  color: '#f97316' },
  { type: 'transform',   label: 'Transform', color: '#84cc16' },
  { type: 'note',        label: 'Note',      color: '#eab308' },
];

export const PipelineToolbar = () => {
  const clearCanvas = useStore((s) => s.clearCanvas);

  return (
    <div className="vs-toolbar">
      <span className="vs-toolbar-label">Nodes</span>
      {NODE_TYPES.map(({ type, label, color }) => (
        <DraggableNode key={type} type={type} label={label} color={color} />
      ))}
      <div className="vs-toolbar-divider" />
      <button className="vs-clear-btn" onClick={clearCanvas}>
        Clear Canvas
      </button>
    </div>
  );
};
