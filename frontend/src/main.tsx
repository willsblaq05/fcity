import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Self-hosted variable fonts.
//
// NOT the Google Fonts CDN: it is frequently slow or blocked on Nigerian
// mobile networks, and this demo has to render correctly with no network at
// all — it may be opened from a laptop with bad venue wifi during a pitch.
import '@fontsource-variable/fraunces';
import '@fontsource-variable/inter';

import './styles/index.css';
import { App } from './App';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root is missing from index.html');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
