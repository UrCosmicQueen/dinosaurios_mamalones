
import React from 'react';
import Navbar from './navbar';
import Body from './body';
import Footer from './Footer';


// Componente que establece la estructura general de las páginas.
// Recibe el contenido mediante children y añade el pie de página.
export default function Layout() {
  return (
    <div>
      <Navbar/>
      <Body/>
      <Footer/>
    </div>
  );
}