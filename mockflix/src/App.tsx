import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import ProfileSelect from './pages/ProfileSelect';
import Browse from './pages/Browse';
import './index.css';

function AppContent() {
  const { activeProfile } = useApp();

  const handleProfileSelect = () => {
    // Profile has been set via context
  };

  if (!activeProfile) {
    return <ProfileSelect onSelect={handleProfileSelect} />;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="browse"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Browse />
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
