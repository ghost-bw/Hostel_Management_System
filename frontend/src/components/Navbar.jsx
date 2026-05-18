import { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { logout } from '../redux/slices/authSlice';
import { LogOut, Bell, X, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const fetchNotifications = async () => {
    try {
      const { data } = await axios.get('/notifications');
      setNotifications(data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) {
      fetchNotifications();
      // Polling for demo purposes, could use WebSockets
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [user]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const onLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const markAsRead = async (id) => {
    try {
      await axios.put(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n._id === id ? { ...n, isRead: true } : n));
    } catch (err) {
      console.error(err);
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 fixed w-full z-30 top-0">
      <div className="px-4 py-3 lg:px-5 lg:pl-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-start">
            <Link to="/dashboard" className="flex ml-2 md:mr-24">
              <span className="self-center text-xl font-bold sm:text-2xl whitespace-nowrap text-blue-600">HMS</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-gray-500 rounded-lg hover:text-gray-900 hover:bg-gray-100 relative"
              >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 bg-red-600 text-white text-[10px] font-bold px-1 rounded-full border border-white">
                      {unreadCount}
                    </span>
                  )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                  <div className="p-4 border-b bg-gray-50 flex items-center justify-between">
                    <h3 className="font-bold text-sm text-gray-800">Notifications</h3>
                    <button onClick={() => setShowNotifications(false)}><X size={16} className="text-gray-400" /></button>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map((n) => (
                        <div 
                          key={n._id} 
                          onClick={() => markAsRead(n._id)}
                          className={`p-4 border-b hover:bg-gray-50 transition-colors cursor-pointer flex gap-3 ${!n.isRead ? 'bg-blue-50/30' : ''}`}
                        >
                          <div className={`p-2 rounded-full h-fit ${
                            n.type === 'fee' ? 'bg-green-100 text-green-600' : 
                            n.type === 'complaint' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                          }`}>
                            {n.type === 'fee' ? <CheckCircle size={16} /> : 
                             n.type === 'complaint' ? <AlertCircle size={16} /> : <Clock size={16} />}
                          </div>
                          <div className="flex-1">
                            <p className={`text-xs ${!n.isRead ? 'font-bold text-gray-900' : 'text-gray-600'}`}>{n.message}</p>
                            <p className="text-[10px] text-gray-400 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                          </div>
                          {!n.isRead && <div className="w-2 h-2 bg-blue-600 rounded-full mt-1"></div>}
                        </div>
                      ))
                    ) : (
                      <div className="p-10 text-center text-gray-400 text-sm">No notifications found.</div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center ml-3">
              <div className="flex items-center mr-3 hidden md:flex">
                <span className="text-sm font-medium text-gray-900 mr-2">{user?.name}</span>
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded uppercase">
                    {user?.role?.replace('_', ' ')}
                </span>
              </div>
              <button 
                onClick={onLogout}
                className="flex items-center text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                <LogOut size={18} className="mr-1" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
