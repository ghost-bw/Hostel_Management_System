import { useState, useEffect } from 'react';
import axios from 'axios';
import { ClipboardCheck, Calendar, Check, X, Search } from 'lucide-react';
import { useSelector } from 'react-redux';

const Attendance = () => {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useSelector((state) => state.auth);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (user.role === 'student') {
        const { data } = await axios.get('/attendance');
        setAttendance(data.data);
      } else {
        // Admin needs students and existing attendance for the date
        const [studentsRes, attendanceRes] = await Promise.all([
          axios.get('/students'),
          axios.get(`/attendance?date=${selectedDate}`)
        ]);
        setStudents(studentsRes.data.data);
        setAttendance(attendanceRes.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedDate]);

  const handleMarkAttendance = async (studentId, status) => {
    try {
      await axios.post('/attendance', { studentId, date: selectedDate, status });
      // Update local state to avoid full refetch
      const updatedAttendance = [...attendance];
      const index = updatedAttendance.findIndex(a => a.student?._id === studentId || a.student === studentId);
      
      if (index !== -1) {
        updatedAttendance[index].status = status;
      } else {
        updatedAttendance.push({ student: studentId, status, date: selectedDate });
      }
      setAttendance(updatedAttendance);
    } catch (err) {
      alert('Error marking attendance');
    }
  };

  const getStudentStatus = (studentId) => {
    const record = attendance.find(a => (a.student?._id || a.student) === studentId);
    return record ? record.status : null;
  };

  const filteredStudents = students.filter(s => 
    s.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.enrollmentNo?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (user.role === 'student') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <ClipboardCheck className="text-blue-600" /> My Attendance History
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
              <tr>
                <th className="px-6 py-3 border-b">Date</th>
                <th className="px-6 py-3 border-b">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr><td colSpan="2" className="text-center py-10 text-gray-500">Loading...</td></tr>
              ) : attendance.length > 0 ? (
                attendance.map((record) => (
                  <tr key={record._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{new Date(record.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        record.status === 'present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {record.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="2" className="text-center py-10 text-gray-500">No records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-sm">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <ClipboardCheck className="text-blue-600" /> Mark Attendance
        </h2>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="date" 
              className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search students..." 
              className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
              <tr>
                <th className="px-6 py-3 border-b">Student</th>
                <th className="px-6 py-3 border-b">Enrollment No</th>
                <th className="px-6 py-3 border-b text-center">Status</th>
                <th className="px-6 py-3 border-b text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr><td colSpan="4" className="text-center py-20 text-gray-500">Loading students...</td></tr>
              ) : filteredStudents.length > 0 ? (
                filteredStudents.map((student) => {
                  const status = getStudentStatus(student._id);
                  return (
                    <tr key={student._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">{student.user?.name}</td>
                      <td className="px-6 py-4 text-gray-600">{student.enrollmentNo}</td>
                      <td className="px-6 py-4 text-center">
                        {status ? (
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            status === 'present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {status.toUpperCase()}
                          </span>
                        ) : (
                          <span className="text-xs text-gray-400 font-medium">NOT MARKED</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <button 
                            onClick={() => handleMarkAttendance(student._id, 'present')}
                            className={`p-1.5 rounded-full border transition-colors ${
                              status === 'present' ? 'bg-green-600 border-green-600 text-white' : 'text-green-600 hover:bg-green-50 border-green-200'
                            }`}
                            title="Mark Present"
                          >
                            <Check size={18} />
                          </button>
                          <button 
                            onClick={() => handleMarkAttendance(student._id, 'absent')}
                            className={`p-1.5 rounded-full border transition-colors ${
                              status === 'absent' ? 'bg-red-600 border-red-600 text-white' : 'text-red-600 hover:bg-red-50 border-red-200'
                            }`}
                            title="Mark Absent"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr><td colSpan="4" className="text-center py-20 text-gray-500">No students found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
