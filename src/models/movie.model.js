import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Movie = sequelize.define('Movie', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true, 
    }
  },
  year: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1850, // Перший фільм був знятий приблизно тоді :)
      max: new Date().getFullYear() + 5
    }
  },
  format: {
    // Валідація на рівні коду: дозволить лише ці значення
    type: DataTypes.ENUM('VHS', 'DVD', 'Blu-ray'),
    allowNull: false,
  },
  actors: {
    type: DataTypes.TEXT,
    allowNull: false,
  }
}, {
  timestamps: true, // created_at, updated_at
  tableName: 'movies'
});

export default Movie;