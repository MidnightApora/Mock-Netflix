import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import MovieModal from '../components/MovieModal';
import SearchOverlay from '../components/SearchOverlay';
import { useApp } from '../context/AppContext';
import {
  heroMovie,
  trendingMovies,
  netflixOriginals,
  actionMovies,
  scifiMovies,
  crimeMovies,
  dramaMovies,
  top10Movies,
  newMovies,
  movies,
} from '../data/movies';

export default function Browse() {
  const { myList, isSearchOpen } = useApp();

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />

      {/* Search overlay sits on top of everything */}
      <SearchOverlay />

      {!isSearchOpen && (
        <>
          {/* Hero Banner */}
          <HeroBanner movie={heroMovie} />

          {/* Movie Rows */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="relative z-10 -mt-16 pb-16"
          >
            <MovieRow
              title="Top 10 in the World Today"
              movies={top10Movies}
              isTop10
            />
            <MovieRow
              title="Trending Now"
              movies={trendingMovies}
            />
            <MovieRow
              title="Netflix Originals"
              movies={netflixOriginals}
              isNetflixOriginal
            />
            <MovieRow
              title="New Releases"
              movies={newMovies}
            />
            <MovieRow
              title="Action & Adventure"
              movies={actionMovies}
            />
            {myList.length > 0 && (
              <MovieRow
                title="My List"
                movies={myList}
              />
            )}
            <MovieRow
              title="Crime & Thrillers"
              movies={crimeMovies}
            />
            <MovieRow
              title="Sci-Fi & Fantasy"
              movies={scifiMovies}
            />
            <MovieRow
              title="Drama"
              movies={dramaMovies}
            />
            <MovieRow
              title="Continue Watching"
              movies={movies.slice(5, 12)}
            />
          </motion.div>
        </>
      )}

      {/* Movie Modal */}
      <MovieModal />

      {/* Footer */}
      {!isSearchOpen && (
        <footer className="bg-netflix-black px-4 md:px-12 py-8 border-t border-white/10">
          <div className="max-w-5xl mx-auto">
            <p className="text-netflix-gray text-sm mb-4">
              Questions? Call 1-800-555-FLIX
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {[
                'FAQ', 'Help Center', 'Account', 'Media Center',
                'Investor Relations', 'Jobs', 'Ways to Watch', 'Terms of Use',
                'Privacy', 'Cookie Preferences', 'Corporate Information', 'Contact Us',
                'Speed Test', 'Legal Notices', 'Only on Netflix',
              ].map(item => (
                <button key={item} className="text-netflix-gray text-xs hover:underline text-left">
                  {item}
                </button>
              ))}
            </div>
            <select className="bg-transparent border border-netflix-gray text-netflix-gray text-sm px-3 py-1.5 rounded mb-4">
              <option>English</option>
              <option>Español</option>
              <option>Français</option>
            </select>
            <p className="text-netflix-gray text-xs">© 2024 MockFlix — For educational/demo purposes only</p>
          </div>
        </footer>
      )}
    </div>
  );
}
