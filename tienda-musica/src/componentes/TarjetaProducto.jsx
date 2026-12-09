import React from 'react';
import './TarjetaProducto.css';

const TarjetaProducto = ({ producto, agregarCarrito }) => {
  const { nombre, precio, imagen, categoria } = producto;

  return (
    <div className="tarjeta-producto">
      <div className="contenedor-imagen">
        <img src={imagen} alt={nombre} />
      </div>
      <div className="contenido-tarjeta">
        <span className="categoria-tag">{categoria}</span>
        <h3>{nombre}</h3>
        <p className="precio">Bs. {precio}</p>
        <button className="btn-agregar" onClick={() => agregarCarrito(producto)}>
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
};

export default TarjetaProducto;