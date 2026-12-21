import React from 'react';
import Lineatemporal from './linea temporal';
import Dinocard from './dinocard';

// Componente que establece la estructura general de las páginas.
// Recibe el contenido mediante children y añade el pie de página.
export default function Body() {
  return (
    <><main>
        <Dinocard/>
        lorem ipsum 🥵
        <Lineatemporal/>
    </main></>
  );
}