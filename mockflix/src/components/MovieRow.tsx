import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import type { Movie } from '../types';
import MovieCard from './MovieCard';
import NetflixBadge from './NetflixBadge';

interface MovieRowProps {
  title: string;
  movies: Movie[];
  isTop10?: boolean;
  isNetflixOriginal?: boolean;
}

export default function MovieRow({ title, movies, isTop10, isNetflixOriginal }: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction: 'left' | 'right') => {
    if (!rowRef.current) return;
    const scrollAmount = rowRef.current.clientWidth * 0.8;
    rowRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const handleScroll = () => {
    if (!rowRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
    setShowLeftArrow(scrollLeft > 0);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
  };

  if (movies.length === 0) return null;

  return (
    <div className="relative mb-8 group/row">
      {/* Row title */}
      <div className="flex items-center gap-3 px-4 md:px-12 mb-3">
        <h2 className="text-white font-semibold text-lg md:text-xl hover:text-netflix-lightgray cursor-pointer transition-colors">
          {title}
        </h2>
        {isNetflixOriginal && (
          <div className="flex items-center gap-1">
            <NetflixBadge />
          </div>
        )}
      </div>

      {/* Scroll container */}
      <div className="relative overflow-visible">
        {/* Left arrow */}
        {showLeftArrow && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-20 w-10 md:w-14 bg-gradient-to-r from-black/80 to-transparent flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity"
          >
            <div className="bg-black/50 rounded-full p-1.5">
              <FiChevronLeft className="text-white" size={22} />
            </div>
          </motion.button>
        )}

        {/* Right arrow */}
        {showRightArrow && (
          <motion.button
            onClick={() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-20 w-10 md:w-14 bg-gradient-to-l from-black/80 to-transparent flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity"
          >
            <div className="bg-black/50 rounded-full p-1.5">
              <FiChevronRight className="text-white" size={22} />
            </div>
          </motion.button>
        )}

        {/* Scrollable row */}
        <div
          ref={rowRef}
          onScroll={handleScroll}
          className="flex gap-2 overflow-x-auto row-scroll px-4 md:px-12 py-2"
          style={{ paddingBottom: '2rem' }} // extra space for hover cards
        >
          {movies.map((movie, index) => (
            <div
              key={movie.id}
              className="flex-shrink-0"
              style={{ 
                marginLeft: isTop10 && index === 0 ? '2rem' : undefined,
                paddingLeft: isTop10 ? '2rem' : undefined,
              }}
            >
              <MovieCard
                movie={movie}
                rank={isTop10 ? index + 1 : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
