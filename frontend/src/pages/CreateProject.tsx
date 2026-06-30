import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ImagePlus, X, Upload } from 'lucide-react';
import { apiClient } from '../api/client';
import toast from 'react-hot-toast';

export default function CreateProject() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setImages(prev => [...prev, ...selectedFiles]);
      
      const newPreviews = selectedFiles.map(file => URL.createObjectURL(file));
      setPreviews(prev => [...prev, ...newPreviews]);
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || images.length === 0) {
      toast.error('Please provide a title and at least one image.');
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading('Publishing blueprint...');

    try {
      // 1. Create the project
      const projectRes = await apiClient.post('projects/', {
        title,
        description,
      });

      const projectId = projectRes.data.id;

      // 2. Upload images one by one
      for (let i = 0; i < images.length; i++) {
        const formData = new FormData();
        formData.append('project', projectId.toString());
        formData.append('image', images[i]);
        formData.append('image_type', i === 0 ? 'blueprint' : 'other');
        formData.append('order', i.toString());

        await apiClient.post('project-images/', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      toast.success('Blueprint published successfully!', { id: toastId });
      navigate('/');
    } catch (err: any) {
      console.error(err);
      toast.error('Failed to publish blueprint.', { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Create New Blueprint</h1>
        
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-8">
          {/* Left Column: Image Uploader */}
          <div className="w-full md:w-1/2 space-y-4">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="glass-panel w-full aspect-square flex flex-col items-center justify-center cursor-pointer border-2 border-dashed border-[var(--card-border)] hover:border-[var(--foreground)] transition-colors overflow-hidden group"
            >
              {previews.length > 0 ? (
                <div className="relative w-full h-full">
                  <img src={previews[0]} alt="Primary preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white font-medium flex items-center gap-2">
                      <ImagePlus className="w-5 h-5" /> Add More
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-center p-6 opacity-70 group-hover:opacity-100 transition-opacity">
                  <Upload className="w-12 h-12 mx-auto mb-4" />
                  <p className="font-medium text-lg mb-1">Click to upload blueprints</p>
                  <p className="text-sm">High-res PNG, JPG, or PDF (max 20MB)</p>
                </div>
              )}
            </div>
            
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileSelect} 
              className="hidden" 
              multiple 
              accept="image/*" 
            />

            {previews.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {previews.map((preview, idx) => idx > 0 && (
                  <div key={idx} className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 border border-[var(--card-border)]">
                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    <button 
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-1 right-1 bg-black/60 p-1 rounded-full text-white hover:bg-red-500 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Form Fields */}
          <div className="w-full md:w-1/2 space-y-6">
            <div className="glass-panel p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Blueprint Title *</label>
                <input 
                  type="text" 
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-[var(--background)] border border-[var(--card-border)] focus:outline-none focus:border-[var(--foreground)] transition-colors"
                  placeholder="e.g. Minimalist Villa Concept"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-[var(--background)] border border-[var(--card-border)] focus:outline-none focus:border-[var(--foreground)] transition-colors min-h-[160px] resize-y"
                  placeholder="Tell us about the design logic, materials used, or client brief..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Tags (comma separated)</label>
                <input 
                  type="text" 
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-[var(--background)] border border-[var(--card-border)] focus:outline-none focus:border-[var(--foreground)] transition-colors"
                  placeholder="e.g. Modern, Sustainable, Residential"
                />
              </div>

              <div className="pt-4">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-bold transition-transform hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center gap-2"
                  style={{ background: 'var(--foreground)', color: 'var(--background)' }}
                >
                  {isSubmitting ? 'Publishing...' : 'Publish Blueprint'}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
