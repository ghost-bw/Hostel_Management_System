import { useState, useEffect } from 'react';
import axios from 'axios';
import { UserPlus, Search, Edit2, Trash2 } from 'lucide-react';
import StudentModal from '../components/StudentModal';
import { students as dummyStudents } from '../constants/dummyData';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const fetchStudents = async () => {
    try {
      const { data } = await axios.get('/students');
      setStudents(data.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      // fallback to dummy data when backend is unavailable
      setStudents(dummyStudents);
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadStudents = async () => {
      await fetchStudents();
    };
    loadStudents();
  }, []);

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await axios.delete(`/students/${id}`);
        fetchStudents();
      } catch {
        alert('Error deleting student');
      }
    }
  };

  const handleAdd = () => {
    setSelectedStudent(null);
    setIsModalOpen(true);
  };

  const filteredStudents = students.filter(s => 
    s.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.enrollmentNo?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <div className="p-4 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-800">Student Directory</h2>
        <div className="flex items-center gap-2">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Search students..." 
                    className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none w-full md:w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <button onClick={handleAdd} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
                <UserPlus size={18} />
                <span>Add Student</span>
            </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-3 border-b">Name</th>
              <th className="px-6 py-3 border-b">Enrollment No</th>
              <th className="px-6 py-3 border-b">Course</th>
              <th className="px-6 py-3 border-b">Status</th>
              <th className="px-6 py-3 border-b text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
                <tr>
                    <td colSpan="5" className="text-center py-10 text-gray-500">Loading students...</td>
                </tr>
            ) : filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                    <tr key={student._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">{student.user?.name}</td>
                        <td className="px-6 py-4 text-gray-600">{student.enrollmentNo}</td>
                        <td className="px-6 py-4 text-gray-600">{student.course || 'N/A'}</td>
                        <td className="px-6 py-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                student.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                                {student.status}
                            </span>
                        </td>
                        <td className="px-6 py-4">
                            <div className="flex justify-center gap-3">
                                <button onClick={() => handleEdit(student)} className="text-blue-600 hover:text-blue-800"><Edit2 size={18} /></button>
                                <button onClick={() => handleDelete(student._id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
                            </div>
                        </td>
                    </tr>
                ))
            ) : (
                <tr>
                    <td colSpan="5" className="text-center py-10 text-gray-500">No students found.</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>

      <StudentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        student={selectedStudent} 
        onSave={fetchStudents} 
      />
    </div>
  );
};

export default StudentList;
