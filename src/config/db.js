import { Sequelize } from 'sequelize';
import path from 'path';
import 'dotenv/config'; // Автоматично завантажує змінні з .env

const storagePath = process.env.DB_STORAGE || './database.sqlite';

export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.resolve(process.cwd(), storagePath),
  logging: false, 
});

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connection to SQLite has been established successfully.');
    
    await sequelize.sync(); 
    console.log('Database synced.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};