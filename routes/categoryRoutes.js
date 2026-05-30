const express = require('express');
const { 
  getCategories, 
  getCategoriesWithCounts,
  getCategory, 
  createCategory, 
  updateCategory, 
  deleteCategory 
} = require('../controllers/categoryController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');
const { upload, handleMulterError } = require('../middleware/uploadMiddleware');

const router = express.Router();

// Public routes
router.get('/', getCategories);
router.get('/:id', getCategory);

// Admin routes
router.get('/admin/all', authMiddleware, adminMiddleware, getCategoriesWithCounts);
router.post('/', authMiddleware, adminMiddleware, upload.single('categoryImage'), handleMulterError, createCategory);
router.put('/:id', authMiddleware, adminMiddleware, upload.single('categoryImage'), handleMulterError, updateCategory);
router.delete('/:id', authMiddleware, adminMiddleware, deleteCategory);

module.exports = router;