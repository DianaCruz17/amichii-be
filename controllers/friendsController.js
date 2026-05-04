import Friends from '../models/friends.js';

export const getAllFriends = async (req, res) => {
  const friends = await Friends.findAll({
    order: [['fatherlastname', 'ASC']],
  });

  res.status(200).json(friends);
};

export const createNewFriend = async (req, res) => {
  const {
    bubblepic,
    friendname,
    fatherlastname,
    motherlastname,
    birthday,
    phonenumber,
    horoscopesign,
    hobbies,
    socialnetworks,
  } = req.body;

  try {
    const friends = await Friends.create({
      bubblepic,
      friendname,
      fatherlastname,
      motherlastname,
      birthday,
      phonenumber,
      horoscopesign,
      hobbies,
      socialnetworks,
    });
    res.status(201).json(friends);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
};
