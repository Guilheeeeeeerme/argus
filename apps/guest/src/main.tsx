import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@argus/design-system';
import '@argus/design-system/tokens.css';
import '@argus/design-system/global.css';
import './style.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
    <App />
  </ThemeProvider>,
);
