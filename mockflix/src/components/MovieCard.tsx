import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay, FiPlus, FiCheck, FiChevronDown, FiThumbsUp, FiThumbsDown } from 'react-icons/fi';
import type { Movie } from '../types';
import { useApp } from '../context/AppContext';

interface MovieCardProps {
  movie: Movie;
  rank?: number; // for Top 10
}

export default function MovieCard({ movie, rank }: MovieCardProps) {
  const { setSelectedMovie, addToList, removeFromList, isInMyList } = useApp();
  const [hovered, setHovered] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inList = isInMyList(movie.id);

  const handleMouseEnter = () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    hoverTimer.current = setTimeout(() => {
      setHovered(true);
      // Show video preview after expanded card appears
      setTimeout(() => setShowPreview(true), 500);
    }, 400);
  };

  const handleMouseLeave = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    leaveTimer.current = setTimeout(() => {
      setHovered(false);
      setShowPreview(false);
    }, 300);
  };

  const handleListToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inList) removeFromList(movie.id);
    else addToList(movie);
  };

  const handleInfo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedMovie(movie);
  };

  return (
    <div
      className="relative flex-shrink-0"
      style={{ width: rank !== undefined ? '180px' : '180px' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Top 10 Number */}
      {rank !== undefined && (
        <div className="absolute -left-8 bottom-0 z-10 select-none pointer-events-none" style={{ lineHeight: 1 }}>
          <span
            className="font-black"
            style={{
              fontSize: '8rem',
              WebkitTextStroke: '2px #fff',
              color: 'transparent',
              fontFamily: 'Arial Black, Arial, sans-serif',
              display: 'block',
              lineHeight: 0.9,
            }}
          >
            {rank}
          </span>
        </div>
      )}

      {/* Thumbnail */}
      <motion.div
        className="relative w-full rounded overflow-hidden cursor-pointer"
        style={{ aspectRatio: rank !== undefined ? '2/3' : '16/9' }}
        animate={hovered ? { scale: 1 } : { scale: 1 }}
      >
        <img
          src={rank !== undefined ? movie.posterUrl : movie.thumbnailUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>

      {/* Hover Card */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 5 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute z-50 rounded-md overflow-hidden shadow-2xl"
            style={{
              width: '280px',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              transformOrigin: 'center center',
              background: '#181818',
            }}
            onMouseEnter={() => {
              if (leaveTimer.current) clearTimeout(leaveTimer.current);
            }}
            onMouseLeave={handleMouseLeave}
          >
            {/* Preview video / thumbnail */}
            <div className="relative" style={{ aspectRatio: '16/9' }}>
              {showPreview ? (
                <iframe
                  src={`https://www.youtube.com/embed/${movie.trailerKey}?autoplay=1&mute=1&controls=0&loop=1&playlist=${movie.trailerKey}&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1`}
                  className="absolute inset-0 w-full h-full"
                  allow="autoplay"
                  style={{ border: 'none', pointerEvents: 'none' }}
                />
              ) : (
                <img
                  src={movie.backdropUrl || movie.thumbnailUrl}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              )}
              {/* Gradient at bottom of preview */}
              <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#181818]" />
            </div>

            {/* Card body */}
            <div className="p-3">
              {/* Action buttons */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {/* Play */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center"
                  >
                    <FiPlay size={14} fill="black" stroke="black" />
                  </motion.button>
                  {/* Add/Remove from list */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleListToggle}
                    className="w-8 h-8 border-2 border-white/60 rounded-full flex items-center justify-center hover:border-white"
                  >
                    {inList
                      ? <FiCheck size={14} className="text-white" />
                      : <FiPlus size={14} className="text-white" />
                    }
                  </motion.button>
                  {/* Thumbs up */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    className="w-8 h-8 border-2 border-white/60 rounded-full flex items-center justify-center hover:border-white"
                  >
                    <FiThumbsUp size={13} className="text-white" />
                  </motion.button>
                  {/* Thumbs down */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    className="w-8 h-8 border-2 border-white/60 rounded-full flex items-center justify-center hover:border-white"
                  >
                    <FiThumbsDown size={13} className="text-white" />
                  </motion.button>
                </div>
                {/* More info */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={handleInfo}
                  className="w-8 h-8 border-2 border-white/60 rounded-full flex items-center justify-center hover:border-white"
                >
                  <FiChevronDown size={14} className="text-white" />
                </motion.button>
              </div>

              {/* Title */}
              <p className="text-white font-semibold text-sm mb-1.5 truncate">{movie.title}</p>

              {/* Meta */}
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-green-400 text-xs font-bold">{movie.score}% Match</span>
                {movie.isNew && (
                  <span className="text-green-400 text-xs font-bold border border-green-400 px-1">New</span>
                )}
                <span className="border border-white/40 text-white/80 text-xs px-1">{movie.rating}</span>
                <span className="text-white/60 text-xs">{movie.duration}</span>
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-1">
                {movie.genres.slice(0, 3).map((g, i) => (
                  <span key={g} className="text-white/60 text-xs">
                    {i > 0 && <span className="mx-1 text-white/30">•</span>}
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
