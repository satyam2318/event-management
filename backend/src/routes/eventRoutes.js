import express from 'express';
import { getEvent, getAllEvents, getGuestCount } from '../controllers/eventController.js';

const router = express.Router();

router.get('/', getAllEvents);
router.get('/:id', getEvent);
router.get('/:id/guest-count', getGuestCount);

export default router;
