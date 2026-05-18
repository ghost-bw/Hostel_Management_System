import { useState, useEffect } from 'react';
import axios from 'axios';
import { Megaphone, Plus, Trash2, Clock, User, Target, X } from 'lucide-react';
import { useSelector } from 'react-redux';

const Notices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    targetRole: 'all'
  });

  const fetchNotices = async () => {
    try {
      const { data } = await axios.get('/notices');
      setNotices(data.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/notices', formData);
      setIsModalOpen(false);
      fetchNotices();
      setFormData({ title: '', content: '', targetRole: 'all' });
      alert('Announcement posted successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Error posting notice');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this announcement?')) {
      try {
        await axios.delete(`/notices/${id}`);
        fetchNotices();
      } catch {
        alert('Error deleting notice');
      }
    }
  };

  const isAdmin = user?.role === 'admin' || user?.role === 'super_admin';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-800 flex items-center gap-2">
            <Megaphone className="text-blue-600" /> Notice Board
          </h2>
          <p className="text-sm text-gray-500">Official announcements and updates.</p>
        </div>
        
        {isAdmin && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95"
          >
            <Plus size={20} />
            <span>Post Notice</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading announcements...</div>
        ) : notices.length > 0 ? (
          notices.map((notice) => (
            <div key={notice._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group relative">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold text-gray-800">{notice.title}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      notice.targetRole === 'all' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {notice.targetRole === 'all' ? 'Everyone' : notice.targetRole}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{notice.content}</p>
                  <div className="flex flex-wrap items-center gap-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5"><User size={14} className="text-gray-300" /> {notice.createdBy?.name || 'Admin'}</span>
                    <span className="flex items-center gap-1.5"><Clock size={14} className="text-gray-300" /> {new Date(notice.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {isAdmin && (
                  <button 
                    onClick={() => handleDelete(notice._id)}
                    className="p-2 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 size={20} />
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white p-20 rounded-2xl text-center border-2 border-dashed border-gray-100">
            <Megaphone size={48} className="mx-auto text-gray-200 mb-4" />
            <p className="text-gray-400 font-medium">No announcements yet.</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-6 border-b flex justify-between items-center bg-blue-600 text-white">
              <h3 className="text-xl font-bold">New Announcement</h3>
              <button onClick={() => setIsModalOpen(false)} className="hover:bg-blue-700 p-1 rounded-full transition-colors"><X size={24} /></button>
            </div>
            
            <form onSubmit={onSubmit} className="p-8 space-y-5">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-600 uppercase tracking-wider">Title</label>
                <input 
                  type="text" 
                  className="w-full border-2 rounded-xl px-4 py-2.5 focus:border-blue-500 outline-none transition-all"
                  required 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g. Mess Timing Update"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-600 uppercase tracking-wider">Target Audience</label>
                <div className="flex gap-2">
                  {['all', 'student', 'staff'].map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setFormData({...formData, targetRole: role})}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-black uppercase tracking-widest border-2 transition-all ${
                        formData.targetRole === role ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-100 text-gray-400 hover:border-blue-200'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-600 uppercase tracking-wider">Content</label>
                <textarea 
                  className="w-full border-2 rounded-xl px-4 py-3 focus:border-blue-500 outline-none transition-all" 
                  rows="5" 
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  placeholder="Type your announcement here..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
              >
                <Megaphone size={20} />
                <span>Post Announcement</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notices;
