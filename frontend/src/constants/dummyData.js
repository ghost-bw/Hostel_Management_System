export const students = [
  {
    _id: '1',
    user: { name: 'John Doe', email: 'john@example.com' },
    enrollmentNo: 'ENR001',
    course: 'B.Tech',
    branch: 'CS',
    status: 'active'
  },
  {
    _id: '2',
    user: { name: 'Jane Smith', email: 'jane@example.com' },
    enrollmentNo: 'ENR002',
    course: 'B.Tech',
    branch: 'IT',
    status: 'active'
  }
];

export const complaints = [
  {
    _id: '1',
    title: 'Water leakage',
    description: 'There is a water leakage in Room 101 bathroom.',
    category: 'plumbing',
    priority: 'high',
    status: 'pending',
    student: { user: { name: 'John Doe' } },
    createdAt: new Date().toISOString()
  }
];

export const hostels = [
  { _id: 'h1', name: 'Main Hostel' },
  { _id: 'h2', name: 'Annex Hostel' }
];

export const rooms = [
  {
    _id: 'r1',
    roomNumber: '101',
    floor: '1',
    roomType: 'Double',
    capacity: 2,
    occupancy: 1,
    status: 'available'
  }
];
