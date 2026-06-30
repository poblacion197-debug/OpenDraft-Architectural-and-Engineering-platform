import { Heart } from 'lucide-react';

export default function Notifications() {
  return (
    <div className="w-full max-w-2xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-6">Notifications</h1>
      
      <div className="glass-panel p-12 flex flex-col items-center justify-center text-center mt-12">
        <div className="w-16 h-16 rounded-full border-2 border-white/20 flex items-center justify-center mb-4">
          <Heart className="w-8 h-8 opacity-50" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Activity On Your Blueprints</h2>
        <p className="opacity-60 max-w-sm">
          When someone likes or comments on one of your blueprints, you'll see it here.
        </p>
      </div>
    </div>
  );
}
