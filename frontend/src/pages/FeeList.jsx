import { useState, useEffect } from 'react';
import axios from 'axios';
import { CheckCircle, Clock, Upload, Eye, X, AlertCircle, FilePlus, ExternalLink, ThumbsUp, ThumbsDown } from 'lucide-react';
import { useSelector } from 'react-redux';
import FeeSubmissionModal from '../components/FeeSubmissionModal';

const FeeList = () => {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);

  const fetchFees = async () => {
    try {
      const { data } = await axios.get('/fees');
      setFees(data.data || []);
      setLoading(false);
    } catch (err) {
      console.error('Fetch fees error:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchFees();
    }
  }, [user]);

  const handleUpdateStatus = async (feeId, status) => {
    const action = status === 'paid' ? 'APPROVE' : 'REJECT';
    if (window.confirm(`Are you sure you want to ${action} this payment?`)) {
      try {
        await axios.put(`/fees/${feeId}/status`, { status });
        alert(`Payment ${status === 'paid' ? 'Approved' : 'Rejected'} successfully!`);
        fetchFees();
      } catch (err) {
        alert('Action failed');
      }
    }
  };

  const openReceipt = (url) => {
    window.open(`http://localhost:5000${url}`, '_blank');
  };

  if (!user) return <div className="p-10 text-center">Please login to view fee records.</div>;

  return (
    <div className="space-y-6">
      <div className="bg-white shadow-md rounded-xl overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Fee Management</h2>
            <p className="text-sm text-gray-500">Track and manage hostel fee payments.</p>
          </div>
          
          {user.role === 'student' && (
            <button 
              onClick={() => setIsSubmitModalOpen(true)}
              className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95"
            >
              <FilePlus size={20} />
              <span>Submit New Payment</span>
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-gray-400 uppercase text-[10px] font-black tracking-widest">
              <tr>
                <th className="px-6 py-4 border-b">Fee Title</th>
                {user.role !== 'student' && <th className="px-6 py-4 border-b">Student</th>}
                <th className="px-6 py-4 border-b">Amount</th>
                <th className="px-6 py-4 border-b">Status</th>
                <th className="px-6 py-4 border-b text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan="5" className="text-center py-20"><Clock className="animate-spin inline mr-2 text-blue-500" /> Loading...</td></tr>
              ) : fees.length > 0 ? (
                fees.map((fee) => (
                  <tr key={fee._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <p className="font-bold text-gray-900">{fee.title}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5 uppercase tracking-tighter">ID: {fee._id.slice(-6)}</p>
                    </td>
                    {user.role !== 'student' && (
                      <td className="px-6 py-5">
                        <p className="text-sm font-medium text-gray-700">{fee.student?.user?.name || 'N/A'}</p>
                      </td>
                    )}
                    <td className="px-6 py-5 font-black text-gray-900">Rs {fee.amount}</td>
                    <td className="px-6 py-5">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        fee.status === 'paid' ? 'bg-green-100 text-green-700' : 
                        fee.status === 'pending' ? 'bg-blue-100 text-blue-700' : 
                        fee.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {fee.status === 'paid' ? <CheckCircle size={12} className="mr-1.5" /> : 
                         fee.status === 'pending' ? <Clock size={12} className="mr-1.5" /> : 
                         fee.status === 'rejected' ? <X size={12} className="mr-1.5" /> : <AlertCircle size={12} className="mr-1.5" />}
                        {fee.status === 'paid' ? 'Approved' : fee.status === 'rejected' ? 'Not Approved' : fee.status}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex justify-center gap-2">
                        {fee.receipt && (
                          <button 
                            onClick={() => openReceipt(fee.receipt)}
                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                            title="View Receipt (PDF)"
                          >
                            <ExternalLink size={20} />
                          </button>
                        )}

                        {user.role !== 'student' && fee.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => handleUpdateStatus(fee._id, 'paid')}
                              className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-all"
                              title="Approve Payment"
                            >
                              <ThumbsUp size={20} />
                            </button>
                            <button 
                              onClick={() => handleUpdateStatus(fee._id, 'rejected')}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                              title="Reject Payment"
                            >
                              <ThumbsDown size={20} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="5" className="text-center py-20 text-gray-400">No fee records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <FeeSubmissionModal 
        isOpen={isSubmitModalOpen} 
        onClose={() => setIsSubmitModalOpen(false)} 
        onSave={fetchFees} 
      />
    </div>
  );
};

export default FeeList;
