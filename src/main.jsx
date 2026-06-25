// Ponto de entrada da aplicação React
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Importa o CSS do Bootstrap (conforme Passo 2 do roteiro)
import 'bootstrap/dist/css/bootstrap.min.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
