const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { submitContact, getContacts, markAsRead, deleteContact, getDashboardStats } = require('../controllers/contactController');
const { protect } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

const contactValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }).withMessage('Name too long'),
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ max: 2000 }).withMessage('Message too long'),
];

// GET /api/contact/dashboard — admin stats
router.get('/dashboard', protect, getDashboardStats);

// POST /api/contact — public
router.post('/', contactValidation, validate, submitContact);

// GET /api/contact — admin
router.get('/', protect, getContacts);

// PUT /api/contact/:id/read — admin
router.put('/:id/read', protect, markAsRead);

// DELETE /api/contact/:id — admin
router.delete('/:id', protect, deleteContact);

module.exports = router;
