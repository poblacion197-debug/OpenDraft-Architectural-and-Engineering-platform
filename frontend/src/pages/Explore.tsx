import { useState, useEffect } from 'react';
import { apiClient } from '../api/client';
import ProjectCard from '../components/ProjectCard';

export default function Explore() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExplore = async () => {
      try {
        const res = await apiClient.get('projects/');
        setProjects(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchExplore();
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-6">Explore Blueprints</h1>
      {loading ? (
        <div className="text-center opacity-60 mt-20">Loading explore...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
