import express from 'express';
import cors from 'cors';
import { sequelize } from './db.js';

import { friendsRouter } from './routes/friendsRoutes.js';

const server = express();
server.use(cors());
server.use(express.json());

server.use('/api/friends', friendsRouter);

server.listen(3000, async () => {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
});
