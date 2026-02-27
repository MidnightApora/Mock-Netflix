import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay, FiPlus, FiCheck } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import { movies } from '../data/movies';

export default function SearchOverlay() {
  const { searchQuery, isSearchOpen, setSelectedMovie, addToList, removeFromList, isInMyList } = useApp();

  const results = searchQuery.trim().length > 0
    ? movies.filter(m =>
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.genres.some(g => g.toLowerCase().includes(searchQuery.toLowerCase())) ||
        m.cast.some(c => c.toLowerCase().includes(searchQuery.toLowerCase())) ||
        m.director.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  if (!isSearchOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40 pt-20 px-4 md:px-12 bg-netflix-black/95 overflow-y-auto"
      >
        {searchQuery.trim().length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <p className="text-white text-2xl font-medium mb-2">Search Netflix</p>
            <p className="text-netflix-gray">Find movies, shows, genres, actors and more</p>
          </div>
        ) : results.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64">
            <p className="text-white text-2xl font-medium mb-2">No results for "{searchQuery}"</p>
            <p className="text-netflix-gray">Try a different title, genre, or actor</p>
          </div>
        ) : (
          <div>
            <p className="text-netflix-lightgray text-sm mb-6">
              Showing {results.length} result{results.length !== 1 ? 's' : ''} for "{searchQuery}"
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {results.map((movie, i) => {
                const inList = isInMyList(movie.id);
                return (
                  <motion.div
                    key={movie.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-[#181818] rounded overflow-hidden group cursor-pointer"
                    onClick={() => setSelectedMovie(movie)}
                  >
                    <div className="relative" style={{ aspectRatio: '16/9' }}>
                      <img
                        src={movie.thumbnailUrl}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                        <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                          <FiPlay fill="black" stroke="black" size={20} />
                        </div>
                      </div>
                    </div>
                    <div className="p-2">
                      <p className="text-white text-sm font-medium truncate mb-1">{movie.title}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-green-400 text-xs">{movie.score}%</span>
                          <span className="text-white/50 text-xs">{movie.year}</span>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            inList ? removeFromList(movie.id) : addToList(movie);
                          }}
                          className="w-6 h-6 border border-white/50 rounded-full flex items-center justify-center hover:border-white"
                        >
                          {inList ? <FiCheck size={10} className="text-white" /> : <FiPlus size={10} className="text-white" />}
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {movie.genres.slice(0, 2).map((g, gi) => (
                          <span key={g} className="text-white/40 text-xs">
                            {gi > 0 && '•'} {g}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
