import { DataTypes } from 'sequelize';
import db from '../config/bd.js';

const LogAcceso = db.define('logs_acceso', {
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  fecha_hora: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  ip: {
    type: DataTypes.STRING
  },
  evento: {
    type: DataTypes.STRING, // 'ingreso' o 'salida'
    defaultValue: 'ingreso'
  },
  browser: {
    type: DataTypes.STRING // Navegador detectado
  }
}, {
  tableName: 'logs_acceso',
  freezeTableName: true,
  timestamps: false
});

export default LogAcceso;