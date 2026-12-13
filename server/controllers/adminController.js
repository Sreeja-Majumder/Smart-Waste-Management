import User from '../models/User.js';
import Complaint from '../models/Complaint.js';
import Worker from '../models/Worker.js';
import { deleteUserById, getDashboardData, listComplaints, listUsers, updateComplaintStatus as updateComplaintStatusStore, updateUserRole as updateUserRoleStore } from '../utils/dataStore.js';

export const getDashboardStats = async (req, res, next) => {
  try {
    const data = await getDashboardData();
    res.status(200).json({ success: true, message: 'Dashboard stats fetched', data });
  } catch (error) {
    next(error);
  }
};

export const getAdminUsers = async (req, res, next) => {
  try {
    const { search = '', role, page = 1, limit = 10 } = req.query;
    const result = await listUsers({ search, role, page, limit });
    res.status(200).json({ success: true, message: 'Users fetched', data: result });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const user = await deleteUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found', errors: [] });
    }
    res.status(200).json({ success: true, message: 'User deleted successfully', data: {} });
  } catch (error) {
    next(error);
  }
};

export const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    const user = await updateUserRoleStore(req.params.id, role);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found', errors: [] });
    }
    res.status(200).json({ success: true, message: 'User role updated', data: user });
  } catch (error) {
    next(error);
  }
};

export const getAdminComplaints = async (req, res, next) => {
  try {
    const { search = '', status, priority, area, page = 1, limit = 10 } = req.query;
    const result = await listComplaints({ search, status, priority, area, page, limit });
    res.status(200).json({ success: true, message: 'Complaints fetched', data: result });
  } catch (error) {
    next(error);
  }
};

export const updateComplaintStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const complaint = await updateComplaintStatusStore(req.params.id, status);
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found', errors: [] });
    }
    res.status(200).json({ success: true, message: 'Complaint status updated', data: complaint });
  } catch (error) {
    next(error);
  }
};
