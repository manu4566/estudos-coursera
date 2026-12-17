import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/base.css';
import './styles/layout.css';
import './styles/header.css';
import './styles/index-list.css';
import './styles/stage.css';
import './styles/illustration.css';
import './styles/panel.css';
import './styles/viewer3d.css';
import './styles/help.css';
import './styles/credits.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
