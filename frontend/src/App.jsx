import { useState, useEffect } from 'react';

import Header from './components/Header';
import Footer from './components/Footer';
import { Home } from './pages/Home'; 
import { usePrices } from './hooks/usePrices'; 

const currentPageToComponent = {
  '/': Home
};

function App() {
  // Initialize prices on app load
  usePrices();
  


  const [currentPage, setCurrentPage] = useState('/');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || '/';
      setCurrentPage(hash);
    };

    // Initial load
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);

    // Cleanup
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (path) => {
    setCurrentPage(path);
    window.location.hash = path;
  };

  const CurrentPageComponent = currentPageToComponent[currentPage] || Home;

  return (
    <div className="min-h-screen bg-blue-800 font-inter text-text-primary">
      <Header onNavigate={handleNavigate} />
      <main className="flex-1  ">
        <CurrentPageComponent onNavigate={handleNavigate} />
      </main>
      <Footer />
    </div>
  );
}

export default App;