import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize(
  'postgres://postgres:admin123@localhost:5432/postgres',
);
