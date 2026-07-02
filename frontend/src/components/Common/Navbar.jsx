import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Leaf, LogOut, User, Landmark } from 'lucide-react';

export default function Navbar({ user, onLogout, onOpenLogin }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="bg-[#1b5e20] text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-wide hover:opacity-90">
              <Leaf className="h-6 w-6 text-emerald-300 animate-pulse" />
              <span className="font-semibold text-white font-outfit">ReTreevolution</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link to="/" className="hover:text-emerald-200 transition-colors">
              Global Dashboard
            </Link>
            {user && user.role === 'DONOR' && (
              <Link to="/donor-dashboard" className="hover:text-emerald-200 transition-colors flex items-center gap-1.5">
                <Landmark className="h-4 w-4" /> Donor Workspace
              </Link>
            )}
            {user && user.role === 'ORG' && (
              <Link to="/org-dashboard" className="hover:text-emerald-200 transition-colors flex items-center gap-1.5">
                <Landmark className="h-4 w-4" /> Org Workspace
              </Link>
            )}
          </div>

          {/* User Auth Info */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col text-right">
                  <span className="text-xs text-emerald-200 font-medium">Signed in as</span>
                  <span className="text-sm font-semibold truncate max-w-[120px]">{user.name}</span>
                </div>
                <div className="h-8 w-8 rounded-full bg-emerald-700 flex items-center justify-center border border-emerald-500">
                  <User className="h-4 w-4 text-emerald-200" />
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-emerald-800 hover:bg-emerald-950 text-emerald-100 hover:text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all shadow-inner border border-emerald-700"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="bg-white text-[#1b5e20] hover:bg-emerald-100 font-bold px-5 py-2 rounded-lg text-sm shadow-md transition-all duration-300 transform active:scale-95"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
