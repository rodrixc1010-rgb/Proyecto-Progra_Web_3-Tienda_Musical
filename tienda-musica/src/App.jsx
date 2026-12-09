// Punto 4: Aplicación SPA desarrollada en React con React Router
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Punto 2: Componente del Menú de Navegación principal
import Navbar from './componentes/Navbar';
import Footer from './componentes/Footer';
import ModalCarrito from './componentes/ModalCarrito';
import Home from './paginas/Home';

// Rutas asociadas a los requerimientos del proyecto
import Login from './paginas/Login';       // Punto 10 y 11
import Registro from './paginas/Registro'; // Punto 9
import PanelControl from './paginas/PanelControl'; // Punto 3, 7, 8 y 13

import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Funciones de gestión del carrito de compras
  const handleAgregarCarrito = (producto) => {
    setCart((prevCart) => {
      const existe = prevCart.find((item) => item.id === producto.id);
      if (existe) {
        return prevCart.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prevCart, { ...producto, cantidad: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id, nuevaCantidad) => {
    if (nuevaCantidad <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, cantidad: nuevaCantidad } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <Router>
      {/* Punto 14: Estructura contenedora responsive para dispositivos móviles */}
      <div className="app-container">
        {/* Punto 2: Menú superior integrado */}
        <Navbar cartCount={totalItems} abrirCarrito={() => setIsCartOpen(true)} />

        {/* Mapeo de rutas de la aplicación */}
        <Routes>
          <Route path="/" element={<Home agregarCarrito={handleAgregarCarrito} />} />
          <Route path="/login" element={<Login />} />       {/* Punto 10 y 11 */}
          <Route path="/registro" element={<Registro />} />   {/* Punto 9 */}
          <Route path="/dashboard" element={<PanelControl />} /> {/* Punto 3, 7, 8 y 13 */}
        </Routes>

        <Footer />

        <ModalCarrito
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />
      </div>
    </Router>
  );
}

export default App;