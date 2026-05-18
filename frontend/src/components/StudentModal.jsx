import { useState, useEffect } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';

const StudentModal = ({ isOpen, onClose, student, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    enrollmentNo: '',
    course: '',
    branch: '',
    phone: '',
    guardianName: '',
    guardianPhone: '',
    address: '',
    status: 'active'
  });

  useEffect(() => {
    const updateForm = () => {
      if (student) {
        setFormData({
          name: student.user?.name || '',
          email: student.user?.email || '',
          enrollmentNo: student.enrollmentNo || '',
          course: student.course || '',
          branch: student.branch || '',
          phone: student.phone || '',
          guardianName: student.guardianName || '',
          guardianPhone: student.guardianPhone || '',
          address: student.address || '',
          status: student.status || 'active'
        });
      } else {
        setFormData({
          name: '', email: '', enrollmentNo: '', course: '', branch: '',
          phone: '', guardianName: '', guardianPhone: '', address: '', status: 'active'
        });
      }
    };
    
    // Defer update to avoid synchronous setState in effect
    const timer = setTimeout(updateForm, 0);
    return () => clearTimeout(timer);
  }, [student]);

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (student) {
        await axios.put(`/students/${student._id}`, formData);
      } else {
        await axios.post('/students', formData);
      }
      onSave();
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving student');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-xl font-bold">{student ? 'Edit Student' : 'Add New Student'}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700"><X size={24} /></button>
        </div>
        <form onSubmit={onSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">Full Name</label>
            <input type="text" name="name" value={formData.name} onChange={onChange} className="w-full border rounded-md px-3 py-2" required disabled={!!student} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={onChange} className="w-full border rounded-md px-3 py-2" required disabled={!!student} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Enrollment No</label>
            <input type="text" name="enrollmentNo" value={formData.enrollmentNo} onChange={onChange} className="w-full border rounded-md px-3 py-2" required />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Course</label>
            <input type="text" name="course" value={formData.course} onChange={onChange} className="w-full border rounded-md px-3 py-2" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Branch</label>
            <input type="text" name="branch" value={formData.branch} onChange={onChange} className="w-full border rounded-md px-3 py-2" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Phone</label>
            <input type="text" name="phone" value={formData.phone} onChange={onChange} className="w-full border rounded-md px-3 py-2" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Guardian Name</label>
            <input type="text" name="guardianName" value={formData.guardianName} onChange={onChange} className="w-full border rounded-md px-3 py-2" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Guardian Phone</label>
            <input type="text" name="guardianPhone" value={formData.guardianPhone} onChange={onChange} className="w-full border rounded-md px-3 py-2" />
          </div>
          <div className="md:col-span-2 space-y-1">
            <label className="text-sm font-medium">Address</label>
            <textarea name="address" value={formData.address} onChange={onChange} className="w-full border rounded-md px-3 py-2" rows="2"></textarea>
          </div>
          <div className="flex justify-end gap-3 md:col-span-2 mt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-md hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save Student</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentModal;
