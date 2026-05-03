const Contact = require('../models/Contact');
const Project = require('../models/Project');
const Service = require('../models/Service');

/**
 * @desc    Submit a contact form
 * @route   POST /api/contact
 * @access  Public
 */
const submitContact = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    const contact = await Contact.create({ name, email, phone, subject, message });

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! We will get back to you shortly.',
      data: { id: contact._id },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all contact submissions (admin)
 * @route   GET /api/contact
 * @access  Private (Admin)
 */
const getContacts = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, read } = req.query;
    const filter = {};
    if (read !== undefined) filter.read = read === 'true';

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Contact.countDocuments(filter);
    const contacts = await Contact.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const unreadCount = await Contact.countDocuments({ read: false });

    res.status(200).json({
      success: true,
      count: contacts.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      unreadCount,
      data: contacts,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Mark a contact message as read
 * @route   PUT /api/contact/:id/read
 * @access  Private (Admin)
 */
const markAsRead = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Message not found.' });
    }
    res.status(200).json({ success: true, message: 'Marked as read.', data: contact });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a contact message
 * @route   DELETE /api/contact/:id
 * @access  Private (Admin)
 */
const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Message not found.' });
    }
    res.status(200).json({ success: true, message: 'Message deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get dashboard analytics summary
 * @route   GET /api/contact/dashboard
 * @access  Private (Admin)
 */
const getDashboardStats = async (req, res, next) => {
  try {
    const [totalProjects, totalServices, totalMessages, unreadMessages] = await Promise.all([
      Project.countDocuments(),
      Service.countDocuments({ active: true }),
      Contact.countDocuments(),
      Contact.countDocuments({ read: false }),
    ]);

    const recentMessages = await Contact.find().sort({ createdAt: -1 }).limit(5);
    const recentProjects = await Project.find().sort({ createdAt: -1 }).limit(5).select('title category status createdAt');

    const projectsByCategory = await Project.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalProjects,
        totalServices,
        totalMessages,
        unreadMessages,
        recentMessages,
        recentProjects,
        projectsByCategory,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { submitContact, getContacts, markAsRead, deleteContact, getDashboardStats };
