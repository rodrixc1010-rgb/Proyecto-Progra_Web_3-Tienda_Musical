import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../componentes/TarjetaProducto';
import './Home.css';

// Imágenes por defecto para cada categoría si el backend devuelve un producto sin campo imagen
const imagenesPorDefecto = {
  Guitarras: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?auto=format&fit=crop&w=500&q=80",
  Baterías: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=500&q=80",
  Teclados: "https://images.unsplash.com/photo-1552422535-c45813c61732?auto=format&fit=crop&w=500&q=80"
};

const categoriasData = [
  { nombre: "Guitarras", imagen: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=300&q=80" },
  { nombre: "Baterías", imagen: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=300&q=80" },
  { nombre: "Teclados", imagen: "https://images.unsplash.com/photo-1552422535-c45813c61732?auto=format&fit=crop&w=300&q=80" }
];

const Home = ({ agregarCarrito }) => {
  const [productos, setProductos] = useState([]);
  const [categoria, setCategoria] = useState("Todos");

  // Petición al Backend usando Axios (Estilo de las diapositivas del licenciado)
  const obtenerProductos = async () => {
    try {
      const respuesta = await axios.get("https://musicstore-backend-ra9i.onrender.com/productos");
      setProductos(respuesta.data);
    } catch (error) {
      console.error("Error al obtener los productos desde MySQL:", error);
    }
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  // Filtrar productos por la categoría seleccionada
  const filtrados = categoria === "Todos"
    ? productos
    : productos.filter(p => p.categoria === categoria);

  return (
    <div className="home-container">
      {/* 1. SECCIÓN HERO */}
      <section className="hero" id="inicio">
        <div className="hero-texto">
          <span className="etiqueta">BIENVENIDO A MUSICSTORE</span>
          <h1>Encuentra tu próximo instrumento musical</h1>
          <p>Guitarras, baterías, teclados y accesorios para dar vida a tu pasión por la música.</p>
          <a href="#productos" className="btn-principal">Comprar ahora →</a>
        </div>
        <div className="hero-imagen-contenedor" style={{ width: '40%', maxWidth: '400px' }}>
          <img 
            src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80" 
            alt="Música" 
            style={{ width: '100%', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', objectFit: 'cover' }}
          />
        </div>
      </section>

      {/* 2. SECCIÓN CATEGORÍAS */}
      <section className="seccion" id="categorias">
        <h2>Nuestras categorías</h2>
        <p className="descripcion">Explora nuestros instrumentos musicales</p>
        <div className="categorias">
          {categoriasData.map((cat) => (
            <div className="categoria" key={cat.nombre} onClick={() => setCategoria(cat.nombre)} style={{cursor: 'pointer'}}>
              <img 
                src={cat.imagen} 
                alt={cat.nombre} 
                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '50%', marginBottom: '15px' }} 
              />
              <h3>{cat.nombre}</h3>
              <p>Ver instrumentos →</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SECCIÓN PRODUCTOS CON FILTROS Y DATOS DESDE MYSQL */}
      <section className="seccion fondo-gris" id="productos">
        <h2>Productos destacados</h2>
        <p className="descripcion">Encuentra tu instrumento ideal</p>
        
        <div className="filtros">
          {["Todos", "Guitarras", "Baterías", "Teclados"].map(cat => (
            <button key={cat} className={categoria === cat ? "activo" : ""} onClick={() => setCategoria(cat)}>
              {cat}
            </button>
          ))}
        </div>
        
        <div className="productos-grid">
          {filtrados.map(prod => {
            // Aseguramos que la tarjeta tenga una imagen válida
            const productoFormateado = {
              ...prod,
              imagen: prod.imagen || imagenesPorDefecto[prod.categoria] || imagenesPorDefecto.Guitarras
            };

            return (
              <ProductCard 
                key={prod.id} 
                producto={productoFormateado} 
                agregarCarrito={agregarCarrito} 
              />
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;