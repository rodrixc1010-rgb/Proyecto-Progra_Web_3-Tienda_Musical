import React, { useState } from 'react';
import './ModalCarrito.css';

const ModalCarrito = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) => {
  const [paso, setPaso] = useState('carrito');
  const [metodoPago, setMetodoPago] = useState('qr');

  if (!isOpen) return null;

  const total = cartItems.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  const handleCerrar = () => {
    setPaso('carrito');
    onClose();
  };

  const handleConfirmarPago = (e) => {
    e.preventDefault();
    setPaso('exito');
    onClearCart();
  };

  return (
    <div className="cart-overlay">
      <div className="cart-modal">
        <div className="cart-header">
          <h2>{paso === 'carrito' ? 'Tu Carrito de Compras' : paso === 'pago' ? 'Finalizar Pago' : 'Confirmación'}</h2>
          <button className="cart-close-btn" onClick={handleCerrar}>×</button>
        </div>

        <div className="cart-body">
          {paso === 'carrito' && (
            cartItems.length === 0 ? (
              <p className="cart-empty">El carrito está vacío</p>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <h4>{item.nombre}</h4>
                    <p className="cart-item-price">Bs. {item.precio}</p>
                  </div>
                  <div className="cart-item-controls">
                    <button onClick={() => onUpdateQuantity(item.id, item.cantidad - 1)}>-</button>
                    <span>{item.cantidad}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.cantidad + 1)}>+</button>
                  </div>
                  <button className="cart-remove-btn" onClick={() => onRemoveItem(item.id)}>🗑️</button>
                </div>
              ))
            )
          )}

          {paso === 'pago' && (
            <form onSubmit={handleConfirmarPago}>
              <p className="subtitulo-pago">Monto a pagar: <strong>Bs. {total}</strong></p>

              <div className="opciones-pago-grupo">
                <label className={`opcion-pago-card ${metodoPago === 'qr' ? 'activa' : ''}`}>
                  <input type="radio" name="pago" checked={metodoPago === 'qr'} onChange={() => setMetodoPago('qr')} />
                  <span>📱 Pago con QR (Simple)</span>
                </label>
                <label className={`opcion-pago-card ${metodoPago === 'tarjeta' ? 'activa' : ''}`}>
                  <input type="radio" name="pago" checked={metodoPago === 'tarjeta'} onChange={() => setMetodoPago('tarjeta')} />
                  <span>💳 Tarjeta Débito / Crédito</span>
                </label>
              </div>

              {metodoPago === 'qr' ? (
                <div className="box-qr">
                  <span style={{ fontSize: '3rem' }}>🔳</span>
                  <p>Escanea el QR con tu aplicación bancaria</p>
                </div>
              ) : (
                <div className="inputs-tarjeta">
                  <input type="text" placeholder="Número de tarjeta" required />
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input type="text" placeholder="MM/AA" required />
                    <input type="password" placeholder="CVV" required />
                  </div>
                </div>
              )}

              <div className="cart-actions">
                <button type="button" className="btn-clear" onClick={() => setPaso('carrito')}>Volver</button>
                <button type="submit" className="btn-checkout">Pagar Bs. {total}</button>
              </div>
            </form>
          )}

          {paso === 'exito' && (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <span style={{ fontSize: '3.5rem' }}>🎉</span>
              <h3>¡Compra exitosa!</h3>
              <p style={{ color: '#64748b', margin: '1rem 0' }}>Gracias por tu pedido en MusicStore.</p>
              <button className="btn-checkout" style={{ width: '100%' }} onClick={handleCerrar}>Entendido</button>
            </div>
          )}
        </div>

        {paso === 'carrito' && cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total:</span>
              <strong>Bs. {total}</strong>
            </div>
            <div className="cart-actions">
              <button className="btn-clear" onClick={onClearCart}>Vaciar</button>
              <button className="btn-checkout" onClick={() => setPaso('pago')}>Finalizar Compra</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModalCarrito;