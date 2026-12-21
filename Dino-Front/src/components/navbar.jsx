import React from 'react';
import '../styles/temp.css'

// Componente que establece la estructura general de las páginas.
// Recibe el contenido mediante children y añade el pie de página.
export default function Navbar() {
  return (
    <><main>
        <button>inicio</button>
        <button>quienes somos</button>  
        <button>contactanos</button>
        <button>iniciar sesion</button>
    
    </main></>
  );
}