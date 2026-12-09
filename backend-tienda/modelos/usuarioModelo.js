import { DataTypes } from 'sequelize';
import db from '../config/bd.js';

const Usuario = db.define('usuarios', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  correo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  contrasena: {
    type: DataTypes.STRING,
    allowNull: false
  },
  rol: {
    type: DataTypes.STRING,
    defaultValue: 'admin'
  }
}, {
  tableName: 'usuarios',
  freezeTableName: true,
  timestamps: false
});

export default Usuario;