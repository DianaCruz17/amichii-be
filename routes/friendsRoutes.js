import express from 'express';
const router = express.Router();
import {
  getAllFriends,
  createNewFriend,
  getFriendById,
} from '../controllers/friendsController.js';

router.get('/', getAllFriends);
router.post('/', createNewFriend);
router.get('/:id', getFriendById);

export { router as friendsRouter };
