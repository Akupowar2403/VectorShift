export const DraggableNode = ({ type, label, color = '#6366f1' }) => {
  const onDragStart = (event) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: type }));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="vs-drag-node"
      style={{ '--node-color': color }}
      onDragStart={onDragStart}
      draggable
    >
      <div className="vs-drag-dot" style={{ background: color }} />
      <span>{label}</span>
    </div>
  );
};
