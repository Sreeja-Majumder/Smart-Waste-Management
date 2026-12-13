import { body, param, validationResult } from 'express-validator';

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors: errors.array().map((error) => error.msg) });
  }
  next();
};

export const validateRegister = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').optional().isMobilePhone().withMessage('Valid phone number is required'),
  body('role').optional().isIn(['Citizen', 'Worker', 'Admin']).withMessage('Invalid role'),
];

export const validateLogin = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

export const validateRoleUpdate = [
  param('id').isMongoId().withMessage('Invalid user id'),
  body('role').isIn(['Citizen', 'Worker', 'Admin']).withMessage('Invalid role'),
];

export const validateComplaintStatus = [
  param('id').isMongoId().withMessage('Invalid complaint id'),
  body('status').isIn(['Pending', 'In Progress', 'Resolved']).withMessage('Invalid status'),
];

export const validateObjectId = [param('id').isMongoId().withMessage('Invalid id')];

export const validateWorker = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').optional().isMobilePhone().withMessage('Valid phone number is required'),
  body('area').notEmpty().withMessage('Area is required'),
  body('status').optional().isIn(['Active', 'Inactive']).withMessage('Invalid status'),
];

export const validateNotification = [
  body('title').notEmpty().withMessage('Title is required'),
  body('message').notEmpty().withMessage('Message is required'),
  body('sentTo').optional().isString().withMessage('sentTo must be a string'),
];
