import express from 'express';
import { submitRSVP } from '../controllers/rsvpController.js';
import { validateRSVP, validateEventId, handleValidationErrors } from '../middleware/validation.js';

const router = express.Router();

router.post('/:id/rsvp', validateEventId, validateRSVP, handleValidationErrors, submitRSVP);

export default router;
