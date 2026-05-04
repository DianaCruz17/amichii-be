import express from 'express';
const router = express.Router();
import {
  getAllFriends,
  createNewFriend,
} from '../controllers/friendsController.js';

router.get('/', getAllFriends);
router.post('/', createNewFriend);

export { router as friendsRouter };
