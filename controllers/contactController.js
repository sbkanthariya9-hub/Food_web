const Contact = require('../models/Contact');

// Create contact message
const createContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }
    
    const contact = new Contact({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim()
    });
    
    await contact.save();
    
    res.status(201).json({
      success: true,
      message: 'Thank you for your message! We will get back to you soon.'
    });
  } catch (error) {
    console.error('Create contact error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error sending message'
    });
  }
};

// Get all contact messages (Admin only)
const getContacts = async (req, res) => {
  try {
    const { page = 1, limit = 10, read, responded } = req.query;
    
    let query = {};
    
    if (read !== undefined) {
      query.isRead = read === 'true';
    }
    
    if (responded !== undefined) {
      query.responded = responded === 'true';
    }
    
    const contacts = await Contact.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Contact.countDocuments(query);
    const unreadCount = await Contact.countDocuments({ isRead: false });
    const unansweredCount = await Contact.countDocuments({ responded: false });
    
    res.json({
      success: true,
      contacts,
      stats: {
        total,
        unread: unreadCount,
        unanswered: unansweredCount
      },
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalContacts: total
      }
    });
  } catch (error) {
    console.error('Get contacts error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching contacts'
    });
  }
};

// Get single contact message (Admin only)
const getContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found'
      });
    }
    
    // Mark as read when fetched
    if (!contact.isRead) {
      contact.isRead = true;
      await contact.save();
    }
    
    res.json({
      success: true,
      contact
    });
  } catch (error) {
    console.error('Get contact error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching contact'
    });
  }
};

// Mark contact as read (Admin only)
const markAsRead = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Contact marked as read',
      contact
    });
  } catch (error) {
    console.error('Mark as read error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating contact'
    });
  }
};

// Respond to contact message (Admin only)
const respondToContact = async (req, res) => {
  try {
    const { responseMessage } = req.body;
    
    if (!responseMessage) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a response message'
      });
    }
    
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      {
        responded: true,
        response: {
          message: responseMessage.trim(),
          respondedAt: new Date(),
          respondedBy: req.user._id
        }
      },
      { new: true }
    );
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Response sent successfully',
      contact
    });
  } catch (error) {
    console.error('Respond to contact error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error responding to contact'
    });
  }
};

// Delete contact message (Admin only)
const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Contact message deleted successfully'
    });
  } catch (error) {
    console.error('Delete contact error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting contact'
    });
  }
};

module.exports = {
  createContact,
  getContacts,
  getContact,
  markAsRead,
  respondToContact,
  deleteContact
};