// Point d'entrée de l'application : injecte le composant App dans le DOM
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Récupère la div id="root" de index.html et y injecte le composant App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // StrictMode active des vérifications supplémentaires en développement
  <React.StrictMode>
    <App />
  </React.StrictMode>
);