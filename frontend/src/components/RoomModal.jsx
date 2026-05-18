import { useState } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';

const RoomModal = ({ isOpen, onClose, hostelId, onSave }) => {
  const [formData, setFormData] = useState({
    roomNumber: '',
    floor: '',
    roomType: 'Double',
    capacity: 2
  });

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`/hostels/${hostelId}/rooms`, formData);
      alert('Room added successfully!');
      onSave();
      onClose();
      setFormData({ roomNumber: '', floor: '', roomType: 'Double', capacity: 2 });
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding room');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-xl font-bold">Add New Room</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700"><X size={24} /></button>
        </div>
        <form onSubmit={onSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-sm font-medium">Room Number</label>
            <input 
              type="text" 
              name="roomNumber" 
              value={formData.roomNumber} 
              onChange={onChange} 
              className="w-full border rounded-md px-3 py-2 mt-1" 
              required 
            />
          </div>
          <div>
            <label className="text-sm font-medium">Floor</label>
            <input 
              type="text" 
              name="floor" 
              value={formData.floor} 
              onChange={onChange} 
              className="w-full border rounded-md px-3 py-2 mt-1" 
              required 
            />
          </div>
          <div>
            <label className="text-sm font-medium">Room Type</label>
            <select 
              name="roomType" 
              value={formData.roomType} 
              onChange={onChange} 
              className="w-full border rounded-md px-3 py-2 mt-1"
            >
              <option value="Single">Single</option>
              <option value="Double">Double</option>
              <option value="Triple">Triple</option>
              <option value="Suite">Suite</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Capacity (Beds)</label>
            <input 
              type="number" 
              name="capacity" 
              value={formData.capacity} 
              onChange={onChange} 
              className="w-full border rounded-md px-3 py-2 mt-1" 
              required 
              min="1"
            />
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-md hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Add Room</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RoomModal;
