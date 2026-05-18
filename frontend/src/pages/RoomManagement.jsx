import { useState, useEffect } from 'react';
import axios from 'axios';
import { Home, Plus, Users, Bed } from 'lucide-react';
import AllocationModal from '../components/AllocationModal';
import RoomModal from '../components/RoomModal';

const RoomManagement = () => {
  const [hostels, setHostels] = useState([]);
  const [selectedHostel, setSelectedHostel] = useState('');
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isAllocationOpen, setIsAllocationOpen] = useState(false);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const fetchHostels = async () => {
    try {
      const { data } = await axios.get('/hostels');
      setHostels(data.data);
      if (data.data.length > 0) setSelectedHostel(data.data[0]._id);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchRooms = async (hostelId) => {
    setLoading(true);
    try {
      const { data } = await axios.get(`/hostels/${hostelId}/rooms`);
      setRooms(data.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHostels();
  }, []);

  useEffect(() => {
    if (selectedHostel) {
      fetchRooms(selectedHostel);
    }
  }, [selectedHostel]);

  const handleAllocation = (room) => {
    setSelectedRoom(room);
    setIsAllocationOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-sm">
        <h2 className="text-xl font-bold flex items-center gap-2">
            <Home className="text-blue-600" /> Room Management
        </h2>
        <div className="flex items-center gap-4">
            <select 
                className="border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                value={selectedHostel}
                onChange={(e) => setSelectedHostel(e.target.value)}
            >
                {hostels.map(h => <option key={h._id} value={h._id}>{h.name}</option>)}
            </select>
            <button 
                onClick={() => setIsRoomModalOpen(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
            >
                <Plus size={18} />
                <span>Add Room</span>
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {loading ? (
            <div className="col-span-full text-center py-20 text-gray-500 font-medium">Loading rooms...</div>
        ) : rooms.length > 0 ? (
            rooms.map((room) => (
                <div key={room._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                    <div className="bg-blue-50 p-4 border-b border-blue-100 flex justify-between items-center">
                        <span className="font-bold text-lg text-blue-800">Room {room.roomNumber}</span>
                        <span className={`px-2 py-1 rounded text-xs font-semibold uppercase ${
                            room.status === 'available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                            {room.status}
                        </span>
                    </div>
                    <div className="p-4 space-y-4">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Floor: {room.floor}</span>
                            <span>Type: {room.roomType}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Users size={16} />
                            <span>Capacity: {room.capacity}</span>
                        </div>
                        <div className="pt-2">
                            <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Beds Status</p>
                            <div className="flex flex-wrap gap-2">
                                {Array.from({ length: room.capacity }).map((_, i) => (
                                    <div key={i} className={`w-8 h-8 rounded-md flex items-center justify-center border ${
                                        i < room.occupancy ? 'bg-red-100 border-red-200 text-red-600' : 'bg-green-100 border-green-200 text-green-600'
                                    }`}>
                                        <Bed size={16} />
                                    </div>
                                ))}
                            </div>
                        </div>
                        <button 
                            onClick={() => handleAllocation(room)}
                            className="w-full mt-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 border border-blue-600 text-sm font-semibold transition-colors"
                        >
                            Manage Allocation
                        </button>
                    </div>
                </div>
            ))
        ) : (
            <div className="col-span-full bg-white p-20 rounded-lg text-center border-2 border-dashed border-gray-200">
                <p className="text-gray-400">No rooms found in this hostel.</p>
                <button onClick={() => setIsRoomModalOpen(true)} className="mt-4 text-blue-600 font-semibold hover:underline">Add the first room</button>
            </div>
        )}
      </div>

      {selectedRoom && (
        <AllocationModal 
            isOpen={isAllocationOpen} 
            onClose={() => setIsAllocationOpen(false)} 
            room={selectedRoom} 
            hostelId={selectedHostel}
            onSave={() => fetchRooms(selectedHostel)} 
        />
      )}

      <RoomModal 
        isOpen={isRoomModalOpen} 
        onClose={() => setIsRoomModalOpen(false)} 
        hostelId={selectedHostel} 
        onSave={() => fetchRooms(selectedHostel)} 
      />
    </div>
  );
};

export default RoomManagement;
