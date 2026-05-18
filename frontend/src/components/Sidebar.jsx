import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  LayoutDashboard, 
  Users, 
  Home, 
  CreditCard, 
  ClipboardCheck, 
  UserCircle,
  MessageSquare,
  Megaphone
} from 'lucide-react';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard', roles: ['super_admin', 'admin', 'student', 'staff'] },
    { name: 'Notice Board', icon: <Megaphone size={20} />, path: '/notices', roles: ['super_admin', 'admin', 'student', 'staff'] },
    { name: 'Students', icon: <Users size={20} />, path: '/students', roles: ['super_admin', 'admin'] },
    { name: 'Rooms', icon: <Home size={20} />, path: '/rooms', roles: ['super_admin', 'admin'] },
    { name: 'Fees', icon: <CreditCard size={20} />, path: '/fees', roles: ['super_admin', 'admin', 'student'] },
    { name: 'Complaints', icon: <MessageSquare size={20} />, path: '/complaints', roles: ['super_admin', 'admin', 'student', 'staff'] },
    { name: 'Attendance', icon: <ClipboardCheck size={20} />, path: '/attendance', roles: ['super_admin', 'admin', 'student', 'staff'] },
    { name: 'Profile', icon: <UserCircle size={20} />, path: '/profile', roles: ['super_admin', 'admin', 'student', 'staff'] },
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(user?.role));

  return (
    <aside 
      className={`fixed top-0 left-0 z-20 flex flex-col flex-shrink-0 w-64 h-full pt-16 font-normal duration-300 transform lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } bg-white border-r border-gray-200 transition-transform lg:flex`}
      aria-label="Sidebar"
    >
      <div className="relative flex flex-col flex-1 min-h-0 pt-0 bg-white">
        <div className="flex flex-col flex-1 pt-5 pb-4 overflow-y-auto">
          <div className="flex-1 px-3 space-y-1 bg-white">
            <ul className="pb-2 space-y-2">
              {filteredMenu.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center p-3 text-base font-medium rounded-xl transition-all group ${
                      location.pathname === item.path
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-100'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600'
                    }`}
                  >
                    <span className={`${location.pathname === item.path ? 'text-white' : 'text-gray-400 group-hover:text-blue-600'}`}>
                      {item.icon}
                    </span>
                    <span className="ml-3">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
