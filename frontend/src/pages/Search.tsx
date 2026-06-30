import { useState, useEffect } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { apiClient } from '../api/client';
import ProjectCard from '../components/ProjectCard';

export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim()) {
        performSearch();
      } else {
        setResults([]);
      }
    }, 300); // debounce 300ms

    return () => clearTimeout(timer);
  }, [query]);

  const performSearch = async () => {
    setLoading(true);
    try {
      const res = await apiClient.get(`projects/?search=${encodeURIComponent(query)}`);
      setResults(res.data);
    } catch (e) {
      console.error("Search failed", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-8 px-4">
      <div className="glass-panel p-4 mb-8 flex items-center gap-3">
        <SearchIcon className="w-6 h-6 opacity-50" />
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search architects, tags, or blueprints..."
          className="w-full bg-transparent border-none outline-none text-lg"
          autoFocus
        />
      </div>
      
      {loading && query ? (
        <div className="text-center opacity-60 mt-20">Searching...</div>
      ) : query && results.length === 0 ? (
        <div className="text-center opacity-60 mt-20">
          <p>No results found for "{query}".</p>
        </div>
      ) : results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      ) : (
        <div className="text-center opacity-60 mt-20">
          <p>Type above to start searching.</p>
        </div>
      )}
    </div>
  );
}
