const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  getProjectStats,
} = require('../controllers/projectController');
const { protect } = require('../middlewares/auth');
const { upload } = require('../config/cloudinary');
const validate = require('../middlewares/validate');

const projectValidation = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 150 }).withMessage('Title too long'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('category')
    .isIn(['Road', 'Bridge', 'Building', 'Turnkey', 'Renovation', 'Drainage'])
    .withMessage('Invalid category'),
];

// GET /api/projects/stats — must be before /:id
router.get('/stats', protect, getProjectStats);

// GET /api/projects
router.get('/', getProjects);

// GET /api/projects/:id
router.get('/:id', getProjectById);

// POST /api/projects
router.post('/', protect, upload.array('images', 10), projectValidation, validate, createProject);

// PUT /api/projects/:id
router.put('/:id', protect, upload.array('images', 10), updateProject);

// DELETE /api/projects/:id
router.delete('/:id', protect, deleteProject);

module.exports = router;
