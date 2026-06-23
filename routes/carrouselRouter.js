import express from 'express';
const router = express.Router();
import { getAllCarrouselPictures } from '../controllers/carrouselController.js';

router.get('/', getAllCarrouselPictures);

export { router as carrouselRouter };
