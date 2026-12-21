import React from 'react';
import '../styles/temp.css'

// Componente que establece la estructura general de las páginas.
// Recibe el contenido mediante children y añade el pie de página.
export default function Dinocard() {

    let nombre="nombre"
    let imagenDinosaurio="imagen"
    let lineaTemporal="linea temporal"

    let longitud="longitud"
    let masa="masa"
    let dieta="dieta"

    let diagnosis="diagnosis"
    let paleoAmbiente="paleoambiente"

    let filogenia ="filogenia"



  return (
    <>
    <main>
        <section>
            {nombre}
        </section>
        <section>
            <article>
                <div>
                   {imagenDinosaurio}
                </div>
                <div>
                    {lineaTemporal}
                </div>  
            </article>
            <article>
                <section>
                    <div>{longitud}</div>
                    <div>{masa}</div>
                    <div>{dieta}</div>
                </section>
                <section>
                    <div>{diagnosis}</div>
                    <div>{paleoAmbiente}</div>
                </section>
                <section>
                    <div>

                    {filogenia}
                    </div>
                </section>
            </article>
        </section>
    </main>
    </>
  );
}