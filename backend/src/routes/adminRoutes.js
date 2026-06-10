import express from 'express';
import { login, getGuestList, exportCSV } from '../controllers/adminController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);
router.get('/events/:id/guests', protect, getGuestList);
router.get('/events/:id/export', protect, exportCSV);

export default router;
