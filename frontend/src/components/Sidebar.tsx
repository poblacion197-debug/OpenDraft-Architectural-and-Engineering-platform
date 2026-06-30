import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Compass, Send, Heart, PlusSquare, Settings, User, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { user } = useAuth();
  const location = useLocation();
  
  const isArchitect = user?.role === 'architect_pro' || user?.role === 'architect_student';

  const NavItem = ({ to, icon: Icon, label, isActive, badge, isHovered }: { to: string, icon: any, label: string, isActive?: boolean, badge?: number, isHovered?: boolean }) => (
    <Link to={to} className={`flex items-center xl:gap-4 justify-center xl:justify-start p-3 xl:px-3 xl:py-3 rounded-lg transition-colors group ${isHovered ? 'bg-[var(--card-bg)]' : 'hover:bg-[var(--card-bg)]'}`}>
      <div className="relative flex-shrink-0">
        <Icon className={`w-[26px] h-[26px] transition-transform group-hover:scale-105 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
        {badge && badge > 0 && (
          <div className="absolute -top-2 -right-2 xl:-right-7 bg-[#ff3040] text-white text-[10px] xl:text-[12px] font-bold px-1.5 xl:px-2 py-0.5 rounded-lg flex items-center gap-1 shadow-sm leading-none">
            <User className="hidden xl:block w-3 h-3 fill-white stroke-white" /> {badge}
          </div>
        )}
      </div>
      <span className={`hidden xl:block text-[16px] tracking-wide ${isActive ? 'font-bold' : 'font-normal'}`}>{label}</span>
    </Link>
  );

  return (
    <div className="fixed bottom-0 left-0 w-full h-14 bg-[var(--background)] border-t border-[var(--card-border)] flex flex-row items-center justify-around z-50 
                    md:top-0 md:h-screen md:w-[72px] xl:w-64 md:border-r md:border-t-0 md:flex-col md:justify-between md:px-3 md:py-6">
      
      {/* Top Logo - Hidden on mobile */}
      <div className="hidden md:flex flex-col">
        <Link to="/" className="flex items-center justify-center xl:justify-start gap-4 mb-8 xl:px-3 pt-2 text-[var(--foreground)] hover:opacity-80 transition-opacity w-full">
          <Compass className="w-8 h-8 flex-shrink-0" />
          <span className="text-2xl font-bold tracking-tight hidden xl:block">OpenDraft</span>
        </Link>
        
        <nav className="space-y-1 flex flex-col">
          <NavItem to="/" icon={Home} label="Home" isActive={location.pathname === '/'} />
          <NavItem to="/messages" icon={Send} label="Messages" isActive={location.pathname.startsWith('/messages')} />
          <NavItem to="/search" icon={Search} label="Search" isActive={location.pathname === '/search'} />
          <NavItem to="/explore" icon={Compass} label="Explore" isActive={location.pathname === '/explore'} />
          <NavItem to="/notifications" icon={Heart} label="Notifications" isActive={location.pathname === '/notifications'} />
          
          {user?.role !== 'client' && (
            <NavItem to="/create" icon={PlusSquare} label="Create" isActive={location.pathname === '/create'} />
          )}
          {user?.role === 'admin' && (
            <NavItem to="/admin-dashboard" icon={Shield} label="Admin" isActive={location.pathname === '/admin-dashboard'} />
          )}
          
          <Link to={`/profile/${user?.username}`} className="hidden md:flex items-center xl:gap-4 justify-center xl:justify-start p-3 xl:px-3 xl:py-3 rounded-lg hover:bg-[var(--card-bg)] transition-colors group mt-2">
            <div className={`w-[26px] h-[26px] flex-shrink-0 rounded-full overflow-hidden flex items-center justify-center ${location.pathname.startsWith('/profile') ? 'border-[2px] border-[var(--foreground)]' : 'border border-[var(--card-border)]'}`}>
               {user?.profile_picture_url ? (
                  <img src={user.profile_picture_url} alt="profile" className="w-full h-full object-cover" />
               ) : (
                  <div className="w-full h-full bg-[var(--card-bg)] flex items-center justify-center">
                    <User className="w-4 h-4 opacity-50" />
                  </div>
               )}
            </div>
            <span className={`hidden xl:block text-[16px] tracking-wide ${location.pathname.startsWith('/profile') ? 'font-bold' : 'font-normal'}`}>Profile</span>
          </Link>
        </nav>
      </div>

      {/* Mobile Navigation (flex-row) */}
      <div className="md:hidden flex flex-row items-center justify-around w-full px-2 h-full text-[var(--foreground)]">
        <Link to="/"><Home className={`w-7 h-7 ${location.pathname === '/' ? 'stroke-[2.5px]' : 'stroke-2'}`} /></Link>
        <Link to="/search"><Search className={`w-7 h-7 ${location.pathname === '/search' ? 'stroke-[2.5px]' : 'stroke-2'}`} /></Link>
        {isArchitect && <Link to="/create"><PlusSquare className={`w-7 h-7 ${location.pathname === '/create' ? 'stroke-[2.5px]' : 'stroke-2'}`} /></Link>}
        <Link to="/messages"><Send className={`w-7 h-7 ${location.pathname.startsWith('/messages') ? 'stroke-[2.5px]' : 'stroke-2'}`} /></Link>
        <Link to={`/profile/${user?.username}`}>
          <div className={`w-7 h-7 rounded-full overflow-hidden flex items-center justify-center ${location.pathname.startsWith('/profile') ? 'border-[2px] border-[var(--foreground)]' : 'border border-[var(--card-border)]'}`}>
             {user?.profile_picture_url ? (
                <img src={user.profile_picture_url} alt="profile" className="w-full h-full object-cover" />
             ) : (
                <div className="w-full h-full bg-[var(--card-bg)] flex items-center justify-center">
                  <User className="w-4 h-4 opacity-50" />
                </div>
             )}
          </div>
        </Link>
      </div>

      {/* Bottom Settings - Hidden on mobile */}
      <div className="hidden md:flex space-y-1 mb-2">
        <Link to="/settings" className="w-full flex items-center xl:gap-4 justify-center xl:justify-start p-3 xl:px-3 xl:py-3 rounded-lg hover:bg-[var(--card-bg)] transition-colors group">
          <Settings className="w-[26px] h-[26px] flex-shrink-0 transition-transform group-hover:scale-105" />
          <span className="hidden xl:block text-[16px] tracking-wide font-normal">Settings</span>
        </Link>
      </div>
    </div>
  );
}
