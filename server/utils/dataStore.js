import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import UserModel from '../models/User.js';
import ComplaintModel from '../models/Complaint.js';
import WorkerModel from '../models/Worker.js';
import NotificationModel from '../models/Notification.js';

const fallbackState = {
  users: [],
  workers: [],
  complaints: [],
  notifications: [],
  initialized: false,
};

let idCounter = 0;
const createId = (prefix = 'item') => {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
};
const now = () => new Date().toISOString();

export const isMongoConnected = () => mongoose.connection.readyState === 1;

export const ensureDemoData = async () => {
  if (fallbackState.initialized) return;

  const adminPassword = await bcrypt.hash('Admin@123', 10);
  const admin = {
    _id: createId('admin'),
    name: 'Admin User',
    email: 'admin@waste.com',
    password: adminPassword,
    phone: '5550001111',
    role: 'Admin',
    createdAt: now(),
    updatedAt: now(),
  };

  const citizens = [];
  for (let i = 1; i <= 10; i += 1) {
    citizens.push({
      _id: createId('user'),
      name: `Citizen ${i}`,
      email: `citizen${i}@waste.com`,
      password: adminPassword,
      phone: `5550001${i}`,
      role: 'Citizen',
      createdAt: now(),
      updatedAt: now(),
    });
  }

  const workers = [];
  for (let i = 1; i <= 5; i += 1) {
    workers.push({
      _id: createId('worker'),
      name: `Worker ${i}`,
      email: `worker${i}@waste.com`,
      phone: `5551001${i}`,
      area: ['North', 'South', 'East', 'West'][i % 4],
      status: i % 2 === 0 ? 'Inactive' : 'Active',
      assignedSchedule: i % 2 === 0 ? 'Evening' : 'Morning',
      availability: 70 + i * 4,
      createdAt: now(),
      updatedAt: now(),
    });
  }

  const complaints = [];
  const categories = ['Garbage', 'Recycling', 'Hazard', 'Overflow'];
  const priorities = ['Low', 'Medium', 'High'];
  const statuses = ['Pending', 'In Progress', 'Resolved'];
  for (let i = 1; i <= 25; i += 1) {
    const citizen = citizens[i % citizens.length];
    const worker = workers[i % workers.length];
    complaints.push({
      _id: createId('complaint'),
      citizen: citizen._id,
      description: `Complaint ${i} for waste collection issue`,
      category: categories[i % categories.length],
      location: ['North Zone', 'South Zone', 'East Zone', 'West Zone'][i % 4],
      priority: priorities[i % priorities.length],
      status: statuses[i % statuses.length],
      assignedWorker: worker._id,
      createdAt: now(),
      updatedAt: now(),
    });
  }

  const notifications = [];
  for (let i = 1; i <= 10; i += 1) {
    notifications.push({
      _id: createId('notification'),
      title: `Notification ${i}`,
      message: `System update ${i}`,
      sentBy: admin._id,
      sentTo: 'All',
      read: false,
      createdAt: now(),
      updatedAt: now(),
    });
  }

  fallbackState.users = [admin, ...citizens];
  fallbackState.workers = workers;
  fallbackState.complaints = complaints;
  fallbackState.notifications = notifications;
  fallbackState.initialized = true;
};

export const getUserByEmail = async (email) => {
  if (isMongoConnected()) {
    return UserModel.findOne({ email });
  }
  await ensureDemoData();
  return fallbackState.users.find((user) => user.email === email) || null;
};

export const getUserById = async (id) => {
  if (isMongoConnected()) {
    return UserModel.findById(id).select('-password');
  }
  await ensureDemoData();
  return fallbackState.users.find((user) => user._id === id) || null;
};

export const createUser = async (payload) => {
  if (isMongoConnected()) {
    return UserModel.create(payload);
  }
  await ensureDemoData();
  const user = { ...payload, _id: createId('user'), createdAt: now(), updatedAt: now() };
  fallbackState.users.push(user);
  return user;
};

export const listUsers = async ({ search = '', role, page = 1, limit = 10 }) => {
  if (isMongoConnected()) {
    const query = {};
    if (search) {
      query.$or = [{ name: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }];
    }
    if (role) query.role = role;
    const total = await UserModel.countDocuments(query);
    const users = await UserModel.find(query).select('-password').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    return { users, pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) } };
  }
  await ensureDemoData();
  let users = fallbackState.users.filter((user) => {
    if (search) {
      const text = `${user.name} ${user.email}`.toLowerCase();
      if (!text.includes(search.toLowerCase())) return false;
    }
    if (role && user.role !== role) return false;
    return true;
  });
  users = users.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const total = users.length;
  const offset = (page - 1) * limit;
  const pageUsers = users.slice(offset, offset + Number(limit));
  return { users: pageUsers, pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) } };
};

export const deleteUserById = async (id) => {
  if (isMongoConnected()) {
    return UserModel.findByIdAndDelete(id);
  }
  await ensureDemoData();
  fallbackState.users = fallbackState.users.filter((user) => user._id !== id);
  return { _id: id };
};

export const updateUserRole = async (id, role) => {
  if (isMongoConnected()) {
    return UserModel.findByIdAndUpdate(id, { role }, { new: true }).select('-password');
  }
  await ensureDemoData();
  const user = fallbackState.users.find((entry) => entry._id === id);
  if (!user) return null;
  user.role = role;
  user.updatedAt = now();
  return user;
};

export const countUsers = async () => {
  if (isMongoConnected()) {
    return UserModel.countDocuments();
  }
  await ensureDemoData();
  return fallbackState.users.length;
};

export const listComplaints = async ({ search = '', status, priority, area, page = 1, limit = 10 }) => {
  if (isMongoConnected()) {
    const query = {};
    if (search) {
      query.$or = [{ description: { $regex: search, $options: 'i' } }, { category: { $regex: search, $options: 'i' } }, { location: { $regex: search, $options: 'i' } }];
    }
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (area) query.location = { $regex: area, $options: 'i' };
    const total = await ComplaintModel.countDocuments(query);
    const complaints = await ComplaintModel.find(query).populate('citizen', 'name').populate('assignedWorker', 'name').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    return { complaints, pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) } };
  }
  await ensureDemoData();
  let complaints = fallbackState.complaints.filter((entry) => {
    if (search) {
      const text = `${entry.description} ${entry.category} ${entry.location}`.toLowerCase();
      if (!text.includes(search.toLowerCase())) return false;
    }
    if (status && entry.status !== status) return false;
    if (priority && entry.priority !== priority) return false;
    if (area && !entry.location.toLowerCase().includes(area.toLowerCase())) return false;
    return true;
  });
  complaints = complaints.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const total = complaints.length;
  const offset = (page - 1) * limit;
  const pageComplaints = complaints.slice(offset, offset + Number(limit));
  return { complaints: pageComplaints.map((entry) => ({ ...entry, citizen: fallbackState.users.find((user) => user._id === entry.citizen), assignedWorker: fallbackState.workers.find((worker) => worker._id === entry.assignedWorker) })), pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) } };
};

export const updateComplaintStatus = async (id, status) => {
  if (isMongoConnected()) {
    return ComplaintModel.findByIdAndUpdate(id, { status }, { new: true }).populate('citizen', 'name').populate('assignedWorker', 'name');
  }
  await ensureDemoData();
  const complaint = fallbackState.complaints.find((entry) => entry._id === id);
  if (!complaint) return null;
  complaint.status = status;
  complaint.updatedAt = now();
  return { ...complaint, citizen: fallbackState.users.find((user) => user._id === complaint.citizen), assignedWorker: fallbackState.workers.find((worker) => worker._id === complaint.assignedWorker) };
};

export const countComplaints = async (filter = {}) => {
  if (isMongoConnected()) {
    return ComplaintModel.countDocuments(filter);
  }
  await ensureDemoData();
  return fallbackState.complaints.filter((entry) => {
    if (filter.status && entry.status !== filter.status) return false;
    return true;
  }).length;
};

export const listWorkers = async ({ search = '', area, status, page = 1, limit = 10 }) => {
  if (isMongoConnected()) {
    const query = {};
    if (search) {
      query.$or = [{ name: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }];
    }
    if (area) query.area = { $regex: area, $options: 'i' };
    if (status) query.status = status;
    const total = await WorkerModel.countDocuments(query);
    const workers = await WorkerModel.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    return { workers, pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) } };
  }
  await ensureDemoData();
  let workers = fallbackState.workers.filter((entry) => {
    if (search) {
      const text = `${entry.name} ${entry.email}`.toLowerCase();
      if (!text.includes(search.toLowerCase())) return false;
    }
    if (area && !entry.area.toLowerCase().includes(area.toLowerCase())) return false;
    if (status && entry.status !== status) return false;
    return true;
  });
  workers = workers.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const total = workers.length;
  const offset = (page - 1) * limit;
  return { workers: workers.slice(offset, offset + Number(limit)), pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) } };
};

export const createWorker = async (payload) => {
  if (isMongoConnected()) {
    return WorkerModel.create(payload);
  }
  await ensureDemoData();
  const worker = { ...payload, _id: createId('worker'), createdAt: now(), updatedAt: now() };
  fallbackState.workers.push(worker);
  return worker;
};

export const updateWorker = async (id, payload) => {
  if (isMongoConnected()) {
    return WorkerModel.findByIdAndUpdate(id, payload, { new: true });
  }
  await ensureDemoData();
  const worker = fallbackState.workers.find((entry) => entry._id === id);
  if (!worker) return null;
  Object.assign(worker, payload, { updatedAt: now() });
  return worker;
};

export const deleteWorker = async (id) => {
  if (isMongoConnected()) {
    return WorkerModel.findByIdAndDelete(id);
  }
  await ensureDemoData();
  fallbackState.workers = fallbackState.workers.filter((entry) => entry._id !== id);
  return { _id: id };
};

export const listNotifications = async ({ search = '', page = 1, limit = 10 }) => {
  if (isMongoConnected()) {
    const query = {};
    if (search) {
      query.$or = [{ title: { $regex: search, $options: 'i' } }, { message: { $regex: search, $options: 'i' } }];
    }
    const total = await NotificationModel.countDocuments(query);
    const notifications = await NotificationModel.find(query).populate('sentBy', 'name').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    return { notifications, pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) } };
  }
  await ensureDemoData();
  let notifications = fallbackState.notifications.filter((entry) => {
    if (search) {
      const text = `${entry.title} ${entry.message}`.toLowerCase();
      if (!text.includes(search.toLowerCase())) return false;
    }
    return true;
  });
  notifications = notifications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const total = notifications.length;
  const offset = (page - 1) * limit;
  return { notifications: notifications.slice(offset, offset + Number(limit)).map((entry) => ({ ...entry, sentBy: fallbackState.users.find((user) => user._id === entry.sentBy) })), pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) } };
};

export const createNotification = async (payload) => {
  if (isMongoConnected()) {
    return NotificationModel.create(payload);
  }
  await ensureDemoData();
  const notification = { ...payload, _id: createId('notification'), createdAt: now(), updatedAt: now() };
  fallbackState.notifications.push(notification);
  return notification;
};

export const deleteNotification = async (id) => {
  if (isMongoConnected()) {
    return NotificationModel.findByIdAndDelete(id);
  }
  await ensureDemoData();
  fallbackState.notifications = fallbackState.notifications.filter((entry) => entry._id !== id);
  return { _id: id };
};

export const getDashboardData = async () => {
  if (isMongoConnected()) {
    const [usersCount, workersCount, complaintsCount, pendingCount, resolvedCount, todayComplaints, recentComplaints, recentUsers] = await Promise.all([
      UserModel.countDocuments(),
      WorkerModel.countDocuments(),
      ComplaintModel.countDocuments(),
      ComplaintModel.countDocuments({ status: 'Pending' }),
      ComplaintModel.countDocuments({ status: 'Resolved' }),
      ComplaintModel.countDocuments({ createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) } }),
      ComplaintModel.find().populate('citizen', 'name').populate('assignedWorker', 'name').sort({ createdAt: -1 }).limit(5),
      UserModel.find().sort({ createdAt: -1 }).limit(5).select('-password'),
    ]);
    return { usersCount, workersCount, complaintsCount, pendingCount, resolvedCount, todayComplaints, recentComplaints, recentUsers };
  }
  await ensureDemoData();
  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const recentComplaints = fallbackState.complaints.slice(0, 5).map((entry) => ({ ...entry, citizen: fallbackState.users.find((user) => user._id === entry.citizen), assignedWorker: fallbackState.workers.find((worker) => worker._id === entry.assignedWorker) }));
  const recentUsers = fallbackState.users.slice(0, 5).map((user) => ({ ...user }));
  return {
    usersCount: fallbackState.users.length,
    workersCount: fallbackState.workers.length,
    complaintsCount: fallbackState.complaints.length,
    pendingCount: fallbackState.complaints.filter((entry) => entry.status === 'Pending').length,
    resolvedCount: fallbackState.complaints.filter((entry) => entry.status === 'Resolved').length,
    todayComplaints: fallbackState.complaints.filter((entry) => new Date(entry.createdAt) >= startOfToday).length,
    recentComplaints,
    recentUsers,
  };
};
