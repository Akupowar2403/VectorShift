import { useState, useEffect, useRef } from 'react';
import { useStore } from '../store';

export const NoteNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || 'Add a note...');
  const textareaRef = useRef(null);
  const deleteNode = useStore((s) => s.deleteNode);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = ta.scrollHeight + 'px';
  }, [text]);

  return (
    <div style={{
      background: '#fef9c3',
      border: '1px solid #fde047',
      borderRadius: 8,
      padding: 12,
      minWidth: 180,
      boxShadow: '3px 3px 12px rgba(0,0,0,0.3)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 6 }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: '#a16207', textTransform: 'uppercase', letterSpacing: '0.08em', flex: 1 }}>
          Note
        </span>
        <button
          onClick={() => deleteNode(id)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: 16, lineHeight: 1, color: '#a16207',
            padding: '0 2px', borderRadius: 4,
          }}
          onMouseEnter={e => e.target.style.color = '#ef4444'}
          onMouseLeave={e => e.target.style.color = '#a16207'}
          title="Delete note"
        >
          ×
        </button>
      </div>
      <textarea
        ref={textareaRef}
        value={text}
        onChange={e => setText(e.target.value)}
        style={{
          background: 'transparent',
          border: 'none',
          outline: 'none',
          resize: 'none',
          overflow: 'hidden',
          width: '100%',
          fontSize: 13,
          color: '#1a1a2e',
          fontFamily: 'inherit',
          lineHeight: 1.6,
          minHeight: 60,
        }}
      />
    </div>
  );
};
