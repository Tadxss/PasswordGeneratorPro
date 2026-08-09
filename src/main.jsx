import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import PasswordGenerator from './components/PasswordGenerator.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <PasswordGenerator />
    </ErrorBoundary>
  </StrictMode>
);
