import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiBell, FiChevronDown, FiX } from 'react-icons/fi';
import { useApp } from '../context/AppContext';

const navLinks = ['Home', 'TV Shows', 'Movies', 'New & Popular', 'My List', 'Browse by Languages'];

export default function Navbar() {
  const { activeProfile, setActiveProfile, isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen);
    if (isSearchOpen) setSearchQuery('');
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-netflix-black' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-12 py-4">
        {/* Left: Logo + Nav Links */}
        <div className="flex items-center gap-6">
          {/* MockFlix Logo */}
          <a href="#" className="flex-shrink-0">
            <span className="text-netflix-red font-black text-xl md:text-2xl tracking-tight" style={{ fontFamily: 'Arial Black, Arial, sans-serif', letterSpacing: '-0.5px' }}>
              MOCKFLIX
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-4">
            {navLinks.map((link, i) => (
              <button
                key={link}
                className={`text-sm transition-colors ${
                  i === 0 ? 'text-white font-medium' : 'text-netflix-lightgray hover:text-white'
                }`}
              >
                {link}
              </button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <div className="lg:hidden relative">
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="flex items-center gap-1 text-white text-sm"
            >
              Browse <FiChevronDown className={`transition-transform ${showMobileMenu ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {showMobileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-8 left-0 bg-black/95 border border-white/20 min-w-48 z-50"
                >
                  {navLinks.map(link => (
                    <button
                      key={link}
                      onClick={() => setShowMobileMenu(false)}
                      className="block w-full text-left px-4 py-3 text-white text-sm hover:bg-white/10 border-b border-white/10 last:border-0"
                    >
                      {link}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Search + Bell + Profile */}
        <div className="flex items-center gap-3 md:gap-5">
          {/* Search */}
          <div className="flex items-center">
            <AnimatePresence mode="wait">
              {isSearchOpen ? (
                <motion.div
                  key="search-input"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: '220px', opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center border border-white bg-black/80 px-2"
                >
                  <FiSearch className="text-white text-sm flex-shrink-0" />
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Titles, people, genres"
                    className="bg-transparent text-white text-sm px-2 py-1 w-full outline-none placeholder-netflix-gray"
                  />
                  <button onClick={handleSearchToggle}>
                    <FiX className="text-white text-sm" />
                  </button>
                </motion.div>
              ) : (
                <motion.button
                  key="search-icon"
                  onClick={handleSearchToggle}
                  whileHover={{ scale: 1.1 }}
                  className="text-white hover:text-netflix-lightgray transition-colors"
                >
                  <FiSearch size={20} />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Bell */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="text-white hover:text-netflix-lightgray transition-colors relative"
          >
            <FiBell size={20} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-netflix-red rounded-full" />
          </motion.button>

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 group"
            >
              <img
                src={activeProfile?.avatarUrl || 'https://i.pravatar.cc/150?img=11'}
                alt={activeProfile?.name || 'Profile'}
                className="w-8 h-8 rounded"
              />
              <FiChevronDown
                className={`text-white transition-transform duration-200 ${showProfileMenu ? 'rotate-180' : ''}`}
                size={14}
              />
            </button>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-12 w-56 bg-black/95 border border-white/20 z-50"
                >
                  {/* Arrow */}
                  <div className="absolute -top-2 right-4 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-white/20" />

                  <div className="py-2">
                    {/* Other profiles */}
                    <div className="px-3 py-1">
                      <p className="text-netflix-gray text-xs mb-2">Switch Profile</p>
                      {[
                        { name: 'Alex', img: 'https://i.pravatar.cc/150?img=11' },
                        { name: 'Jordan', img: 'https://i.pravatar.cc/150?img=5' },
                        { name: 'Sam', img: 'https://i.pravatar.cc/150?img=47' },
                      ].map(p => (
                        <button key={p.name} className="flex items-center gap-3 w-full py-2 hover:bg-white/10 rounded px-1">
                          <img src={p.img} alt={p.name} className="w-7 h-7 rounded" />
                          <span className="text-white text-sm">{p.name}</span>
                        </button>
                      ))}
                    </div>
                    <div className="border-t border-white/10 mt-2 pt-2 px-3">
                      {[
                        'Manage Profiles',
                        'Transfer Profile',
                        'Account',
                        'Help Center',
                      ].map(item => (
                        <button key={item} className="block w-full text-left py-2 text-netflix-lightgray hover:text-white text-sm hover:bg-white/10 px-1 rounded">
                          {item}
                        </button>
                      ))}
                      <button
                        onClick={() => { setActiveProfile(null); setShowProfileMenu(false); }}
                        className="block w-full text-left py-2 text-netflix-lightgray hover:text-white text-sm hover:bg-white/10 px-1 rounded border-t border-white/10 mt-1 pt-3"
                      >
                        Sign out of Netflix
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
