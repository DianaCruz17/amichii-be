import express from 'express';
const router = express.Router();
import { getAllFriends } from '../controllers/friendsController.js';

router.get('/', getAllFriends);
export { router as friendsRouter };
