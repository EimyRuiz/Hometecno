import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
// Escenas 3D (celular del inicio y microscopio de Micro). Se montan solas
// en cualquier <canvas data-ht-3d> que aparezca en la página.
import './three/ht3d.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
