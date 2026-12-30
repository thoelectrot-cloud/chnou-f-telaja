import { Router } from 'express';
import { readIngredients } from '../controllers/ingredients.controller.js';

const router = Router();

// POST /api/ingredients  { type, mimeType, data, lang }
router.post('/', readIngredients);

export default router;
