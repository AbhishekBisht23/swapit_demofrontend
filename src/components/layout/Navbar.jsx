import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors duration-200 ${
      isActive ? 'text-forest-700 border-b-2 border-forest-500 pb-0.5' : 'text-forest-500 hover:text-forest-800'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-cream-100/90 backdrop-blur-md border-b border-cream-300">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-forest-700 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-forest-600 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 16V4m0 0L3 8m4-4l4 4"/>
              <path d="M17 8v12m0 0l4-4m-4 4l-4-4"/>
            </svg>
          </div>
          <span className="font-display font-bold text-xl text-forest-900 tracking-tight">SwapIt</span>
        </Link>

        {/* Desktop links */}
        {user && (
          <div className="hidden md:flex items-center gap-7">
            <NavLink to="/browse" className={navClass}>Browse</NavLink>
            <NavLink to="/my-items" className={navClass}>My Items</NavLink>
            <NavLink to="/swaps" className={navClass}>Swaps</NavLink>
          </div>
        )}

        {/* Right side */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {/* Avatar / profile */}
              <div className="hidden md:flex items-center gap-3">
                <Link to="/profile" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-8 h-8 rounded-full object-cover border-2 border-forest-300"
                    onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${user.fullname}&background=437f43&color=fff`; }}
                  />
                  <span className="text-sm font-medium text-forest-700">{user.fullname}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-sm px-3 py-1.5 rounded-lg border border-forest-300 text-forest-600 hover:bg-forest-50 hover:border-forest-500 transition-all"
                >
                  Logout
                </button>
              </div>

              {/* Mobile hamburger */}
              <button
                className="md:hidden p-2 rounded-lg text-forest-700 hover:bg-forest-100"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
                )}
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="text-sm font-medium text-forest-600 hover:text-forest-900 px-3 py-1.5 transition-colors">
                Sign In
              </Link>
              <Link to="/register" className="text-sm font-medium bg-forest-700 text-cream-100 px-4 py-1.5 rounded-lg hover:bg-forest-600 transition-colors shadow-sm">
                Join Free
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && user && (
        <div className="md:hidden bg-cream-100 border-t border-cream-300 px-4 py-3 space-y-2 animate-fade-in">
          <NavLink to="/browse" className="block py-2 text-forest-700 font-medium" onClick={() => setMenuOpen(false)}>Browse Items</NavLink>
          <NavLink to="/my-items" className="block py-2 text-forest-700 font-medium" onClick={() => setMenuOpen(false)}>My Items</NavLink>
          <NavLink to="/swaps" className="block py-2 text-forest-700 font-medium" onClick={() => setMenuOpen(false)}>My Swaps</NavLink>
          <NavLink to="/profile" className="block py-2 text-forest-700 font-medium" onClick={() => setMenuOpen(false)}>Profile</NavLink>
          <button onClick={handleLogout} className="block py-2 text-red-600 font-medium w-full text-left">Logout</button>
        </div>
      )}
    </header>
  );
}
