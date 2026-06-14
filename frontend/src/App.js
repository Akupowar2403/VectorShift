import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import AnimatedBackground from './AnimatedBackground';

function App() {
  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <AnimatedBackground />
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </div>
  );
}

export default App;
