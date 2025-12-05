import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { DungeonProvider } from './DungeonProvider.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DungeonProvider>
      <App />
    </DungeonProvider>
  </StrictMode>,
);
