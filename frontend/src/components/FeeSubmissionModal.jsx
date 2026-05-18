import { useState } from 'react';
import axios from 'axios';
import { X, Upload, FileText, CheckCircle } from 'lucide-react';

const FeeSubmissionModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
  });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please upload a fee receipt PDF');
      return;
    }

    setUploading(true);
    try {
      // 1. Upload the PDF
      const uploadFormData = new FormData();
      uploadFormData.append('image', file);
      
      const { data: uploadRes } = await axios.post('/upload', uploadFormData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      // 2. Submit the Fee record
      await axios.post('/fees/submit', {
        title: formData.title,
        amount: formData.amount,
        receipt: uploadRes.data
      });

      alert('Fee report submitted successfully! Waiting for admin approval.');
      onSave();
      onClose();
      setFormData({ title: '', amount: '' });
      setFile(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Submission failed');
    } finally {
      setUploading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center bg-blue-600 text-white">
          <h3 className="text-xl font-bold">Submit Fee Report</h3>
          <button onClick={onClose} className="hover:bg-blue-700 p-1 rounded-full transition-colors"><X size={24} /></button>
        </div>
        
        <form onSubmit={onSubmit} className="p-8 space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-gray-600 uppercase tracking-wider">Fee Title</label>
            <input 
              type="text" 
              name="title"
              value={formData.title}
              onChange={onChange}
              placeholder="e.g. May 2026 Rent"
              className="w-full border-2 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-0 outline-none transition-all"
              required 
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-gray-600 uppercase tracking-wider">Amount Paid ($)</label>
            <input 
              type="number" 
              name="amount"
              value={formData.amount}
              onChange={onChange}
              placeholder="0.00"
              className="w-full border-2 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-0 outline-none transition-all"
              required 
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-gray-600 uppercase tracking-wider">Receipt (PDF only)</label>
            <div className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-all ${
              file ? 'border-green-400 bg-green-50' : 'border-gray-300 hover:border-blue-400'
            }`}>
              <input 
                type="file" 
                accept=".pdf"
                onChange={(e) => setFile(e.target.files[0])}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              {file ? (
                <div className="flex flex-col items-center text-green-700">
                  <CheckCircle size={32} className="mb-2" />
                  <p className="text-sm font-bold truncate max-w-full px-4">{file.name}</p>
                </div>
              ) : (
                <div className="flex flex-col items-center text-gray-400">
                  <Upload size={32} className="mb-2" />
                  <p className="text-sm font-medium">Click or drag PDF receipt here</p>
                  <p className="text-xs mt-1">Maximum size: 5MB</p>
                </div>
              )}
            </div>
          </div>

          <button 
            type="submit" 
            disabled={uploading}
            className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {uploading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <FileText size={20} />
                <span>Submit Payment Report</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeeSubmissionModal;
