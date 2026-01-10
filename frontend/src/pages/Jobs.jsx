import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, MapPin, Briefcase } from 'lucide-react';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  
  // Form State
  const [formData, setFormData] = useState({
    siteId: '',
    region: 'North',
    projectName: 'Huawei',
    poAmount: ''
  });

  const [status, setStatus] = useState('idle');

  // Load existing jobs on page load
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/jobs');
      setJobs(res.data);
    } catch (error) {
      console.error("Error fetching jobs", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await axios.post('http://localhost:5000/api/jobs', formData);
      setStatus('success');
      setFormData({ siteId: '', region: 'North', projectName: 'Huawei', poAmount: '' });
      fetchJobs(); // Refresh the list instantly
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* LEFT SIDE: Create New Job Form */}
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow border border-slate-200 sticky top-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
              <Plus size={20} className="mr-2" /> New Site / Project
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Site ID</label>
                <input 
                  type="text" 
                  className="w-full p-2 border rounded mt-1" 
                  placeholder="e.g. 51028-8249..." 
                  value={formData.siteId}
                  onChange={(e) => setFormData({...formData, siteId: e.target.value})}
                  required 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Region</label>
                <select 
                  className="w-full p-2 border rounded mt-1 bg-white"
                  value={formData.region}
                  onChange={(e) => setFormData({...formData, region: e.target.value})}
                >
                  <option>North</option>
                  <option>South</option>
                  <option>Central</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Project Name</label>
                <input 
                  type="text" 
                  className="w-full p-2 border rounded mt-1" 
                  placeholder="e.g. Huawei" 
                  value={formData.projectName}
                  onChange={(e) => setFormData({...formData, projectName: e.target.value})}
                  required 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">PO Amount</label>
                <input 
                  type="number" 
                  className="w-full p-2 border rounded mt-1" 
                  placeholder="15000" 
                  value={formData.poAmount}
                  onChange={(e) => setFormData({...formData, poAmount: e.target.value})}
                  required 
                />
              </div>

              <button type="submit" className="w-full bg-slate-900 text-white py-2 rounded hover:bg-slate-800 transition-colors">
                {status === 'loading' ? 'Saving...' : 'Create Job'}
              </button>

              {status === 'success' && <p className="text-green-600 text-sm text-center">Job Created!</p>}
            </form>
          </div>
        </div>

        {/* RIGHT SIDE: List of Active Jobs */}
        <div className="md:col-span-2">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Active Sites Directory</h2>
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job._id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex justify-between items-center hover:shadow-md transition-shadow">
                <div>
                  <h3 className="font-bold text-lg text-slate-800 flex items-center">
                    <MapPin size={16} className="mr-2 text-blue-500" /> {job.siteId}
                  </h3>
                  <p className="text-sm text-slate-500 flex items-center mt-1">
                    <Briefcase size={14} className="mr-2" /> {job.projectName} • {job.region}
                  </p>
                </div>
                <div className="text-right">
                  <span className="block text-xl font-bold text-green-600">
                    {job.poAmount.toLocaleString()} <span className="text-xs text-gray-400">PKR</span>
                  </span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Jobs;