import { createNotification as createNotificationStore, deleteNotification as deleteNotificationStore, listNotifications } from '../utils/dataStore.js';

export const getNotifications = async (req, res, next) => {
  try {
    const { search = '', page = 1, limit = 10 } = req.query;
    const result = await listNotifications({ search, page, limit });
    res.status(200).json({ success: true, message: 'Notifications fetched', data: result });
  } catch (error) {
    next(error);
  }
};

export const createNotification = async (req, res, next) => {
  try {
    const notification = await createNotificationStore({ ...req.body, sentBy: req.user._id });
    res.status(201).json({ success: true, message: 'Notification sent', data: notification });
  } catch (error) {
    next(error);
  }
};

export const deleteNotification = async (req, res, next) => {
  try {
    const notification = await deleteNotificationStore(req.params.id);
    if (!notification) return res.status(404).json({ success: false, message: 'Notification not found', errors: [] });
    res.status(200).json({ success: true, message: 'Notification deleted', data: {} });
  } catch (error) {
    next(error);
  }
};
