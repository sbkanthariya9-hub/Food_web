const express = require('express');
const { 
  getUsers, 
  getUser, 
  updateUser, 
  deleteUser, 
  getUserStats 
} = require('../controllers/userController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Admin routes
router.get('/', authMiddleware, adminMiddleware, getUsers);
router.get('/stats', authMiddleware, adminMiddleware, getUserStats);
router.get('/:id', authMiddleware, adminMiddleware, getUser);
router.put('/:id', authMiddleware, adminMiddleware, updateUser);
router.delete('/:id', authMiddleware, adminMiddleware, deleteUser);

module.exports = router;