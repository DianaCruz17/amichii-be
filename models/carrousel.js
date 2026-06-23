import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

const Carrousels = sequelize.define('carrousel', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  imagen: { type: DataTypes.STRING(200) },
  creationDate: { type: DataTypes.DATE },
  status: { type: DataTypes.STRING(1) },
});

export default Carrousels;
