import { useEffect, useState, useCallback } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useStore } from './store';
import { useShallow } from 'zustand/react/shallow';

const PARTICLE_COUNT = 12;

const MagnetizeButton = ({ onClick, children }) => {
  const [isAttracting, setIsAttracting] = useState(false);
  const [particles, setParticles] = useState([]);
  const controls = useAnimation();

  useEffect(() => {
    setParticles(
      Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        id: i,
        x: Math.random() * 360 - 180,
        y: Math.random() * 360 - 180,
      }))
    );
  }, []);

  const handleEnter = useCallback(async () => {
    setIsAttracting(true);
    await controls.start({ x: 0, y: 0, transition: { type: 'spring', stiffness: 50, damping: 10 } });
  }, [controls]);

  const handleLeave = useCallback(async () => {
    setIsAttracting(false);
    await controls.start((i) => ({
      x: particles[i]?.x ?? 0,
      y: particles[i]?.y ?? 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    }));
  }, [controls, particles]);

  return (
    <button
      className="vs-submit-btn"
      style={{ position: 'relative', overflow: 'visible', minWidth: 180 }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={onClick}
    >
      {particles.map((p, i) => (
        <motion.div
          key={p.id}
          custom={i}
          initial={{ x: p.x, y: p.y }}
          animate={controls}
          style={{
            position: 'absolute',
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: '#a78bfa',
            opacity: isAttracting ? 0.9 : 0.35,
            pointerEvents: 'none',
            transition: 'opacity 0.3s',
          }}
        />
      ))}
      <span style={{ position: 'relative' }}>{children}</span>
    </button>
  );
};

export const SubmitButton = () => {
  const { nodes, edges } = useStore(
    useShallow((state) => ({ nodes: state.nodes, edges: state.edges }))
  );

  const handleSubmit = async () => {
    try {
      const res = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const { num_nodes, num_edges, is_dag } = await res.json();
      alert(
        `Pipeline Analysis\n` +
        `─────────────────\n` +
        `Nodes : ${num_nodes}\n` +
        `Edges : ${num_edges}\n` +
        `Is DAG: ${is_dag ? 'Yes ✓' : 'No ✗ (contains a cycle)'}`
      );
    } catch (err) {
      alert(`Error: ${err.message}\n\nMake sure the backend is running on port 8000.`);
    }
  };

  return (
    <div className="vs-submit-wrapper">
      <MagnetizeButton onClick={handleSubmit}>
        Submit Pipeline
      </MagnetizeButton>
    </div>
  );
};
