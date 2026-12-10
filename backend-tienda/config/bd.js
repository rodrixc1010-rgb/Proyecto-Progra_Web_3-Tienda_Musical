import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize(
  process.env.MYSQL_ADDON_DB || process.env.DB_NAME || 'basededatos',
  process.env.MYSQL_ADDON_USER || process.env.DB_USER || 'root',
  process.env.MYSQL_ADDON_PASSWORD ?? process.env.DB_PASSWORD ?? '',
  {
    host: process.env.MYSQL_ADDON_HOST || process.env.DB_HOST || 'localhost',
    port: Number(process.env.MYSQL_ADDON_PORT || process.env.DB_PORT) || 3306,
    dialect: 'mysql',
    define: {
      timestamps: false
    },
    logging: false
  }
);

export const conectaBD = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conectado a MySQL.');
    await sequelize.sync();
    console.log('Modelos sincronizados.');
  } catch (error) {
    console.error('Error de conexión:', error);
    process.exit(1);
  }
};

export default sequelize;