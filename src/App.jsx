import { useState } from 'react'
import './App.css'
// 1. Importamos el componente (ajusta la ruta si es necesario)
import Home from './components/home-header';

function App() {
  return (
    <>
      {/* 2. Llamamos al componente aquí */}
      <Home />

      {/* Si quieres mantener el contador de Vite abajo, déjalo, 
          si no, puedes borrar todo lo que sigue */}
      <div className="card">
        <p>¡Bienvenido a la nueva interfaz de AgroFinanzas!</p>
      </div>
    </>
  )
}

export default App