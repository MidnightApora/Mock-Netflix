import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { Movie, Profile } from '../types';

interface AppContextType {
  activeProfile: Profile | null;
  setActiveProfile: (profile: Profile | null) => void;
  selectedMovie: Movie | null;
  setSelectedMovie: (movie: Movie | null) => void;
  myList: Movie[];
  addToList: (movie: Movie) => void;
  removeFromList: (movieId: number) => void;
  isInMyList: (movieId: number) => boolean;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeProfile, setActiveProfile] = useState<Profile | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [myList, setMyList] = useState<Movie[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMuted, setIsMuted] = useState(true);

  const addToList = (movie: Movie) => {
    setMyList(prev => {
      if (prev.find(m => m.id === movie.id)) return prev;
      return [...prev, movie];
    });
  };

  const removeFromList = (movieId: number) => {
    setMyList(prev => prev.filter(m => m.id !== movieId));
  };

  const isInMyList = (movieId: number) => {
    return myList.some(m => m.id === movieId);
  };

  return (
    <AppContext.Provider value={{
      activeProfile,
      setActiveProfile,
      selectedMovie,
      setSelectedMovie,
      myList,
      addToList,
      removeFromList,
      isInMyList,
      isSearchOpen,
      setIsSearchOpen,
      searchQuery,
      setSearchQuery,
      isMuted,
      setIsMuted,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
