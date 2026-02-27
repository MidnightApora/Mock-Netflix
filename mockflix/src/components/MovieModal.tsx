import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiPlay, FiPlus, FiCheck, FiThumbsUp, FiVolumeX, FiVolume2 } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import { movies } from '../data/movies';
import NetflixBadge from './NetflixBadge';

export default function MovieModal() {
  const { selectedMovie, setSelectedMovie, addToList, removeFromList, isInMyList, isMuted, setIsMuted } = useApp();

  useEffect(() => {
    if (selectedMovie) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedMovie]);

  if (!selectedMovie) return null;

  const inList = isInMyList(selectedMovie.id);

  // Similar titles
  const similar = movies
    .filter(m => m.id !== selectedMovie.id && m.genres.some(g => selectedMovie.genres.includes(g)))
    .slice(0, 6);

  const handleClose = () => setSelectedMovie(null);

  return (
    <AnimatePresence>
      {selectedMovie && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[100] modal-backdrop"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed z-[101] top-8 left-1/2 -translate-x-1/2 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#181818] shadow-2xl"
          >
            {/* Video / Hero */}
            <div className="relative" style={{ aspectRatio: '16/9' }}>
              <iframe
                src={`https://www.youtube.com/embed/${selectedMovie.trailerKey}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=1&loop=1&playlist=${selectedMovie.trailerKey}&rel=0&modestbranding=1`}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                style={{ border: 'none' }}
              />
              {/* Gradient overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#181818] to-transparent" />

              {/* Close button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 w-8 h-8 bg-[#181818] rounded-full flex items-center justify-center hover:bg-[#2a2a2a] z-10"
              >
                <FiX className="text-white" size={18} />
              </button>

              {/* Bottom controls overlay */}
              <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between z-10">
                <div>
                  {selectedMovie.isNetflixOriginal && (
                    <div className="flex items-center gap-1 mb-2">
                      <NetflixBadge />
                      <span className="text-white text-xs tracking-widest">ORIGINAL</span>
                    </div>
                  )}
                  <h2 className="text-white text-2xl md:text-3xl font-bold mb-3">{selectedMovie.title}</h2>
                  <div className="flex items-center gap-3">
                    <button className="btn-netflix py-2 px-6">
                      <FiPlay size={16} fill="white" />
                      Play
                    </button>
                    <button
                      onClick={() => inList ? removeFromList(selectedMovie.id) : addToList(selectedMovie)}
                      className="w-9 h-9 border-2 border-white/60 rounded-full flex items-center justify-center hover:border-white"
                    >
                      {inList ? <FiCheck size={16} className="text-white" /> : <FiPlus size={16} className="text-white" />}
                    </button>
                    <button className="w-9 h-9 border-2 border-white/60 rounded-full flex items-center justify-center hover:border-white">
                      <FiThumbsUp size={15} className="text-white" />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="w-9 h-9 border-2 border-white/60 rounded-full flex items-center justify-center hover:border-white mb-1"
                >
                  {isMuted ? <FiVolumeX size={16} className="text-white" /> : <FiVolume2 size={16} className="text-white" />}
                </button>
              </div>
            </div>

            {/* Details */}
            <div className="px-6 pb-8 pt-2">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Left column */}
                <div className="flex-1">
                  {/* Meta row */}
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="text-green-400 font-bold">{selectedMovie.score}% Match</span>
                    {selectedMovie.isNew && <span className="text-green-400 font-bold border border-green-400 text-xs px-1 py-0.5">New</span>}
                    <span className="text-netflix-lightgray">{selectedMovie.year}</span>
                    <span className="border border-white/40 text-white/80 text-xs px-1.5 py-0.5">{selectedMovie.rating}</span>
                    <span className="text-netflix-lightgray">{selectedMovie.duration}</span>
                    {selectedMovie.type === 'show' && selectedMovie.seasons && (
                      <span className="border border-white/40 text-white/80 text-xs px-1.5 py-0.5">HD</span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-white text-sm leading-relaxed">{selectedMovie.description}</p>
                </div>

                {/* Right column */}
                <div className="md:w-56 text-sm space-y-2">
                  <div>
                    <span className="text-netflix-gray">Cast: </span>
                    <span className="text-white">{selectedMovie.cast.slice(0, 3).join(', ')}</span>
                    <span className="text-netflix-gray"> and more</span>
                  </div>
                  <div>
                    <span className="text-netflix-gray">Genres: </span>
                    <span className="text-white">{selectedMovie.genres.join(', ')}</span>
                  </div>
                  <div>
                    <span className="text-netflix-gray">Director: </span>
                    <span className="text-white">{selectedMovie.director}</span>
                  </div>
                  <div>
                    <span className="text-netflix-gray">This show is: </span>
                    <span className="text-white">{selectedMovie.genres.slice(0, 2).join(', ')}</span>
                  </div>
                </div>
              </div>

              {/* More Like This */}
              {similar.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-white text-xl font-semibold mb-4">More Like This</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {similar.map(m => (
                      <motion.div
                        key={m.id}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setSelectedMovie(m)}
                        className="bg-[#2a2a2a] rounded overflow-hidden cursor-pointer group"
                      >
                        <div className="relative" style={{ aspectRatio: '16/9' }}>
                          <img src={m.thumbnailUrl} alt={m.title} className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" />
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
                              <FiPlay fill="black" stroke="black" size={16} />
                            </div>
                          </div>
                        </div>
                        <div className="p-2">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-green-400 text-xs font-bold">{m.score}% Match</span>
                            <span className="border border-white/40 text-white/70 text-xs px-1">{m.rating}</span>
                          </div>
                          <p className="text-white text-xs font-medium truncate">{m.title}</p>
                          <p className="text-white/50 text-xs mt-1 line-clamp-2">{m.description.slice(0, 80)}...</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* About section */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <h3 className="text-white text-xl font-semibold mb-4">About {selectedMovie.title}</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-netflix-gray">Director: </span>
                    <span className="text-white">{selectedMovie.director}</span>
                  </div>
                  <div>
                    <span className="text-netflix-gray">Cast: </span>
                    <span className="text-white">{selectedMovie.cast.join(', ')}</span>
                  </div>
                  <div>
                    <span className="text-netflix-gray">Genres: </span>
                    <span className="text-white">{selectedMovie.genres.join(', ')}</span>
                  </div>
                  <div>
                    <span className="text-netflix-gray">Maturity rating: </span>
                    <span className="border border-white/40 text-white text-xs px-1.5 py-0.5 ml-1">{selectedMovie.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
