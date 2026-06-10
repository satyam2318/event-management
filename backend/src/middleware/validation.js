import { body, param, validationResult } from 'express-validator';

export const validateRSVP = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }).withMessage('Name too long'),
  body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Invalid email'),
  body('plusOne').optional().isBoolean()
];

export const validateEventId = [
  param('id').isMongoId().withMessage('Invalid event ID')
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
