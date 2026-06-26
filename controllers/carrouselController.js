import Carrousels from '../models/carrousel.js';

export const getAllCarrouselPictures = async (req, res) => {
  try {
    const carrousels = await Carrousels.findAll();
    res.json(carrousels);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: error.message });
  }
};
