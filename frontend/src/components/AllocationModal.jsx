import { useState, useEffect } from 'react';
import axios from 'axios';
import { X, Search, UserMinus, UserPlus } from 'lucide-react';

const AllocationModal = ({ isOpen, onClose, room, hostelId, onSave }) => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchUnallocatedStudents = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('/students');
      // Filter students who don't have a room assigned
      const unallocated = data.data.filter(s => !s.room);
      setStudents(unallocated);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchUnallocatedStudents();
    }
  }, [isOpen]);

  const handleAllocate = async (studentId) => {
    try {
      await axios.post(`/hostels/${hostelId}/rooms/${room._id}/allocate`, { studentId });
      onSave();
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || 'Allocation failed');
    }
  };

  const handleDeallocate = async (studentId) => {
    if (window.confirm('Are you sure you want to remove this student from the room?')) {
        try {
            await axios.post(`/hostels/${hostelId}/rooms/${room._id}/deallocate`, { studentId });
            onSave();
            onClose();
        } catch (err) {
            alert('Deallocation failed');
        }
    }
  };

  if (!isOpen) return null;

  const filteredStudents = students.filter(s => 
    s.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.enrollmentNo?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b bg-gray-50">
          <div>
            <h3 className="text-xl font-bold text-gray-800">Room {room.roomNumber} Allocation</h3>
            <p className="text-sm text-gray-500">Floor {room.floor} • {room.roomType} • Capacity: {room.capacity}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700"><X size={24} /></button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Current Occupants */}
          <div>
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Current Occupants ({room.occupancy}/{room.capacity})</h4>
            <div className="space-y-2">
              {room.occupants && room.occupants.length > 0 ? (
                room.occupants.map((student) => (
                  <div key={student._id} className="flex items-center justify-between p-3 bg-blue-50 border border-blue-100 rounded-lg">
                    <div>
                      <p className="font-bold text-blue-900">{student.user?.name}</p>
                      <p className="text-xs text-blue-700">{student.enrollmentNo} • {student.course}</p>
                    </div>
                    <button 
                      onClick={() => handleDeallocate(student._id)}
                      className="text-red-600 hover:bg-red-100 p-2 rounded-full transition-colors"
                      title="Remove Student"
                    >
                      <UserMinus size={20} />
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-400 italic">No students currently allocated to this room.</p>
              )}
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Allocate New Student */}
          {room.occupancy < room.capacity && (
            <div>
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Allocate New Student</h4>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search unallocated students..." 
                  className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none w-full"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="max-h-60 overflow-y-auto border rounded-lg divide-y bg-gray-50">
                {loading ? (
                  <div className="p-10 text-center text-gray-500 text-sm">Loading students...</div>
                ) : filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <div key={student._id} className="p-3 flex items-center justify-between hover:bg-white transition-colors">
                      <div>
                        <p className="font-semibold text-gray-800">{student.user?.name}</p>
                        <p className="text-xs text-gray-500">{student.enrollmentNo} • {student.course}</p>
                      </div>
                      <button 
                        onClick={() => handleAllocate(student._id)}
                        className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-xs font-bold hover:bg-blue-700 flex items-center gap-1"
                      >
                        <UserPlus size={14} />
                        <span>Allocate</span>
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="p-10 text-center text-gray-400 text-sm">No unallocated students found.</div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t bg-gray-50 flex justify-end">
          <button onClick={onClose} className="px-4 py-2 bg-white border rounded-lg text-sm font-bold hover:bg-gray-100">Close</button>
        </div>
      </div>
    </div>
  );
};

export default AllocationModal;
