import Carrousels from '../models/carrousel.js';

export const getAllCarrouselPictures = async (req, res) => {
  const carrousels = await Carrousels.findAll();
  res.status(200).json(carrousels);
};
