import { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Home, Bed, MessageSquare, CheckCircle, Clock, CreditCard, UserCircle } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { students as dummyStudents, complaints as dummyComplaints } from '../constants/dummyData';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const fetchAdminStats = async () => {
    try {
      const { data } = await axios.get('/stats');
      setStats(data.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      // Fallback to dummy data for students and complaints
      setStats({
        totalStudents: dummyStudents.length,
        totalRooms: 0, // You can add dummy rooms if needed
        availableBeds: 0, // You can add dummy beds if needed
        pendingComplaints: dummyComplaints.filter(c => c.status === 'pending').length
      });
      setLoading(false);
    }
  };

  const fetchStudentDashboard = async () => {
    try {
      // In a real app, we'd have a specific endpoint for student dashboard data
      // For now, we'll just use the user state
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadDashboard = async () => {
      if (user?.role === 'student') {
        await fetchStudentDashboard();
      } else {
        await fetchAdminStats();
      }
    };
    loadDashboard();
  }, [user]);

  if (loading) return <div className="text-center py-20 text-gray-500 font-medium">Loading your dashboard...</div>;

  // --- ADMIN VIEW ---
  if (user?.role !== 'student') {
    const statCards = [
      { label: 'Total Students', value: stats?.totalStudents || 0, icon: <Users size={24} />, color: 'bg-blue-600', path: '/students' },
      { label: 'Total Rooms', value: stats?.totalRooms || 0, icon: <Home size={24} />, color: 'bg-green-600', path: '/rooms' },
      { label: 'Available Beds', value: stats?.availableBeds || 0, icon: <Bed size={24} />, color: 'bg-purple-600', path: '/rooms' },
      { label: 'Pending Complaints', value: stats?.pendingComplaints || 0, icon: <MessageSquare size={24} />, color: 'bg-red-600', path: '/complaints' },
    ];

    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
          <p className="text-gray-500">Overview of hostel operations and management.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((card) => (
            <div 
              key={card.label} 
              onClick={() => navigate(card.path)}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all cursor-pointer group"
            >
              <div className={`${card.color} p-3 rounded-lg text-white shadow-lg shadow-gray-100 group-hover:scale-110 transition-transform`}>
                {card.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{card.label}</p>
                <p className="text-2xl font-bold text-gray-800">{card.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold mb-4">Hostel Capacity</h3>
              <div className="space-y-4">
                  <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Bed Occupancy</span>
                      <span className="font-bold text-blue-600">
                          {stats?.totalBeds ? Math.round((stats.occupiedBeds / stats.totalBeds) * 100) : 0}%
                      </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div 
                          className="bg-blue-600 h-2.5 rounded-full transition-all duration-500" 
                          style={{ width: `${stats?.totalBeds ? (stats.occupiedBeds / stats.totalBeds) * 100 : 0}%` }}
                      ></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-500 pt-2">
                      <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                          <span>Occupied ({stats?.occupiedBeds})</span>
                      </div>
                      <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-gray-200 rounded-full"></div>
                          <span>Available ({stats?.availableBeds})</span>
                      </div>
                  </div>
              </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => navigate('/students')} className="flex flex-col items-center justify-center p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors border border-blue-100">
                      <Users size={20} className="mb-2" />
                      <span className="text-xs font-bold uppercase">Manage Students</span>
                  </button>
                  <button onClick={() => navigate('/rooms')} className="flex flex-col items-center justify-center p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors border border-green-100">
                      <Home size={20} className="mb-2" />
                      <span className="text-xs font-bold uppercase">Room Allocation</span>
                  </button>
                  <button onClick={() => navigate('/attendance')} className="flex flex-col items-center justify-center p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors border border-purple-100">
                      <Clock size={20} className="mb-2" />
                      <span className="text-xs font-bold uppercase">Attendance</span>
                  </button>
                  <button onClick={() => navigate('/complaints')} className="flex flex-col items-center justify-center p-4 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors border border-red-100">
                      <MessageSquare size={20} className="mb-2" />
                      <span className="text-xs font-bold uppercase">Complaints</span>
                  </button>
              </div>
          </div>
        </div>
      </div>
    );
  }

  // --- STUDENT VIEW ---
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-1">Welcome, {user?.name}!</h1>
          <p className="text-gray-500">Here's your hostel residency overview.</p>
        </div>
        <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-semibold text-sm">
          Status: Active Resident
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-blue-600 p-3 rounded-lg text-white">
            <Home size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase">My Room</p>
            <p className="text-xl font-bold text-gray-800">Room A-102</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-green-600 p-3 rounded-lg text-white">
            <CreditCard size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase">Fee Status</p>
            <p className="text-xl font-bold text-gray-800 text-green-600">Paid</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-orange-600 p-3 rounded-lg text-white">
            <MessageSquare size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase">My Complaints</p>
            <p className="text-xl font-bold text-gray-800">2 Active</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50">
            <h3 className="font-bold text-gray-800">Quick Services</h3>
          </div>
          <div className="p-6 grid grid-cols-2 gap-4">
            <button onClick={() => navigate('/complaints')} className="p-4 border rounded-xl hover:bg-gray-50 text-left transition-colors">
              <MessageSquare className="text-blue-600 mb-2" size={24} />
              <p className="font-bold text-sm">Raise Complaint</p>
              <p className="text-xs text-gray-400">File a maintenance request</p>
            </button>
            <button onClick={() => navigate('/fees')} className="p-4 border rounded-xl hover:bg-gray-50 text-left transition-colors">
              <CreditCard className="text-green-600 mb-2" size={24} />
              <p className="font-bold text-sm">Pay Fees</p>
              <p className="text-xs text-gray-400">View and pay hostel dues</p>
            </button>
            <button onClick={() => navigate('/profile')} className="p-4 border rounded-xl hover:bg-gray-50 text-left transition-colors">
              <UserCircle className="text-purple-600 mb-2" size={24} />
              <p className="font-bold text-sm">My Profile</p>
              <p className="text-xs text-gray-400">Update personal info</p>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Notification Center</h3>
          <div className="space-y-4">
            <div className="flex gap-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
              <div className="bg-blue-100 p-2 rounded-full h-fit"><Clock size={16} className="text-blue-600" /></div>
              <div>
                <p className="text-sm font-bold text-blue-900">Mess Timings Changed</p>
                <p className="text-xs text-blue-700">Breakfast now starts at 7:30 AM from Monday.</p>
              </div>
            </div>
            <div className="flex gap-4 p-3 bg-green-50 rounded-lg border border-green-100">
              <div className="bg-green-100 p-2 rounded-full h-fit"><CheckCircle size={16} className="text-green-600" /></div>
              <div>
                <p className="text-sm font-bold text-green-900">Payment Confirmed</p>
                <p className="text-xs text-green-700">Your fee payment for May 2026 was successful.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
