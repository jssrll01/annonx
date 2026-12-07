import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/theme.css';
import './styles/layout.css';
import './styles/anim.css';
import './styles/pages.css';
import './styles/feed.css';
import './pwa.js';
import './guard.js';

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
