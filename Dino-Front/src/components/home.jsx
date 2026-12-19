import React, { useState, useEffect, useMemo, useRef } from "react";
//import "./home.css";


// Componentes y servicios utilizados en la página de inicio.

/*
import Layout from "../components/Layout";
import api from "../api/axios.js";
import { Link } from "react-router-dom";
import "@fontsource/aldrich";
import Tarjetas from "../components/Tarjetas.jsx";
*/
/**
 * Mezcla aleatoriamente los elementos de un array.
 *
 * Se crea una copia para no modificar el array original.
 * El algoritmo recorre el array desde el final y cambia cada
 * elemento de posición con otro elegido aleatoriamente.
 *
 * @param {Array} array - Elementos que se quieren mezclar.
 * @returns {Array} Nueva copia del array con sus elementos mezclados.
 */


function shuffleArray(array) {
  const arr = array.slice();

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}

/**
 * Página principal de UCA Robotics.
 *
 * Contiene el carrusel de presentación, las últimas noticias,
 * las tarjetas informativas, los accesos a secciones destacadas
 * y el carrusel horizontal de proyectos recientes.
 */
export default function Home() {
  // ---------------------------------------------------------
  // CARRUSEL PRINCIPAL
  // ---------------------------------------------------------

  // Listado completo de imágenes disponibles para el carrusel.
  // Cada diapositiva tiene un identificador y la imagen correspondiente.
  const allSlides = [
    { id: 1, imagen: slide1 },
    { id: 2, imagen: slide2 },
    { id: 3, imagen: slide3 },
    { id: 4, imagen: slide4 },
    { id: 5, imagen: slide5 },
    { id: 6, imagen: slide6 },
    { id: 7, imagen: slide7 },
    { id: 8, imagen: slide8 },
    { id: 9, imagen: slide9 },
  ];

  // Mezcla las imágenes y selecciona cinco para mostrar.
  // useMemo evita repetir esta selección durante los renderizados.
  const slides = useMemo(() => {
    return shuffleArray(allSlides).slice(0, 5);
  }, []);

  // Índice de la diapositiva que se está mostrando actualmente.
  const [currentSlide, setCurrentSlide] = useState(0);

  // Coordenadas horizontales inicial y final del gesto táctil.
  // Se utilizan para detectar los deslizamientos en dispositivos móviles.
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // Inicializa el carrusel en la primera diapositiva después del montaje.
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSlide(0);
    }, 100);

    // Limpia el temporizador si el componente se desmonta.
    return () => clearTimeout(timer);
  }, []);

  // Cambia automáticamente de diapositiva cada 5,5 segundos.
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);

    // Detiene el intervalo cuando el componente se desmonta
    // o cuando cambia la dependencia del efecto.
    return () => clearInterval(interval);
  }, [slides]);

  // Retrocede una diapositiva.
  // El módulo permite volver a la última cuando se está en la primera.
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Avanza una diapositiva.
  // Al llegar a la última, vuelve automáticamente a la primera.
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Selecciona directamente una diapositiva mediante su índice.
  // Se utiliza al pulsar los indicadores inferiores del carrusel.
  const handleSlideChange = (index) => {
    setCurrentSlide(index);
  };

  // Guarda la posición horizontal inicial del dedo al comenzar
  // un gesto táctil sobre el carrusel.
  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  // Actualiza la posición horizontal del dedo mientras se desliza.
  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  // Comprueba la distancia recorrida al terminar el gesto táctil.
  // Si supera el umbral establecido, cambia a la diapositiva
  // anterior o siguiente según la dirección del movimiento.
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const threshold = 50;

    if (distance > threshold) {
      nextSlide();
    } else if (distance < -threshold) {
      prevSlide();
    }
  };

  // ---------------------------------------------------------
  // CARGA Y CARRUSEL HORIZONTAL DE PROYECTOS
  // ---------------------------------------------------------

  // Estado que almacena los proyectos obtenidos del servidor.
  const [proyectos, setProyectos] = useState([]);

  // Indica si la petición de proyectos sigue ejecutándose.
  const [loadingProyectos, setLoadingProyectos] = useState(true);

  // Almacena el mensaje de error si no se pueden obtener los proyectos.
  const [errorProyectos, setErrorProyectos] = useState(null);

  // Solicita los proyectos al backend cuando se carga el componente.
  useEffect(() => {
    const fetchProyectos = async () => {
      setLoadingProyectos(true);
      setErrorProyectos(null);

      try {
        const response = await api.get("/proyectos");

        // Ordena los proyectos por año, de más reciente a más antiguo.
        // Se contemplan diferentes formatos del campo ANIO.
        const sorted = [...response.data].sort((a, b) => {
          const getYear = (proy) => {
            if (!proy.ANIO) return 0;

            if (typeof proy.ANIO === "number") return proy.ANIO;

            const yearFromString = parseInt(proy.ANIO);

            if (!isNaN(yearFromString)) return yearFromString;

            // Si el año no se puede convertir directamente,
            // intenta obtener los cuatro últimos dígitos del valor.
            const match = proy.ANIO.match(/(\d{4})$/);

            if (match) return parseInt(match[1]);

            return 0;
          };

          return getYear(b) - getYear(a);
        });

        // Guarda únicamente los siete proyectos más recientes.
        setProyectos(sorted.slice(0, 7));
        setLoadingProyectos(false);
      } catch (err) {
        // Informa del error y finaliza el estado de carga.
        setErrorProyectos("Error al cargar los proyectos");
        setLoadingProyectos(false);
      }
    };

    fetchProyectos();
  }, []);

  // Referencia al contenedor del carrusel horizontal.
  // Permite controlar su desplazamiento desde JavaScript.
  const carouselRef = useRef(null);

  // Ajusta la posición inicial del carrusel cuando ya hay proyectos.
  // Se calcula el ancho de las tarjetas y del contenedor para
  // establecer el desplazamiento horizontal inicial.
  useEffect(() => {
    if (carouselRef.current && proyectos.length > 0) {
      // Obtiene el ancho de la primera tarjeta.
      // Si no está disponible, utiliza 240 píxeles como referencia.
      const cardWidth = carouselRef.current.firstChild
        ? carouselRef.current.firstChild.offsetWidth
        : 240;

      // Número de tarjetas que se pretende mostrar simultáneamente.
      const visibleCards = 4;

      // Calcula el ancho total estimado de las tarjetas y sus separaciones.
      const totalWidth =
        proyectos.length * cardWidth + (proyectos.length - 1) * 40; // 40px gap

      // Obtiene el ancho visible del contenedor del carrusel.
      const containerWidth = carouselRef.current.offsetWidth;

      // Determina el desplazamiento horizontal inicial.
      let scrollTo = 0;

      if (proyectos.length <= visibleCards) {
        // Si hay cuatro tarjetas o menos, mantiene el desplazamiento inicial.
        scrollTo = 0;
      } else {
        // Si hay más de cuatro tarjetas, comienza desde la primera.
        scrollTo = 0;
      }

      // Aplica la posición inicial al contenedor.
      carouselRef.current.scrollLeft = scrollTo;
    }
  }, [proyectos]);

  // Desplaza el carrusel hacia la izquierda dos tarjetas.
  const scrollLeft = () => {
    if (carouselRef.current) {
      // Busca una tarjeta para calcular el desplazamiento necesario.
      // Se suma el espacio de separación entre tarjetas (40 píxeles).
      const card = carouselRef.current.querySelector(".proyecto-card-carousel");
      const cardWidth = card ? card.offsetWidth + 40 : 240 + 40; // 40px gap

      // Realiza un desplazamiento suave hacia la izquierda.
      carouselRef.current.scrollBy({
        left: -cardWidth * 2,
        behavior: "smooth",
      });
    }
  };

  // Desplaza el carrusel hacia la derecha dos tarjetas.
  const scrollRight = () => {
    if (carouselRef.current) {
      // Calcula el ancho de una tarjeta más su separación.
      const card = carouselRef.current.querySelector(".proyecto-card-carousel");
      const cardWidth = card ? card.offsetWidth + 40 : 240 + 40; // 40px gap

      // Realiza un desplazamiento suave hacia la derecha.
      carouselRef.current.scrollBy({ left: cardWidth * 2, behavior: "smooth" });
    }
  };

  // ---------------------------------------------------------
  // ÚLTIMAS NOTICIAS
  // ---------------------------------------------------------

  // Almacena las noticias que se mostrarán en la página principal.
  const [ultimasNoticias, setUltimasNoticias] = useState([]);

  // Indica si la petición de noticias sigue ejecutándose.
  const [loadingNoticias, setLoadingNoticias] = useState(true);

  // Almacena el mensaje de error si no se pueden obtener las noticias.
  const [errorNoticias, setErrorNoticias] = useState(null);

  // Solicita las noticias al backend al cargar el componente.
  useEffect(() => {
    const fetchNoticias = async () => {
      setLoadingNoticias(true);
      setErrorNoticias(null);

      try {
        const response = await api.get("/noticias");

        // Ordena las noticias por fecha, de más reciente a más antigua.
        const sorted = [...response.data].sort(
          (a, b) => new Date(b.fecha) - new Date(a.fecha)
        );

        // Guarda únicamente la noticia más reciente.
        setUltimasNoticias(sorted.slice(0, 1));
        setLoadingNoticias(false);
      } catch (err) {
        // Informa del error y finaliza el estado de carga.
        setErrorNoticias("Error al cargar las noticias");
        setLoadingNoticias(false);
      }
    };

    fetchNoticias();
  }, []);

  // Comprueba si una noticia se ha publicado hace menos de cinco días.
  // Se utiliza para decidir si debe mostrarse la etiqueta NEW.
  const isNew = (fecha) => {
    if (!fecha) return false;

    const created = new Date(fecha);
    const now = new Date();
    const diffMs = now - created;
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    return diffDays < 5;
  };

  // Convierte una fecha en un texto legible en español.
  // Si no existe una fecha, devuelve un mensaje alternativo.
  const formatDate = (fecha) => {
    if (!fecha) return "Fecha no disponible";

    const d = new Date(fecha);

    return d.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // ---------------------------------------------------------
  // ESTRUCTURA VISUAL DE LA PÁGINA
  // ---------------------------------------------------------

  return (
    <Layout>
      {/* -----------------------------------------------------
          CARRUSEL PRINCIPAL
          Presenta imágenes del grupo de investigación.
          Permite avanzar mediante botones, indicadores o gestos táctiles.
      ------------------------------------------------------ */}
      <section
        className="carousel-container"
        aria-label="Presentación del grupo de investigación Robótica aplicada"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Título del carrusel para la disposición de pantalla horizontal. */}
        <div className="carousel-title-overlay-hr" aria-hidden="true">
          <span className="titulo-linea1">
            Grupo de investigación Robótica aplicada
          </span>
          <span className="tep940">TEP940</span>
        </div>

        {/* Título alternativo para la disposición de pantalla vertical. */}
        <div className="carousel-title-overlay-lr" aria-hidden="true">
          <span className="titulo-linea2">Grupo de investigación</span>
          <span className="titulo-linea3">Robótica aplicada</span>
          <span className="tep940">TEP940</span>
        </div>

        {/* Botón para retroceder a la diapositiva anterior. */}
        <button
          type="button"
          className="carousel-button prev"
          onClick={prevSlide}
          aria-label="Mostrar diapositiva anterior"
        >
          ◄
        </button>

        {/* Contenedor de las imágenes del carrusel.
            La clase active identifica la diapositiva seleccionada. */}
        <div className="carousel-slides">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`carousel-slide ${
                index === currentSlide ? "active" : ""
              }`}
              role="img"
              aria-label={`Imagen ${index + 1} de ${slides.length}`}
              aria-hidden={index !== currentSlide}
              style={{
                backgroundImage: `url(${slide.imagen})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            />
          ))}
        </div>

        {/* Botón para avanzar a la diapositiva siguiente. */}
        <button
          type="button"
          className="carousel-button next"
          onClick={nextSlide}
          aria-label="Mostrar diapositiva siguiente"
        >
          ►
        </button>

        {/* Indicadores inferiores para seleccionar una diapositiva concreta.
            aria-pressed identifica cuál está seleccionada actualmente. */}
        <div className="carousel-dots" aria-label="Seleccionar diapositiva">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`dot ${index === currentSlide ? "active" : ""}`}
              onClick={() => handleSlideChange(index)}
              aria-label={`Mostrar diapositiva ${index + 1}`}
              aria-pressed={index === currentSlide}
            />
          ))}
        </div>
      </section>

      {/* -----------------------------------------------------
          ÚLTIMAS NOTICIAS
          Muestra la noticia más reciente obtenida del backend.
      ------------------------------------------------------ */}
      <section
        className="nuevas-noticias-section"
        aria-labelledby="nuevas-noticias-titulo"
      >
        <header className="nuevas-noticias-header">
          <h2
            id="nuevas-noticias-titulo"
            className="nuevas-noticias-titulo"
          >
            Nuevas noticias
          </h2>
        </header>

        {/* El contenido cambia según el estado de la petición:
            carga, error o listado de noticias. */}
        <div className="ultimas-noticias-list">
          {loadingNoticias ? (
            <p className="loading" role="status">
              Cargando noticias...
            </p>
          ) : errorNoticias ? (
            <p className="error" role="alert">
              {errorNoticias}
            </p>
          ) : (
            ultimasNoticias.map((noticia) => (
              <article
                key={noticia.id}
                className="ultimas-noticias-supercard"
                aria-labelledby={`noticia-titulo-${noticia.id}`}
              >
                {/* Imagen de la noticia y etiqueta NEW cuando corresponde.
                    El texto alternativo está vacío porque la imagen se
                    utiliza como elemento decorativo de la tarjeta. */}
                <div className="ultimas-noticias-imgbox">
                  {noticia.imagen_url && (
                    <img
                      src={noticia.imagen_url}
                      alt=""
                      className="ultimas-noticias-img"
                    />
                  )}

                  {isNew(noticia.fecha) && (
                    <span className="ultimas-noticias-badge">
                      NEW
                    </span>
                  )}
                </div>

                {/* Información textual de la noticia. */}
                <div className="ultimas-noticias-infobox">
                  {/* Fecha formateada y asociada visualmente a la noticia. */}
                  <time className="ultimas-noticias-date">
                    {formatDate(noticia.fecha)}
                  </time>

                  {/* Título de la noticia. */}
                  <h3
                    id={`noticia-titulo-${noticia.id}`}
                    className="ultimas-noticias-title"
                  >
                    {noticia.titulo}
                  </h3>

                  {/* Descripción limitada a 200 caracteres.
                      Añade puntos suspensivos si el texto es más largo. */}
                  <p className="ultimas-noticias-desc">
                    {noticia.descripcion?.substring(0, 200)}
                    {noticia.descripcion?.length > 200 && "..."}
                  </p>

                  {/* Pie de la tarjeta con autor y enlaces de navegación. */}
                  <footer className="ultimas-noticias-footer">
                    <span className="ultimas-noticias-autor">
                      {noticia.autor || "Autor desconocido"}
                    </span>

                    {/* Acceso a la página de detalle de la noticia. */}
                    <Link
                      to={`/noticias/${noticia.id}`}
                      className="ultimas-noticias-leer-mas"
                      aria-label={`Leer noticia: ${noticia.titulo}`}
                    >
                      Leer más...
                    </Link>

                    {/* Acceso al listado completo de noticias. */}
                    <Link
                      to="/noticias"
                      className="ver-todas-noticias-btn"
                    >
                      Ver todas las noticias
                    </Link>
                  </footer>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      {/* -----------------------------------------------------
          TARJETAS INFORMATIVAS
          Componente independiente que contiene las tarjetas
          de información de la página principal.
      ------------------------------------------------------ */}
      <Tarjetas />

      {/* -----------------------------------------------------
          ACCESOS DESTACADOS
          Enlaces directos a las secciones principales del sitio.
      ------------------------------------------------------ */}
      <nav
        className="home-featured-boxes"
        aria-label="Secciones principales"
      >
        {/* Acceso a los Trabajos de Fin de Grado. */}
        <Link to="/fin_grado" className="featured-box tfg-box">
          <div className="featured-box-icon" aria-hidden="true">
            {/* Icono SVG decorativo de graduación. */}
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M12 3L2 8l10 5 10-5-10-5zm0 13v5m-7-7v2a7 7 0 0014 0v-2"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h3>Trabajos de Fin de Grado</h3>
          <p>
            Consulta los TFG realizados en el grupo, sus temáticas y resultados
            destacados.
          </p>
        </Link>

        {/* Acceso al listado de proyectos de investigación. */}
        <Link to="/proyectos" className="featured-box proyectos-box">
          <div className="featured-box-icon" aria-hidden="true">
            {/* Icono SVG decorativo de configuración/proyectos. */}
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <circle cx="12" cy="12" r="3" stroke="#fff" strokeWidth="2" />
              <path
                d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h.09A1.65 1.65 0 0011 3.09V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51h.09a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v.09A1.65 1.65 0 0020.91 11H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"
                stroke="#fff"
                strokeWidth="2"
              />
            </svg>
          </div>

          <h3>Proyectos</h3>
          <p>
            Descubre los proyectos de investigación y desarrollo en los que
            participa el grupo.
          </p>
        </Link>

        {/* Acceso a las publicaciones científicas del grupo. */}
        <Link to="/publicaciones" className="featured-box tfg-box">
          <div className="featured-box-icon" aria-hidden="true">
            {/* Icono SVG decorativo de calendario/publicaciones. */}
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M2 7a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V7z"
                stroke="#fff"
                strokeWidth="2"
              />
              <path d="M16 3v4M8 3v4" stroke="#fff" strokeWidth="2" />
            </svg>
          </div>

          <h3>Publicaciones</h3>
          <p>
            Accede a los artículos, ponencias y publicaciones científicas del
            grupo.
          </p>
        </Link>
      </nav>

      {/* -----------------------------------------------------
          ÚLTIMOS PROYECTOS
          Muestra un carrusel horizontal con los proyectos más recientes.
      ------------------------------------------------------ */}
      <div className="main-content">
        <section
          className="ultimos-proyectos-section"
          aria-labelledby="ultimos-proyectos-title"
        >
          <h2
            id="ultimos-proyectos-title"
            className="ultimos-proyectos-title"
          >
            Últimos proyectos
          </h2>

          {/* Muestra el estado de carga, el error o el carrusel
              dependiendo del resultado de la petición al backend. */}
          {loadingProyectos ? (
            <p className="loading" role="status">
              Cargando proyectos...
            </p>
          ) : errorProyectos ? (
            <p className="error" role="alert">
              {errorProyectos}
            </p>
          ) : proyectos.length === 0 ? (
            <p className="no-publicaciones" role="status">
              No se encontraron proyectos.
            </p>
          ) : (
            <div className="proyectos-carousel-wrapper">
              {/* Desplaza el carrusel dos tarjetas hacia la izquierda. */}
              <button
                type="button"
                className="carousel-h-button prev"
                onClick={scrollLeft}
                aria-label="Desplazar proyectos hacia la izquierda"
              >
                &lt;
              </button>

              {/* Contenedor desplazable de las tarjetas.
                  carouselRef permite controlarlo desde los botones laterales.
                  tabIndex={0} permite acceder al contenedor mediante teclado. */}
              <div
                className="proyectos-carousel"
                ref={carouselRef}
                role="region"
                aria-label="Carrusel de últimos proyectos"
                tabIndex={0}
              >
                {/* Genera una tarjeta por cada proyecto recibido.
                    Cada tarjeta enlaza con la página de detalle del proyecto. */}
                {proyectos.map((proyecto) => (
                  <Link
                    key={proyecto.id || proyecto.CODIGO}
                    to={`/proyectos/${proyecto.id || proyecto.CODIGO}`}
                    className="proyecto-card-carousel"
                  >
                    {/* Utiliza la imagen del proyecto o una imagen
                        predeterminada cuando no existe una propia. */}
                    <img
                      className="proyecto-img"
                      src={
                        proyecto.imagen_url
                          ? proyecto.imagen_url
                          : "/imgcar/slide01.webp"
                      }
                      alt=""
                      loading="lazy"
                    />

                    {/* Nombre del proyecto. */}
                    <h3 className="proyecto-titulo">
                      {proyecto.NOMBRE}
                    </h3>
                  </Link>
                ))}
              </div>

              {/* Desplaza el carrusel dos tarjetas hacia la derecha. */}
              <button
                type="button"
                className="carousel-h-button next"
                onClick={scrollRight}
                aria-label="Desplazar proyectos hacia la derecha"
              >
                &gt;
              </button>
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
}