import React, { useState, useEffect } from 'react';
import { Header, Footer } from './components/Layout';
import { HomePage, JobsPage, EmployerPage, EmployeePage, ImpressumPage } from './pages/MainPages';

// Simple Router implementation since we can't use React Router DOM easily in this file-constraint setup 
// without multi-file complexity, but strict instructions allowed HashRouter.
// However, to keep it completely dependency-free for the output, I'll build a tiny hash router.

const App: React.FC = () => {
  const [route, setRoute] = useState<string>(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#/');
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderPage = () => {
    switch (route) {
      case '#/jobs':
        return <JobsPage />;
      case '#/arbeitgeber':
        return <EmployerPage />;
      case '#/bewerber':
        return <EmployeePage />;
      case '#/impressum':
        return <ImpressumPage />;
      case '#/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-white">
      <Header />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;