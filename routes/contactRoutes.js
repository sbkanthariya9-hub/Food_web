const express = require('express');
const { 
  createContact, 
  getContacts, 
  getContact, 
  markAsRead, 
  respondToContact, 
  deleteContact 
} = require('../controllers/contactController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.post('/', createContact);

// Admin routes
router.get('/', authMiddleware, adminMiddleware, getContacts);
router.get('/:id', authMiddleware, adminMiddleware, getContact);
router.put('/:id/read', authMiddleware, adminMiddleware, markAsRead);
router.put('/:id/respond', authMiddleware, adminMiddleware, respondToContact);
router.delete('/:id', authMiddleware, adminMiddleware, deleteContact);

module.exports = router;