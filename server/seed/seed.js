import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Complaint from '../models/Complaint.js';
import Worker from '../models/Worker.js';
import Notification from '../models/Notification.js';

dotenv.config();

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smart-waste-admin');

  await Promise.all([User.deleteMany(), Complaint.deleteMany(), Worker.deleteMany(), Notification.deleteMany()]);

  const adminPassword = await bcrypt.hash('Admin@123', 10);
  const admin = await User.create({ name: 'Admin User', email: 'admin@waste.com', password: adminPassword, phone: '5550001111', role: 'Admin' });

  const citizens = [];
  for (let i = 1; i <= 10; i += 1) {
    const user = await User.create({ name: `Citizen ${i}`, email: `citizen${i}@waste.com`, password: adminPassword, phone: `5550001${i}`, role: 'Citizen' });
    citizens.push(user);
  }

  const workers = [];
  for (let i = 1; i <= 5; i += 1) {
    const worker = await Worker.create({ name: `Worker ${i}`, email: `worker${i}@waste.com`, phone: `5551001${i}`, area: ['North', 'South', 'East', 'West'][i % 4], status: i % 2 === 0 ? 'Inactive' : 'Active', assignedSchedule: i % 2 === 0 ? 'Evening' : 'Morning', availability: 70 + i * 4 });
    workers.push(worker);
  }

  const complaints = [];
  const categories = ['Garbage', 'Recycling', 'Hazard', 'Overflow'];
  const priorities = ['Low', 'Medium', 'High'];
  const statuses = ['Pending', 'In Progress', 'Resolved'];
  for (let i = 1; i <= 25; i += 1) {
    const citizen = citizens[i % citizens.length];
    const worker = workers[i % workers.length];
    const complaint = await Complaint.create({
      citizen: citizen._id,
      description: `Complaint ${i} for waste collection issue`,
      category: categories[i % categories.length],
      location: ['North Zone', 'South Zone', 'East Zone', 'West Zone'][i % 4],
      priority: priorities[i % priorities.length],
      status: statuses[i % statuses.length],
      assignedWorker: worker._id,
    });
    complaints.push(complaint);
  }

  for (let i = 1; i <= 10; i += 1) {
    await Notification.create({ title: `Notification ${i}`, message: `System update ${i}`, sentBy: admin._id, sentTo: 'All' });
  }

  console.log('Seed completed');
  mongoose.disconnect();
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
