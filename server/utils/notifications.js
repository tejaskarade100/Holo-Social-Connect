const Notification = require('../models/Notification');

const createNotification = async ({ type, sender, recipient, post }) => {
  try {
    const notification = new Notification({
      type,
      sender,
      recipient,
      post
    });
    await notification.save();
    return notification;
  } catch (error) {
    console.error('Error creating notification:', error);
  }
};

module.exports = { createNotification }; 