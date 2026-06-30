import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../api/client';
import toast from 'react-hot-toast';
import { CheckCircle, XCircle, Shield, Briefcase } from 'lucide-react';

interface Application {
  id: number;
  user: string;
  portfolio_link: string;
  description: string;
  created_at: string;
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate('/');
      toast.error('Unauthorized access');
      return;
    }
    if (user?.role === 'admin') {
      fetchApplications();
    }
  }, [user, navigate]);

  const fetchApplications = async () => {
    try {
      const res = await apiClient.get('admin/applications/');
      setApplications(res.data);
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (appId: number, action: 'approve_pro' | 'approve_student' | 'reject') => {
    try {
      await apiClient.post('admin/applications/', {
        application_id: appId,
        action
      });
      toast.success(`Application ${action.replace('_', ' ')} successfully`);
      setApplications(applications.filter(app => app.id !== appId));
    } catch (error) {
      toast.error('Failed to process application');
    }
  };

  if (loading) {
    return <div className="p-8">Loading dashboard...</div>;
  }

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <Shield className="w-10 h-10 text-[var(--foreground)]" />
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-semibold border-b border-[var(--card-border)] pb-2">Pending Architect Applications</h2>
        
        {applications.length === 0 ? (
          <p className="text-gray-400">No pending applications.</p>
        ) : (
          <div className="grid gap-6">
            {applications.map(app => (
              <div key={app.id} className="glass-panel p-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="space-y-3 flex-1">
                  <h3 className="text-lg font-bold text-[var(--foreground)]">@{app.user}</h3>
                  <p className="text-sm text-gray-400">Applied on: {new Date(app.created_at).toLocaleDateString()}</p>
                  {app.portfolio_link && (
                    <p className="text-sm mt-2">
                      <span className="font-semibold">Portfolio: </span>
                      <a href={app.portfolio_link} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline break-all">
                        {app.portfolio_link}
                      </a>
                    </p>
                  )}
                  <p className="text-sm mt-2 bg-[var(--background)] p-4 rounded-lg border border-[var(--card-border)]">
                    <span className="font-semibold block mb-2">Pitch / Description: </span>
                    {app.description}
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row md:flex-col gap-3 min-w-[200px]">
                  <button 
                    onClick={() => handleAction(app.id, 'approve_pro')}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-green-500/20 text-green-500 hover:bg-green-500/30 rounded-lg transition-colors font-medium border border-green-500/30 hover:border-green-500/50"
                  >
                    <Briefcase className="w-4 h-4" /> Approve Pro
                  </button>
                  <button 
                    onClick={() => handleAction(app.id, 'approve_student')}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-500/20 text-blue-500 hover:bg-blue-500/30 rounded-lg transition-colors font-medium border border-blue-500/30 hover:border-blue-500/50"
                  >
                    <CheckCircle className="w-4 h-4" /> Approve Student
                  </button>
                  <button 
                    onClick={() => handleAction(app.id, 'reject')}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-red-500/20 text-red-500 hover:bg-red-500/30 rounded-lg transition-colors font-medium border border-red-500/30 hover:border-red-500/50 mt-4"
                  >
                    <XCircle className="w-4 h-4" /> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
