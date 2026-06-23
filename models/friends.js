import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

const Friends = sequelize.define(
  'Friends',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    bubblepic: {
      type: DataTypes.TEXT,
    },
    friendname: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    fatherlastname: {
      type: DataTypes.STRING(30),
    },
    motherlastname: {
      type: DataTypes.STRING(30),
    },
    birthday: {
      type: DataTypes.DATE,
    },
    phonenumber: {
      type: DataTypes.STRING(13),
    },
    horoscopesign: { type: DataTypes.STRING(15) },
    hobbies: { type: DataTypes.JSONB },
    socialnetworks: { type: DataTypes.JSONB },
    lastcontact: {
      type: DataTypes.DATE,
    },
    notes: { type: DataTypes.STRING(500) },
  },

  {
    tableName: 'friends',
    timestamps: false,
  },
);

export default Friends;
