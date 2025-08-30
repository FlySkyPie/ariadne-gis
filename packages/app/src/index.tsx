import { createRoot } from 'react-dom/client';

import { GISProvider } from '@ariadne/sdk';

import './index.css';
import './assets/clear.css';
import './assets/font.css';
import App from './App';

// Simple approach: Just make sure the DOM is ready before rendering
// This is the standard way React handles this in Create React App
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <GISProvider>
      <App />
    </GISProvider>
  );
} else {
  console.error('Root element not found. Make sure there is a div with id="root" in your HTML.');
}
