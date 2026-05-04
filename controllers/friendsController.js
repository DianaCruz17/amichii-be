import Friends from '../models/friends.js';

export const getAllFriends = async (req, res) => {
  const friends = await Friends.findAll({
    order: [['fatherlastname', 'ASC']],
  });

  res.status(200).json(friends);
};
