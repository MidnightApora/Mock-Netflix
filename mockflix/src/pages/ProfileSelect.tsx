import { motion } from 'framer-motion';
import { FiPlus, FiEdit2 } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import { profiles } from '../data/profiles';
import type { Profile } from '../types';

interface ProfileSelectProps {
  onSelect: () => void;
}

export default function ProfileSelect({ onSelect }: ProfileSelectProps) {
  const { setActiveProfile } = useApp();

  const handleSelect = (profile: Profile) => {
    setActiveProfile(profile);
    onSelect();
  };

  return (
    <div className="min-h-screen bg-netflix-black flex flex-col items-center justify-center">
      {/* Netflix Logo */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute top-8 left-8"
      >
        <span className="text-netflix-red font-black text-3xl tracking-tight" style={{ fontFamily: 'Arial Black, Arial, sans-serif', letterSpacing: '-1px' }}>
          MOCKFLIX
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-white text-4xl md:text-5xl font-medium mb-10">Who's watching?</h1>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-12">
          {profiles.map((profile, i) => (
            <motion.div
              key={profile.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => handleSelect(profile)}
              className="profile-card cursor-pointer group flex flex-col items-center gap-3"
            >
              <div className="relative">
                <div
                  className="profile-border w-28 h-28 md:w-32 md:h-32 rounded overflow-hidden border-2 border-transparent group-hover:border-white transition-all duration-200"
                  style={{ borderColor: 'transparent' }}
                >
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {profile.isKids && (
                  <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                    KIDS
                  </div>
                )}
              </div>
              <span className="text-netflix-lightgray text-sm group-hover:text-white transition-colors">
                {profile.name}
              </span>
            </motion.div>
          ))}

          {/* Add Profile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: profiles.length * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer group flex flex-col items-center gap-3"
          >
            <div className="w-28 h-28 md:w-32 md:h-32 rounded bg-netflix-dark border-2 border-transparent group-hover:border-white flex items-center justify-center transition-all duration-200">
              <FiPlus className="text-netflix-lightgray group-hover:text-white text-4xl transition-colors" />
            </div>
            <span className="text-netflix-lightgray text-sm group-hover:text-white transition-colors">
              Add Profile
            </span>
          </motion.div>
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
          className="border border-netflix-lightgray text-netflix-lightgray px-8 py-2 text-sm tracking-widest uppercase hover:border-white hover:text-white transition-colors flex items-center gap-2 mx-auto"
        >
          <FiEdit2 size={14} />
          Manage Profiles
        </motion.button>
      </motion.div>
    </div>
  );
}
