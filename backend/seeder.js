const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Student = require('./models/Student');
const Hostel = require('./models/Hostel');
const Room = require('./models/Room');
const Fee = require('./models/Fee');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Clear existing data
    await User.deleteMany();
    await Student.deleteMany();
    await Hostel.deleteMany();
    await Room.deleteMany();
    await Fee.deleteMany();

    // Create Admin
    const admin = await User.create({
      name: 'System Admin',
      email: 'admin@hostel.com',
      password: 'adminpassword',
      role: 'super_admin',
    });

    console.log('Admin User Created');

    // Create Hostels
    const h1 = await Hostel.create({ name: 'Main Hostel', location: 'North Campus' });
    const h2 = await Hostel.create({ name: 'Annex Hostel', location: 'South Campus' });

    console.log('Hostels Created');

    // Create Rooms
    await Room.create([
      { hostel: h1._id, roomNumber: '101', floor: '1', capacity: 2 },
      { hostel: h1._id, roomNumber: '102', floor: '1', capacity: 2 },
      { hostel: h2._id, roomNumber: '201', floor: '2', capacity: 3 },
    ]);

    console.log('Rooms Created');

    // Create a Student
    const studentUser = await User.create({
      name: 'John Student',
      email: 'student@hostel.com',
      password: 'studentpassword',
      role: 'student'
    });

    const student = await Student.create({
      user: studentUser._id,
      enrollmentNo: 'STU001',
      course: 'B.Tech',
      branch: 'CS',
      status: 'active'
    });

    console.log('Student Created');

    // Create a Fee
    await Fee.create({
      student: student._id,
      amount: 1500,
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      status: 'unpaid'
    });

    console.log('Fee Created');

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
