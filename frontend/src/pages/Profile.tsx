import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Grid } from 'lucide-react';
import { apiClient } from '../api/client';
import { useAuth } from '../context/AuthContext';
import ProjectCard from '../components/ProjectCard';

export default function Profile() {
  const { username } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
    fetchProjects();
  }, [username]);

  const fetchProfile = async () => {
    try {
      const res = await apiClient.get(`users/profile/${username}/`);
      setProfileData(res.data);
    } catch (e) {
      console.error("Profile not found", e);
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await apiClient.get(`projects/?search=${username}`);
      const filtered = res.data.filter((p: any) => p.architect_name === username);
      setProjects(filtered);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    if (!profileData) return;
    try {
      const res = await apiClient.post(`follow/${profileData.id}/`);
      setProfileData({ 
        ...profileData, 
        is_following: res.data.status === 'followed',
        follower_count: res.data.status === 'followed' ? profileData.follower_count + 1 : profileData.follower_count - 1
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleMessage = async () => {
    if (!profileData) return;
    try {
      await apiClient.post('conversations/get_or_create_with_user/', { user_id: profileData.id });
      navigate('/messages');
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <div className="text-center mt-20">Loading profile...</div>;
  if (!profileData) return <div className="text-center mt-20">User not found.</div>;

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-6">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-16">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white/20 flex-shrink-0"></div>
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
            <h1 className="text-3xl font-bold">{profileData.username}</h1>
            {user?.username !== username && (
              <div className="flex justify-center gap-2">
                <button 
                  onClick={handleFollow}
                  className={`px-6 py-1.5 rounded-lg font-bold text-sm transition-colors ${profileData.is_following ? 'bg-white/10 hover:bg-white/20' : 'bg-blue-600 hover:bg-blue-700'}`}
                >
                  {profileData.is_following ? 'Unfollow' : 'Follow'}
                </button>
                <button 
                  onClick={handleMessage}
                  className="px-6 py-1.5 rounded-lg font-bold text-sm bg-white/10 hover:bg-white/20 transition-colors"
                >
                  Message
                </button>
              </div>
            )}
          </div>
          
          <div className="flex justify-center md:justify-start gap-6 mb-4">
            <p><span className="font-bold">{profileData.post_count}</span> posts</p>
            <p><span className="font-bold">{profileData.follower_count}</span> followers</p>
            <p><span className="font-bold">{profileData.following_count}</span> following</p>
          </div>
          
          <div className="max-w-md">
            <p className="font-semibold">{profileData.role === 'architect_pro' ? 'Professional Architect' : profileData.role === 'architect_student' ? 'Student Architect' : 'Client'}</p>
            <p className="text-sm opacity-80 mt-1">{profileData.bio || 'Building the future, one blueprint at a time. Welcome to my portfolio.'}</p>
          </div>
        </div>
      </div>

      {/* Profile Tabs */}
      <div className="border-t border-white/10 flex justify-center gap-12 mb-8">
        <button className="flex items-center gap-2 py-4 border-t border-white text-sm font-semibold uppercase tracking-widest">
          <Grid className="w-4 h-4" /> Posts
        </button>
      </div>

      {/* Profile Grid */}
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((p, index) => (
             <ProjectCard key={p.id} project={p} index={index} />
          ))}
        </div>
      ) : (
        <div className="text-center opacity-50 mt-12">
          <p>No posts yet.</p>
        </div>
      )}
    </div>
  );
}
