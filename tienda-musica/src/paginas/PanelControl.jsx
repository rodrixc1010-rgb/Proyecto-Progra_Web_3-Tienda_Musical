import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './PanelControl.css';

// Endpoints del Backend Node.js
const API_URL = 'https://musicstore-backend-ra9i.onrender.com/productos';
const API_LOGOUT = 'https://musicstore-backend-ra9i.onrender.com/usuarios/logout';

const PanelControl = () => {
  const navigate = useNavigate();
  const [seccionActiva, setSeccionActiva] = useState('crud');
  const [productos, setProductos] = useState([]);

  // Estados del Formulario (Crear / Editar)
  const [mostrarModal, setMostrarModal] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [formNombre, setFormNombre] = useState('');
  const [formCategoria, setFormCategoria] = useState('Guitarras');
  const [formPrecio, setFormPrecio] = useState('');
  const [formStock, setFormStock] = useState('');

  // Punto 3: Consulta GET a MySQL para obtener la lista actualizada de productos
  const obtenerProductos = async () => {
    try {
      const respuesta = await axios.get(API_URL);
      setProductos(respuesta.data);
    } catch (error) {
      console.error('Error al obtener productos desde MySQL:', error);
    }
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  // Punto 13: Función para registrar el evento de 'salida' (Logout) en logs_acceso
  const handleLogout = async () => {
    try {
      const usuarioGuardado = JSON.parse(localStorage.getItem('usuario')) || {};
      await axios.post(API_LOGOUT, {
        usuario_id: usuarioGuardado.id || null
      });
    } catch (error) {
      console.error('Error al registrar el evento de salida:', error);
    } finally {
      localStorage.removeItem('usuario');
      navigate('/login');
    }
  };

  const handleNuevoProducto = () => {
    setEditandoId(null);
    setFormNombre('');
    setFormCategoria('Guitarras');
    setFormPrecio('');
    setFormStock('');
    setMostrarModal(true);
  };

  const handleEditar = (prod) => {
    setEditandoId(prod.id);
    setFormNombre(prod.nombre);
    setFormCategoria(prod.categoria);
    setFormPrecio(prod.precio);
    setFormStock(prod.stock);
    setMostrarModal(true);
  };

  // Punto 3: Eliminación Lógica (Cambia el estado entre 'Activo' e 'Inactivo' sin borrar la fila de MySQL)
  const handleEliminacionLogica = async (prod) => {
    try {
      const nuevoEstado = prod.estado === 'Activo' ? 'Inactivo' : 'Activo';
      await axios.patch(`${API_URL}/${prod.id}`, {
        nombre: prod.nombre,
        categoria: prod.categoria,
        precio: Number(prod.precio),
        stock: Number(prod.stock),
        estado: nuevoEstado
      });
      obtenerProductos(); // Recargar la lista desde la base de datos
    } catch (error) {
      console.error('Error al cambiar el estado del producto:', error);
    }
  };

  // Punto 3: Guardar producto (POST para Crear / PATCH para Editar)
  const handleGuardarProducto = async (e) => {
    e.preventDefault();
    if (!formNombre || !formPrecio || !formStock) return;

    const datosProducto = {
      nombre: formNombre,
      categoria: formCategoria,
      precio: Number(formPrecio),
      stock: Number(formStock),
      estado: 'Activo'
    };

    try {
      if (editandoId) {
        await axios.patch(`${API_URL}/${editandoId}`, datosProducto);
      } else {
        await axios.post(API_URL, datosProducto);
      }
      setMostrarModal(false);
      obtenerProductos();
    } catch (error) {
      console.error('Error al guardar el producto:', error);
    }
  };

  // Punto 7: Generación y exportación de reporte en formato PDF
  const handleImprimirPDF = () => {
    window.print();
  };

  return (
    <section className="panel-container">
      {/* HEADER DEL PANEL CON BOTÓN CERRAR SESIÓN (Punto 13) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 className="panel-titulo" style={{ margin: 0 }}>Panel de Control</h2>
          <p className="panel-subtitulo" style={{ margin: 0 }}>Gestión de inventario y reportes</p>
        </div>
        {/* Punto 13: Botón de Cerrar Sesión */}
        <button 
          onClick={handleLogout}
          style={{
            background: '#ef4444',
            color: '#ffffff',
            border: 'none',
            padding: '0.6rem 1.2rem',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          🚪 Cerrar Sesión (Punto 13)
        </button>
      </div>
      
      {/* TARJETAS DE NAVEGACIÓN DENTRO DEL PANEL */}
      <div className="panel-grid-navegacion">
        <div 
          className={`panel-card-nav ${seccionActiva === 'crud' ? 'activa' : ''}`}
          onClick={() => setSeccionActiva('crud')}
        >
          <span className="panel-card-icono">📝</span>
          <h3>CRUD Productos</h3>
          <p>Punto 3: Eliminación lógica</p>
        </div>

        <div 
          className={`panel-card-nav ${seccionActiva === 'stats' ? 'activa' : ''}`}
          onClick={() => setSeccionActiva('stats')}
        >
          <span className="panel-card-icono">📊</span>
          <h3>Estadísticas</h3>
          <p>Punto 8: Gráfico estadístico</p>
        </div>

        <div 
          className={`panel-card-nav ${seccionActiva === 'pdf' ? 'activa' : ''}`}
          onClick={() => setSeccionActiva('pdf')}
        >
          <span className="panel-card-icono">📄</span>
          <h3>Reportes PDF</h3>
          <p>Punto 7: Reporte en PDF</p>
        </div>
      </div>

      {/* ================= SECCIÓN 1: CRUD DE PRODUCTOS (PUNTO 3) ================= */}
      {seccionActiva === 'crud' && (
        <div className="panel-seccion-contenido">
          <div className="panel-seccion-header">
            <h3>Listado de Instrumentos (CRUD con MySQL - Punto 3)</h3>
            <button className="btn-principal" onClick={handleNuevoProducto}>
              + Nuevo Producto
            </button>
          </div>

          <div className="tabla-responsive">
            <table className="tabla-crud">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio (Bs.)</th>
                  <th>Stock</th>
                  <th>Estado (Eliminación Lógica)</th>
                  <th style={{ textAlign: 'center' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map(p => (
                  <tr key={p.id} className={p.estado === 'Inactivo' ? 'fila-inactiva' : ''}>
                    <td>#{p.id}</td>
                    <td className="texto-bold">{p.nombre}</td>
                    <td>{p.categoria}</td>
                    <td className="texto-precio">Bs. {p.precio}</td>
                    <td>{p.stock} unidades</td>
                    <td>
                      {/* Estado visual de eliminación lógica */}
                      <span className={`badge-estado ${p.estado === 'Activo' ? 'badge-activo' : 'badge-inactivo'}`}>
                        {p.estado}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button className="btn-accion-editar" onClick={() => handleEditar(p)}>
                        ✏️ Editar
                      </button>
                      {/* Punto 3: Botón para alternar eliminación lógica */}
                      <button 
                        className={`btn-accion-estado ${p.estado === 'Activo' ? 'btn-inactivar' : 'btn-activar'}`}
                        onClick={() => handleEliminacionLogica(p)}
                      >
                        {p.estado === 'Activo' ? '🗑️ Inactivar' : '🔄 Activar'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================= SECCIÓN 2: GRÁFICO ESTADÍSTICO (PUNTO 8) ================= */}
      {seccionActiva === 'stats' && (
        <div className="panel-seccion-contenido">
          <div className="panel-seccion-header" style={{ display: 'block', marginBottom: '15px' }}>
            <h3>Estadísticas e Indicadores clave (Punto 8)</h3>
            <p>Resumen del rendimiento comercial de MusicStore</p>
          </div>

          <div className="grid-metricas">
            <div className="card-metrica">
              <h4>Total de Instrumentos</h4>
              <p className="metrica-azul">{productos.length}</p>
            </div>
            <div className="card-metrica">
              <h4>Productos Activos</h4>
              <p className="metrica-verde">
                {productos.filter(p => p.estado === 'Activo').length}
              </p>
            </div>
            <div className="card-metrica">
              <h4>Stock Total</h4>
              <p className="metrica-oscuro">
                {productos.reduce((acc, p) => acc + Number(p.stock), 0)} uds.
              </p>
            </div>
          </div>

          {/* Punto 8: Representación de Gráfico Estadístico de Barras por Categoría */}
          <h4 style={{ color: '#172b4d', margin: '20px 0 10px 0' }}>
            Distribución de Stock por Categoría (Gráfico Estadístico - Punto 8)
          </h4>
          <div className="contenedor-grafico">
            <div>
              <div className="item-barra-header">
                <span>Guitarras</span>
                <strong>{productos.filter(p => p.categoria === 'Guitarras').reduce((acc, p) => acc + Number(p.stock), 0)} unidades</strong>
              </div>
              <div className="barra-fondo">
                <div className="barra-relleno bg-guitarras" style={{ width: '70%' }}></div>
              </div>
            </div>

            <div>
              <div className="item-barra-header">
                <span>Teclados</span>
                <strong>{productos.filter(p => p.categoria === 'Teclados').reduce((acc, p) => acc + Number(p.stock), 0)} unidades</strong>
              </div>
              <div className="barra-fondo">
                <div className="barra-relleno bg-teclados" style={{ width: '35%' }}></div>
              </div>
            </div>

            <div>
              <div className="item-barra-header">
                <span>Baterías</span>
                <strong>{productos.filter(p => p.categoria === 'Baterías').reduce((acc, p) => acc + Number(p.stock), 0)} unidades</strong>
              </div>
              <div className="barra-fondo">
                <div className="barra-relleno bg-baterias" style={{ width: '22%' }}></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= SECCIÓN 3: REPORTE EN PDF (PUNTO 7) ================= */}
      {seccionActiva === 'pdf' && (
        <div className="panel-seccion-contenido">
          <div className="panel-seccion-header">
            <div>
              <h3>Reportes de Inventario y Ventas (Punto 7)</h3>
              <p>Generación e impresión directa en formato PDF</p>
            </div>
            {/* Punto 7: Disparador de impresión / exportación en PDF */}
            <button className="btn-principal" onClick={handleImprimirPDF}>
              🖨️ Exportar a PDF / Imprimir (Punto 7)
            </button>
          </div>

          <div className="vista-previa-pdf">
            <div className="pdf-header-documento">
              <h2>🎵 MusicStore - Reporte Oficial</h2>
              <p className="pdf-fecha">Fecha de Emisión: {new Date().toLocaleDateString()}</p>
            </div>

            <table className="tabla-crud">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {productos.map(p => (
                  <tr key={p.id}>
                    <td>{p.nombre}</td>
                    <td>{p.categoria}</td>
                    <td>Bs. {p.precio}</td>
                    <td>{p.stock}</td>
                    <td>{p.estado}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL CREAR / EDITAR PRODUCTO */}
      {mostrarModal && (
        <div className="modal-overlay-panel">
          <div className="modal-content-panel">
            <h3>{editandoId ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h3>

            <form onSubmit={handleGuardarProducto}>
              <div className="campo-grupo">
                <label>Nombre del Instrumento</label>
                <input 
                  type="text"
                  value={formNombre}
                  onChange={(e) => setFormNombre(e.target.value)}
                  placeholder="Ej. Violín Acústico"
                  required
                />
              </div>

              <div className="campo-grupo">
                <label>Categoría</label>
                <select 
                  value={formCategoria}
                  onChange={(e) => setFormCategoria(e.target.value)}
                >
                  <option value="Guitarras">Guitarras</option>
                  <option value="Baterías">Baterías</option>
                  <option value="Teclados">Teclados</option>
                  <option value="Accesorios">Accesorios</option>
                </select>
              </div>

              <div className="campo-grupo">
                <label>Precio (Bs.)</label>
                <input 
                  type="number"
                  value={formPrecio}
                  onChange={(e) => setFormPrecio(e.target.value)}
                  placeholder="1200"
                  required
                />
              </div>

              <div className="campo-grupo">
                <label>Stock Disponible</label>
                <input 
                  type="number"
                  value={formStock}
                  onChange={(e) => setFormStock(e.target.value)}
                  placeholder="10"
                  required
                />
              </div>

              <div className="acciones-modal">
                <button type="button" className="btn-cancelar" onClick={() => setMostrarModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-guardar">
                  Guardar Producto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="panel-footer-acciones">
        <button className="btn-principal" onClick={() => navigate("/")}>
          Volver a la tienda
        </button>
      </div>
    </section>
  );
};

export default PanelControl;