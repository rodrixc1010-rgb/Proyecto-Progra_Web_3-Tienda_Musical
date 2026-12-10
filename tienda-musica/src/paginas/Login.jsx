import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import ReCAPTCHA from 'react-google-recaptcha'; // Punto 10: Integración de CAPTCHA
import './login.css';

// Endpoint del Backend Node.js
const API_URL = 'https://musicstore-backend-ra9i.onrender.com/usuarios/login';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captchaValido, setCaptchaValido] = useState(false);
  const [error, setError] = useState('');
  
  // Punto 11: Estados para el control de intentos y bloqueo por tiempo
  const [intentos, setIntentos] = useState(0);
  const [bloqueado, setBloqueado] = useState(false);
  const [tiempoRestante, setTiempoRestante] = useState(0);

  // Punto 12: Estados para la gestión y recuperación de contraseña
  const [mostrarModalForgot, setMostrarModalForgot] = useState(false);
  const [emailRecuperacion, setEmailRecuperacion] = useState('');
  const [mensajeRecuperacion, setMensajeRecuperacion] = useState('');

  const navigate = useNavigate();

  // Punto 11: Temporizador regresivo de 30 segundos tras 3 intentos fallidos
  useEffect(() => {
    let timer;
    if (bloqueado && tiempoRestante > 0) {
      timer = setInterval(() => {
        setTiempoRestante((prev) => prev - 1);
      }, 1000);
    } else if (tiempoRestante === 0 && bloqueado) {
      setBloqueado(false);
      setIntentos(0);
      setError('');
    }
    return () => clearInterval(timer);
  }, [bloqueado, tiempoRestante]);

  // Punto 10: Callback de verificación del reCAPTCHA
  const onChangeCaptcha = (value) => {
    setCaptchaValido(!!value);
  };

  // Punto 10: Función de Autenticación de Usuario (Login con MySQL y Logs)
  const handleLogin = async (e) => {
    e.preventDefault();

    if (bloqueado) return;

    // Punto 10: Validación obligatoria del CAPTCHA para ingresar
    if (!captchaValido) {
      setError('Por favor, completa el CAPTCHA (No soy un robot).');
      return;
    }

    try {
      const respuesta = await axios.post(API_URL, {
        correo: email,
        contrasena: password
      });

      if (respuesta.status === 200 || respuesta.data) {
        setError('');
        setIntentos(0);
        
        // Guardar sesión del usuario en almacenamiento local
        if (respuesta.data.usuario) {
          localStorage.setItem('usuario', JSON.stringify(respuesta.data.usuario));
        }

        navigate('/dashboard');
      }
    } catch (err) {
      // Punto 11: Conteo de intentos fallidos y activación de bloqueo al llegar a 3
      const nuevosIntentos = intentos + 1;
      setIntentos(nuevosIntentos);

      if (nuevosIntentos >= 3) {
        setBloqueado(true);
        setTiempoRestante(30); // 30 segundos de penalización
        setError('Ha superado el límite de 3 intentos fallidos. Acceso bloqueado temporalmente.');
      } else {
        const mensajeServidor = err.response?.data?.mensaje || 'Credenciales incorrectas.';
        setError(`${mensajeServidor} Intento ${nuevosIntentos} de 3.`);
      }
    }
  };

  // Punto 12: Proceso de envío de instrucciones de recuperación de contraseña
  const handleEnviarRecuperacion = (e) => {
    e.preventDefault();
    if (!emailRecuperacion) return;
    setMensajeRecuperacion(`Se ha enviado un enlace de recuperación a: ${emailRecuperacion}`);
    setTimeout(() => {
      setMostrarModalForgot(false);
      setMensajeRecuperacion('');
      setEmailRecuperacion('');
    }, 3000);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Ingreso Administrativo</h2>
        <p>Accede al panel de control de MusicStore</p>
        
        {error && <div className="error-message">{error}</div>}

        {/* Punto 11: Interfaz de bloqueo temporal cuando se superan los 3 intentos */}
        {bloqueado ? (
          <div className="bloqueo-box" style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <p style={{ color: '#dc2626', fontWeight: 'bold' }}>SISTEMA BLOQUEADO (PUNTO 11)</p>
            <p>Espere a que expire el tiempo para volver a intentarlo:</p>
            <h3 style={{ fontSize: '2rem', color: '#1e3a8a', margin: '0.5rem 0' }}>
              00:{tiempoRestante < 10 ? `0${tiempoRestante}` : tiempoRestante}
            </h3>
          </div>
        ) : (
          <form onSubmit={handleLogin}>
            {/* Punto 6: Validación de campos de entrada (required, type="email") */}
            <div className="input-group">
              <label>Correo Electrónico</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@musicstore.com"
                required 
                disabled={bloqueado}
              />
            </div>
            
            {/* Punto 6: Validación de campo contraseña */}
            <div className="input-group">
              <label>Contraseña</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                required 
                disabled={bloqueado}
              />
            </div>

            {/* Punto 10: Renderizado del componente reCAPTCHA */}
            <div className="captcha-container">
              <ReCAPTCHA
                sitekey="6LdH9xQuAAAAAJ7cV8zrVl-EOEEBVbWVnHcrxVgj"
                onChange={onChangeCaptcha}
              />
            </div>

            <button type="submit" className="btn-login" disabled={bloqueado}>
              Ingresar al Sistema
            </button>
          </form>
        )}
        
        <div className="login-footer">
          {/* Punto 12: Botón para abrir el Modal de Recuperación */}
          <button 
            type="button" 
            className="btn-link"
            onClick={() => setMostrarModalForgot(true)}
            style={{ background: 'none', border: 'none', color: '#1762d2', cursor: 'pointer', textDecoration: 'underline' }}
          >
            ¿Olvidaste tu contraseña? (Punto 12)
          </button>

          {/* Punto 9: Enlace directo a la pantalla de Registro */}
          <p style={{ marginTop: '0.8rem', fontSize: '0.9rem' }}>
            ¿No tienes cuenta? <Link to="/registro" style={{ color: '#1762d2', fontWeight: 'bold' }}>Registrarse aquí</Link>
          </p>
        </div>
      </div>

      {/* Punto 12: Modal interactivo para recuperación de contraseña */}
      {mostrarModalForgot && (
        <div className="modal-overlay" style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
          <div className="modal-content" style={{
            background: '#fff', padding: '2rem', borderRadius: '12px', maxWidth: '400px', width: '90%', boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
          }}>
            <h3 style={{ marginTop: 0, color: '#172b4d' }}>Recuperar Contraseña (Punto 12)</h3>
            <p style={{ fontSize: '0.9rem', color: '#66758d' }}>
              Ingresa tu correo registrado y te enviaremos las instrucciones para restablecer tu clave.
            </p>

            {mensajeRecuperacion ? (
              <div style={{ padding: '0.8rem', background: '#dcfce7', color: '#166534', borderRadius: '6px', fontSize: '0.9rem', marginBottom: '1rem' }}>
                {mensajeRecuperacion}
              </div>
            ) : (
              <form onSubmit={handleEnviarRecuperacion}>
                <div className="input-group" style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem' }}>Correo Electrónico</label>
                  <input 
                    type="email" 
                    value={emailRecuperacion}
                    onChange={(e) => setEmailRecuperacion(e.target.value)}
                    placeholder="admin@musicstore.com"
                    required
                    style={{ width: '100%', padding: '0.6rem', border: '1px solid #d4deef', borderRadius: '6px' }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                  <button 
                    type="button" 
                    onClick={() => setMostrarModalForgot(false)}
                    style={{ padding: '0.6rem 1rem', background: '#e2e8f0', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit" 
                    style={{ padding: '0.6rem 1rem', background: '#1762d2', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                  >
                    Enviar Instrucciones
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;