import { useState, useEffect } from 'react';
import { LogOut, User, Menu, X, UserPlus } from 'lucide-react';
import { Button } from './ui/button';
import CreateUserModal from './CreateUserModal';
// Use the public FinX logo so the same logo is used everywhere (served from /finx-logo.png)
const logoImage = '/finx-logo.png';

export default function Navbar({ onLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userName, setUserName] = useState(localStorage.getItem("userName") || "User");

  useEffect(() => {
    const updateUserName = () => {
      setUserName(localStorage.getItem("userName") || "User");
    };

    window.addEventListener("storage", updateUserName);
    return () => window.removeEventListener("storage", updateUserName);
  }, []);

  return (
    <>
      <nav className="bg-[#1a4d5a] border-b border-[#2a5d6a]/50 sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo and Title Section - Always Visible */}
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-white rounded-lg p-2 shadow-md">
                <img 
                  src={logoImage} 
                  alt="FinX Logo" 
                  className="h-8 w-8 sm:h-10 sm:w-10 object-contain"
                />
              </div>
              <div>
                <h2 className="text-white text-base sm:text-xl">Admin Dashboard</h2>
                <p className="text-white/60 text-xs hidden sm:block">FinX Conclave & Awards 2026</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-4">
              {/* <CreateUserModal /> */}
              
              <div className="flex items-center gap-3 px-5 py-2.5 bg-white/10 rounded-full backdrop-blur-sm border border-white/20 hover:bg-white/15 transition">
                <div className="p-1.5 bg-white/20 rounded-full">
                  <User className="h-4 w-4 text-white" />
                </div>
                <span className="text-white">{userName}</span>
              </div>

              <Button
                onClick={onLogout}
                className="flex items-center gap-2 bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 hover:text-white px-5 py-2.5 rounded-full transition-all"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          ></div>

          {/* Mobile Menu Sidebar */}
          <div className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-[#1a4d5a] z-50 lg:hidden shadow-2xl transform transition-transform duration-300">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="text-white">Menu</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-white hover:bg-white/10 rounded-lg transition"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Menu Content */}
              <div className="flex-1 p-6 space-y-4 overflow-y-auto">
                {/* User Card */}
                <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm">
                  <div className="p-3 bg-white/20 rounded-full">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white/70 text-xs uppercase tracking-wide">Logged in as</p>
                    <p className="text-white">{userName}</p>
                  </div>
                </div>

                {/* Create New User Button */}
                <div onClick={() => setMobileMenuOpen(false)}>
                  {/* <CreateUserModal isMobile={true} /> */}
                </div>

                {/* Logout Button */}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white/10 border-2 border-white/20 text-white hover:bg-white/15 hover:border-white/30 rounded-xl transition-all"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}