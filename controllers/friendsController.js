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
    birthday, //datepicker
    phonenumber,
    horoscopesign,
    hobbies, //multiselector
    socialnetworks, //cocmplex object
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
    res.status(201).json({ message: 'New friend added!' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
};

export const getFriendById = async (req, res) => {
  const friend = await Friends.findByPk(req.params.id);

  res.status(200).json(friend);
};
