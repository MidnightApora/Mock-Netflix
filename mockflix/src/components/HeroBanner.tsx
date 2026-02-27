import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay, FiInfo, FiVolumeX, FiVolume2 } from 'react-icons/fi';
import type { Movie } from '../types';
import { useApp } from '../context/AppContext';
import NetflixBadge from './NetflixBadge';

interface HeroBannerProps {
  movie: Movie;
}

export default function HeroBanner({ movie }: HeroBannerProps) {
  const { setSelectedMovie, isMuted, setIsMuted } = useApp();
  const [showVideo, setShowVideo] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  // Delay video load to let hero image appear first
  useEffect(() => {
    const timer = setTimeout(() => setShowVideo(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleInfo = () => {
    setSelectedMovie(movie);
  };

  return (
    <div className="relative w-full h-[56.25vw] max-h-[95vh] min-h-[480px] overflow-hidden bg-black">
      {/* Background Image (shown before video loads) */}
      <AnimatePresence>
        {(!showVideo || !videoLoaded) && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <img
              src={movie.backdropUrl}
              alt={movie.title}
              className="w-full h-full object-cover object-top"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* YouTube iframe */}
      {showVideo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: videoLoaded ? 1 : 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 w-full h-full"
        >
          <iframe
            src={`https://www.youtube.com/embed/${movie.trailerKey}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=0&loop=1&playlist=${movie.trailerKey}&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&enablejsapi=1`}
            title={`${movie.title} Trailer`}
            className="absolute w-[177.77vh] min-w-full min-h-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            allow="autoplay; encrypted-media"
            onLoad={() => setVideoLoaded(true)}
            style={{ border: 'none' }}
          />
        </motion.div>
      )}

      {/* Gradient Overlays */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 hero-gradient-left" />
      <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent" style={{ background: 'linear-gradient(to top, #141414 0%, transparent 40%)' }} />

      {/* Content */}
      <div className="absolute bottom-[20%] left-4 md:left-12 max-w-md md:max-w-xl z-10">
        {/* Netflix Original Badge */}
        {movie.isNetflixOriginal && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-1 mb-3"
          >
            <NetflixBadge size="md" />
            <span className="text-white text-xs tracking-[0.2em] uppercase font-light">Original</span>
          </motion.div>
        )}

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-white text-4xl md:text-6xl lg:text-7xl font-bold mb-4 drop-shadow-2xl leading-tight"
        >
          {movie.title}
        </motion.h1>

        {/* Meta info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center gap-3 mb-3"
        >
          <span className="text-green-400 font-bold text-sm">{movie.score}% Match</span>
          <span className="text-netflix-lightgray text-sm">{movie.year}</span>
          <span className="border border-netflix-lightgray text-netflix-lightgray text-xs px-1.5 py-0.5 maturity-badge">
            {movie.rating}
          </span>
          <span className="text-netflix-lightgray text-sm">{movie.duration}</span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-white text-sm md:text-base leading-relaxed line-clamp-3 mb-6 drop-shadow"
        >
          {movie.description}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex items-center gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="btn-netflix text-base px-8 py-3"
          >
            <FiPlay size={20} fill="white" />
            Play
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleInfo}
            className="btn-gray text-base px-6 py-3"
          >
            <FiInfo size={20} />
            More Info
          </motion.button>
        </motion.div>
      </div>

      {/* Mute/Unmute + Rating bottom right */}
      <div className="absolute bottom-[20%] right-4 md:right-12 flex items-center gap-4 z-10">
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => setIsMuted(!isMuted)}
          className="w-10 h-10 rounded-full border-2 border-white/60 flex items-center justify-center text-white hover:border-white transition-colors bg-black/30"
        >
          {isMuted ? <FiVolumeX size={18} /> : <FiVolume2 size={18} />}
        </motion.button>
        <div className="border-l-4 border-netflix-lightgray pl-3 py-1">
          <span className="text-netflix-lightgray text-sm">{movie.rating}</span>
        </div>
      </div>
    </div>
  );
}
