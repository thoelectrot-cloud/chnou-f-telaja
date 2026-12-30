import { Router } from 'express';
import { createRecipes } from '../controllers/recipes.controller.js';

const router = Router();

// POST /api/recipes  { ingredients, time, meal, lang }
router.post('/', createRecipes);

export default router;
