import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TrendingUp, TrendingDown, DollarSign, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Fetch data from your Backend when page loads
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/jobs');
        setJobs(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading Data...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">📊 Financial Overview</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <div className="flex items-center text-green-600 mb-2">
            <TrendingUp size={20} className="mr-2" />
            <h3 className="font-semibold">Total Revenue (PO)</h3>
          </div>
          <p className="text-3xl font-bold text-slate-800">
            {jobs.reduce((acc, job) => acc + (job.poAmount || 0), 0).toLocaleString()} PKR
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <div className="flex items-center text-red-500 mb-2">
            <TrendingDown size={20} className="mr-2" />
            <h3 className="font-semibold">Total Expenses</h3>
          </div>
          {/* We will calculate real total expenses later, placeholder for now */}
          <p className="text-3xl font-bold text-slate-800">
             {/* Simple logic to sum expenses if they exist */}
             0 PKR
          </p>
        </div>

        <div className="bg-blue-600 p-6 rounded-lg shadow-sm text-white">
          <div className="flex items-center mb-2">
            <DollarSign size={20} className="mr-2" />
            <h3 className="font-semibold">Net Profit</h3>
          </div>
          <p className="text-3xl font-bold">Calculating...</p>
        </div>
      </div>

      {/* The Main Table (Replaces your Excel) */}
      <div className="bg-white rounded-lg shadow border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
          <h3 className="font-bold text-slate-700">Active Sites & Jobs</h3>
          <span className="text-sm text-slate-500">{jobs.length} Active Records</span>
        </div>
        
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-500 text-sm border-b border-slate-100">
              <th className="p-4 font-medium">Site ID</th>
              <th className="p-4 font-medium">Project</th>
              <th className="p-4 font-medium">Region</th>
              <th className="p-4 font-medium text-right">PO Amount</th>
              <th className="p-4 font-medium text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job._id} className="border-b border-slate-50 hover:bg-slate-50">
                <td className="p-4 font-medium text-slate-800">{job.siteId}</td>
                <td className="p-4 text-slate-600">{job.projectName}</td>
                <td className="p-4 text-slate-600">{job.region}</td>
                <td className="p-4 text-right font-bold text-green-600">
                  {job.poAmount?.toLocaleString()}
                </td>
                <td className="p-4 text-center">
                  <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                    {job.isdpStatus || 'Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;