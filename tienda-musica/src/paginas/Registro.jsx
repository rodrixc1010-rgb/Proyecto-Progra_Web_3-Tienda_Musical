import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './login.css';

const API_REGISTRO = 'https://musicstore-backend-ra9i.onrender.com/usuarios/registro';

const Registro = () => {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  // Punto 9: Algoritmo dinámico para evaluar la fortaleza de la contraseña
  const evaluarFortaleza = (clave) => {
    if (!clave) return { nivel: '', texto: '', color: '', porcentaje: 0 };
    
    let puntos = 0;
    if (clave.length >= 6) puntos += 1;
    if (clave.length >= 8) puntos += 1;
    if (/[A-Z]/.test(clave)) puntos += 1;
    if (/[0-9]/.test(clave)) puntos += 1;
    if (/[^A-Za-z0-9]/.test(clave)) puntos += 1;

    // Clasificación requerida por el Punto 9: Débil, Intermedia o Fuerte
    if (puntos <= 2) {
      return { nivel: 'débil', texto: 'Contraseña Débil 🔴', color: '#ef4444', porcentaje: 33 };
    } else if (puntos <= 4) {
      return { nivel: 'intermedia', texto: 'Contraseña Intermedia 🟡', color: '#f59e0b', porcentaje: 66 };
    } else {
      return { nivel: 'fuerte', texto: 'Contraseña Fuerte 🟢', color: '#22c55e', porcentaje: 100 };
    }
  };

  const fortaleza = evaluarFortaleza(contrasena);

  // Punto 9: Registro asíncrono que envía los datos a Node.js para su encriptación con Bcrypt
  const handleRegistro = async (e) => {
    e.preventDefault();
    setError('');
    setMensaje('');

    // Validación preventiva de nivel de seguridad
    if (fortaleza.nivel === 'débil') {
      setError('La contraseña debe ser al menos de nivel Intermedio o Fuerte.');
      return;
    }

    try {
      const respuesta = await axios.post(API_REGISTRO, {
        nombre,
        correo,
        contrasena
      });

      if (respuesta.status === 201) {
        setMensaje('¡Usuario registrado con éxito! Redirigiendo al login...');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch (err) {
      const msj = err.response?.data?.mensaje || 'Error al registrar el usuario.';
      setError(msj);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Registro de Nuevo Usuario (Punto 9)</h2>
        <p>Crea una cuenta administrativa para MusicStore</p>

        {mensaje && <div style={{ padding: '0.8rem', background: '#dcfce7', color: '#166534', borderRadius: '6px', marginBottom: '1rem', textAlign: 'center' }}>{mensaje}</div>}
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleRegistro}>
          {/* Punto 6: Validación de campo de nombre obligatorio */}
          <div className="input-group">
            <label>Nombre Completo</label>
            <input 
              type="text" 
              value={nombre} 
              onChange={(e) => setNombre(e.target.value)} 
              placeholder="Ej. Rodrigo Condori" 
              required 
            />
          </div>

          {/* Punto 6: Validación de correo con formato email */}
          <div className="input-group">
            <label>Correo Electrónico</label>
            <input 
              type="email" 
              value={correo} 
              onChange={(e) => setCorreo(e.target.value)} 
              placeholder="usuario@musicstore.com" 
              required 
            />
          </div>

          {/* Punto 6: Campo contraseña */}
          <div className="input-group">
            <label>Contraseña</label>
            <input 
              type="password" 
              value={contrasena} 
              onChange={(e) => setContrasena(e.target.value)} 
              placeholder="********" 
              required 
            />
          </div>

          {/* Punto 9: Barra visual e indicador interactivo de seguridad de contraseña */}
          {contrasena && (
            <div style={{ marginBottom: '1.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 'bold', color: fortaleza.color, marginBottom: '4px' }}>
                <span>Nivel de seguridad:</span>
                <span>{fortaleza.texto}</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${fortaleza.porcentaje}%`, height: '100%', background: fortaleza.color, transition: 'all 0.3s' }}></div>
              </div>
            </div>
          )}

          <button type="submit" className="btn-login">
            Registrar Usuario
          </button>
        </form>

        <div className="login-footer" style={{ marginTop: '1rem' }}>
          <p style={{ fontSize: '0.9rem' }}>
            ¿Ya tienes una cuenta? <Link to="/login" style={{ color: '#1762d2', fontWeight: 'bold' }}>Ingresar aquí</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Registro;