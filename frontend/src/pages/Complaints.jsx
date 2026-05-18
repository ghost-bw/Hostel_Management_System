import { useState, useEffect } from 'react';
import axios from 'axios';
import { AlertCircle, CheckCircle, Clock, Plus, MessageSquare } from 'lucide-react';
import { useSelector } from 'react-redux';
import { complaints as dummyComplaints } from '../constants/dummyData';

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'other',
    priority: 'medium'
  });

    const fetchComplaints = async () => {
        try {
            const { data } = await axios.get('/complaints');
            setComplaints(data.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setComplaints(dummyComplaints);
            setLoading(false);
        }
    };

  useEffect(() => {
    const loadComplaints = async () => {
      await fetchComplaints();
    };
    loadComplaints();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/complaints', formData);
      setIsModalOpen(false);
      fetchComplaints();
      setFormData({ title: '', description: '', category: 'other', priority: 'medium' });
    } catch (err) {
      alert(err.response?.data?.message || 'Error filing complaint');
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`/complaints/${id}`, { status });
      fetchComplaints();
    } catch {
      alert('Error updating status');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
            <MessageSquare className="text-blue-600" /> Complaints Management
        </h2>
        {user?.role === 'student' && (
            <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
            >
                <Plus size={18} />
                <span>File Complaint</span>
            </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
            <div className="text-center py-10 text-gray-500">Loading complaints...</div>
        ) : complaints.length > 0 ? (
            complaints.map((c) => (
                <div key={c._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                            <h3 className="text-lg font-bold text-gray-800">{c.title}</h3>
                            <span className={`px-2 py-0.5 rounded text-xs font-semibold uppercase ${
                                c.priority === 'high' ? 'bg-red-100 text-red-700' : 
                                c.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                            }`}>
                                {c.priority}
                            </span>
                        </div>
                        <p className="text-gray-600 text-sm">{c.description}</p>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
                            <span>Category: <span className="text-gray-600 font-medium capitalize">{c.category}</span></span>
                            <span>Filed by: <span className="text-gray-600 font-medium">{c.student?.user?.name || 'You'}</span></span>
                            <span>Date: <span className="text-gray-600 font-medium">{new Date(c.createdAt).toLocaleDateString()}</span></span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${
                            c.status === 'pending' ? 'bg-yellow-50 text-yellow-600' :
                            c.status === 'in-progress' ? 'bg-blue-50 text-blue-600' :
                            'bg-green-50 text-green-600'
                        }`}>
                            {c.status === 'pending' ? <Clock size={16} /> : 
                             c.status === 'resolved' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                            <span className="capitalize">{c.status}</span>
                        </div>
                        {user?.role !== 'student' && c.status === 'pending' && (
                            <button 
                                onClick={() => updateStatus(c._id, 'in-progress')}
                                className="text-sm text-blue-600 font-semibold hover:underline"
                            >
                                Mark In-Progress
                            </button>
                        )}
                        {user?.role !== 'student' && c.status === 'in-progress' && (
                            <button 
                                onClick={() => updateStatus(c._id, 'resolved')}
                                className="text-sm text-green-600 font-semibold hover:underline"
                            >
                                Mark Resolved
                            </button>
                        )}
                    </div>
                </div>
            ))
        ) : (
            <div className="bg-white p-20 rounded-lg text-center border-2 border-dashed border-gray-200">
                <p className="text-gray-400">No complaints found.</p>
            </div>
        )}
      </div>

      {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="text-xl font-bold">File a Complaint</h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
                </div>
                <form onSubmit={onSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Title</label>
                        <input 
                            type="text" 
                            className="w-full border rounded-md px-3 py-2" 
                            required 
                            value={formData.title}
                            onChange={(e) => setFormData({...formData, title: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Category</label>
                        <select 
                            className="w-full border rounded-md px-3 py-2"
                            value={formData.category}
                            onChange={(e) => setFormData({...formData, category: e.target.value})}
                        >
                            <option value="electrical">Electrical</option>
                            <option value="plumbing">Plumbing</option>
                            <option value="cleaning">Cleaning</option>
                            <option value="food">Food</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Priority</label>
                        <select 
                            className="w-full border rounded-md px-3 py-2"
                            value={formData.priority}
                            onChange={(e) => setFormData({...formData, priority: e.target.value})}
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <textarea 
                            className="w-full border rounded-md px-3 py-2" 
                            rows="4" 
                            required
                            value={formData.description}
                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                        ></textarea>
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">Submit Complaint</button>
                </form>
            </div>
          </div>
      )}
    </div>
  );
};

export default Complaints;
