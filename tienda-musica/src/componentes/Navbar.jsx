import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ cartCount = 0, abrirCarrito }) => {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        🎵 MusicStore
      </Link>

      <nav>
        <Link to="/">Inicio</Link>
        <a href="#categorias">Categorías</a>
        <a href="#productos">Productos</a>
        <Link to="/registro">Registrarse</Link>
        <Link to="/login">Ingresar (Admin)</Link>
      </nav>

      <button className="carrito" onClick={abrirCarrito}>
        🛒 Carrito ({cartCount})
      </button>
    </header>
  );
};

export default Navbar;