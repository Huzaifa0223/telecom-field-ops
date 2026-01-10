import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Save, CheckCircle, AlertCircle } from 'lucide-react';

const Expenses = () => {
  // 1. State for the Form Data
  const [formData, setFormData] = useState({
    siteId: '',
    teamMember: '',
    category: 'FT',
    amount: '',
    description: ''
  });

  // 2. State for the Dropdown (Active Sites)
  const [sites, setSites] = useState([]);
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  // 3. Fetch Active Sites on Load
  useEffect(() => {
    const fetchSites = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/jobs');
        setSites(response.data);
      } catch (error) {
        console.error('Error loading sites:', error);
      }
    };
    fetchSites();
  }, []);

  // 4. Handle Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 5. Submit to Backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      await axios.post('http://localhost:5000/api/expenses', formData);
      setStatus('success');
      // Reset form after success
      setFormData({ ...formData, amount: '', description: '' });
      
      // Hide success message after 3 seconds
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error('Error saving expense:', error);
      setStatus('error');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">💰 Log New Expense</h1>

      <div className="bg-white rounded-lg shadow-lg border border-slate-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Site Selection Dropdown */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Select Site / Job</label>
            <select
              name="siteId"
              value={formData.siteId}
              onChange={handleChange}
              className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 bg-white"
              required
            >
              <option value="">-- Choose Active Site --</option>
              {sites.map((site) => (
                <option key={site._id} value={site.siteId}>
                  {site.siteId} ({site.projectName})
                </option>
              ))}
            </select>
          </div>

          {/* Team Member & Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Team Member</label>
              <input
                type="text"
                name="teamMember"
                value={formData.teamMember}
                onChange={handleChange}
                placeholder="e.g. Hamza Logistic"
                className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="FT">FT (Forward Transport)</option>
                <option value="RT">RT (Reverse Transport)</option>
                <option value="ATW">ATW (Anti-Theft Wall)</option>
                <option value="Fueling">Fueling</option>
                <option value="Refreshment">Refreshment</option>
                <option value="Labor">Labor</option>
                <option value="Toll Tax">Toll Tax</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Amount & Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Amount (PKR)</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0.00"
              className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 text-lg font-bold text-slate-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Description / Remarks</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="e.g. Islamabad to Mardan fuel cost..."
              className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 h-24"
            ></textarea>
          </div>

          {/* Status Messages */}
          {status === 'success' && (
            <div className="p-4 bg-green-50 text-green-700 rounded-md flex items-center">
              <CheckCircle size={20} className="mr-2" /> Expense Saved Successfully!
            </div>
          )}
          {status === 'error' && (
            <div className="p-4 bg-red-50 text-red-700 rounded-md flex items-center">
              <AlertCircle size={20} className="mr-2" /> Error saving data. Check backend.
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors flex justify-center items-center"
          >
            {status === 'loading' ? 'Saving...' : <><Save size={20} className="mr-2" /> Save Expense Record</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Expenses;