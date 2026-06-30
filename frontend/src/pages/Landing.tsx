import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layers, Users, Zap, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';

const features = [
  {
    icon: <Layers className="w-8 h-8 mb-4 text-blue-500" />,
    title: 'Showcase Blueprints',
    description: 'Upload high-resolution floor plans, 3D renders, and CAD files in a beautiful portfolio format.'
  },
  {
    icon: <Users className="w-8 h-8 mb-4 text-purple-500" />,
    title: 'Connect with Clients',
    description: 'Direct messaging and inquiry systems make it easy to turn inspiration into paid projects.'
  },
  {
    icon: <Zap className="w-8 h-8 mb-4 text-orange-500" />,
    title: 'Instant Inspiration',
    description: 'A dynamic feed that learns your aesthetic preferences and suggests cutting-edge designs.'
  }
];

export default function Landing() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-24 pb-0 relative">
        {/* Hero Section */}
        <section className="px-6 lg:px-12 max-w-7xl mx-auto mb-24 mt-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full glass-panel text-sm font-medium border-white/20">
              Welcome to the future of architecture
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-clip-text text-transparent tracking-tight" style={{ backgroundImage: 'linear-gradient(to right, var(--text-gradient-start), var(--text-gradient-end))' }}>
              Discover Architectural <br className="hidden md:block"/> Excellence
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl mb-10" style={{ color: 'var(--text-gradient-end)' }}>
              Explore stunning blueprints, 3D renders, and floor plans from top professionals and rising students around the world.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/register" className="px-8 py-3 rounded-full font-semibold transition-transform hover:scale-105 flex items-center gap-2" style={{ background: 'var(--foreground)', color: 'var(--background)' }}>
                Start Exploring <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="py-24 relative" style={{ background: 'var(--card-bg)' }}>
          <div className="px-6 lg:px-12 max-w-7xl mx-auto relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Built for Creators & Clients</h2>
              <p className="max-w-xl mx-auto" style={{ color: 'var(--text-gradient-end)' }}>
                Everything you need to showcase your vision and get hired.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="glass-panel p-8 text-center flex flex-col items-center hover:-translate-y-2 transition-transform duration-300"
                >
                  {feat.icon}
                  <h3 className="text-xl font-semibold mb-3">{feat.title}</h3>
                  <p className="text-sm opacity-80">{feat.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6 lg:px-12 text-center relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto glass-panel p-12 relative z-10 border-white/20"
          >
            <h2 className="text-4xl font-bold mb-6">Ready to shape the skyline?</h2>
            <p className="text-lg mb-8 opacity-80">Join thousands of architects and clients building the future together.</p>
            <Link to="/register" className="px-8 py-4 rounded-full font-bold text-lg transition-transform hover:scale-105 inline-block shadow-lg" style={{ background: 'var(--foreground)', color: 'var(--background)' }}>
              Create Your Portfolio
            </Link>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t text-center opacity-60 text-sm" style={{ borderColor: 'var(--card-border)' }}>
          <p>&copy; {new Date().getFullYear()} OpenDraft. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}
