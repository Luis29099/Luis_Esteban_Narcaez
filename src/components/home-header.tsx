import React from 'react';
import './Home.css'; // Importamos el CSS que verás abajo

const Home = () => {
  return (
    <div className="container-fluid p-0">
      {/* HERO */}
      <section className="hero-section position-relative">
        <img 
          src="https://images.unsplash.com/photo-1677123618781-a713408ebc59?q=80&w=1170&auto=format&fit=crop"
          alt="Imagen granja"
          className="w-100"
          style={{ height: '500px', objectFit: 'cover', filter: 'brightness(0.45)' }}
        />

        <div className="position-absolute top-50 start-50 translate-middle text-center text-white">
          <h1 className="display-5 fw-bold mb-3">
            Bienvenido a <span className="remarcado">AgroFinanzas</span>
          </h1>
          <p className="lead mb-4">Tu aliado digital para el crecimiento sostenible del campo colombiano</p>
          {/* Si usas react-router-dom, cambia <a> por <Link to="/register"> */}
          <a href="/register" className="btn-comenzar">Comenzar</a>
        </div>
      </section>

      {/* PRESENTACIÓN */}
      <section className="presentacion container my-5 p-5 text-light">
        <h2 className="Titulo">¿Quiénes somos?</h2>
        <p className="lead text-justify mb-3">
          AgroFinanzas es una plataforma digital comprometida con el fortalecimiento del sector rural. Nacemos con la misión de apoyar a
          los agricultores en el manejo eficiente de sus finanzas, el cuidado responsable de sus cultivos y el bienestar de sus animales,
          brindándoles herramientas prácticas, accesibles y adaptadas a sus realidades.
        </p>
        <p className="text-light opacity-75 text-justify">
          Creemos en el poder del conocimiento y la tecnología para transformar vidas. Por eso, trabajamos para que cada campesino tenga acceso a información clara,
          recomendaciones útiles y un entorno digital amigable que le permita tomar mejores decisiones, mejorar su productividad y asegurar un futuro más próspero
          para su familia y su comunidad.
          <br /><br />
          FARMFINANC no es solo una app. Es un aliado del campo, una apuesta por la inclusión, y un paso firme hacia un desarrollo rural más justo, sostenible e inteligente.
        </p>
      </section>
    </div>
  );
};

export default Home;