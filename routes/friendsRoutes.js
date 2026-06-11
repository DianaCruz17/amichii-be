import express from 'express';
const router = express.Router();
import {
  getAllFriends,
  createNewFriend,
  getFriendById,
  editFriendById,
  deleteFriend,
} from '../controllers/friendsController.js';

router.get('/', getAllFriends);
router.post('/', createNewFriend);
router.get('/:id', getFriendById);
router.put('/:id', editFriendById);
router.delete('/:id', deleteFriend);

export { router as friendsRouter };
