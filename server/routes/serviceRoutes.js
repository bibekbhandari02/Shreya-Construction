const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { getServices, getAllServices, createService, updateService, deleteService } = require('../controllers/serviceController');
const { protect } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

const serviceValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
];

// GET /api/services — public
router.get('/', getServices);

// GET /api/services/all — admin
router.get('/all', protect, getAllServices);

// POST /api/services — admin
router.post('/', protect, serviceValidation, validate, createService);

// PUT /api/services/:id — admin
router.put('/:id', protect, updateService);

// DELETE /api/services/:id — admin
router.delete('/:id', protect, deleteService);

module.exports = router;
