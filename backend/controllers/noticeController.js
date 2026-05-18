const Notice = require('../models/Notice');
const User = require('../models/User');
const { createNotification } = require('./notificationController');

// @desc    Get all notices
// @route   GET /api/notices
const getNotices = async (req, res) => {
  try {
    let query = {};
    if (req.user.role !== 'admin' && req.user.role !== 'super_admin') {
        query = { targetRole: { $in: ['all', req.user.role] } };
    }

    const notices = await Notice.find(query)
        .populate('createdBy', 'name')
        .sort({ createdAt: -1 });
    res.json({ success: true, data: notices });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a notice
// @route   POST /api/notices
const createNotice = async (req, res) => {
  try {
    const { title, content, targetRole } = req.body;

    const notice = await Notice.create({
      title,
      content,
      targetRole,
      createdBy: req.user._id,
    });

    // BROADCAST NOTIFICATION
    let userQuery = {};
    if (targetRole !== 'all') {
        userQuery = { role: targetRole };
    }

    const users = await User.find(userQuery);
    
    // Create notifications for all relevant users
    const notificationPromises = users.map(user => 
        createNotification(user._id, `New Announcement: ${title}`, 'system')
    );
    
    await Promise.all(notificationPromises);

    res.status(201).json({ success: true, data: notice });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a notice
// @route   DELETE /api/notices/:id
const deleteNotice = async (req, res) => {
    try {
        const notice = await Notice.findById(req.params.id);
        if (notice) {
            await notice.deleteOne();
            res.json({ success: true, message: 'Notice removed' });
        } else {
            res.status(404).json({ message: 'Notice not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { getNotices, createNotice, deleteNotice };
