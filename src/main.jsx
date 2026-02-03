import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import ErrorBoundary from './components/ErrorBoundary';
import { initGA } from './utils/analytics';

// Инициализация GA4 с заглушкой или переменной окружения
initGA('G-XXXXXXXXXX'); // Замените на реальный ID в продакшене

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
