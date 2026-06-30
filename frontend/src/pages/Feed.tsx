import ProjectCard from '../components/ProjectCard';

// Dummy data for testing the aesthetic
const dummyProjects = [
  { id: 1, title: 'Modern Glass House', description: 'A sleek, transparent forest retreat.', images: [{ image_url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800' }] },
  { id: 2, title: 'Brutalist Concrete Museum', description: 'Raw concrete meets natural light.', images: [{ image_url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800' }] },
  { id: 3, title: 'Minimalist Loft', description: 'Urban living redefined.', images: [{ image_url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800' }] },
  { id: 4, title: 'Eco Villa', description: 'Sustainable architecture with green roofs.', images: [{ image_url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800' }] },
  { id: 5, title: 'Desert Pavilion', description: 'Merging with the dunes.', images: [{ image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' }] },
  { id: 6, title: 'Urban Skyscraper', description: 'Reaching the clouds in style.', images: [{ image_url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800' }] },
];

export default function Feed() {
  return (
    <div className="w-full max-w-2xl mx-auto py-8">
      <div className="space-y-8">
        {dummyProjects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </div>
  );
}
