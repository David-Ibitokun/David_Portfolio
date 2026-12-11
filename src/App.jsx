import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import Navbar from './components/navbar.jsx';
import Index from './pages/Index.jsx';
import Footer from './components/footer.jsx';
// import References from './pages/references.jsx';
import CursorGlow from './effects/CursorGlow.jsx';
import PageSkeleton from './components/PageSkeleton.jsx';

const ProjectsOverview = lazy(() =>
  import('./pages/project_page/projects-index.jsx')
);
const ProjectDetail = lazy(() =>
  import('./pages/project_page/project-detail.jsx')
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ScrollToHash() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return undefined;
    const element = document.getElementById(hash.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, [hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen overflow-x-clip bg-background text-on-surface grid-pattern">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-4 focus:left-4 focus:px-4 focus:py-2 focus:bg-primary-container focus:text-on-primary focus:rounded focus:font-medium">
          Skip to main content
        </a>
        <ScrollToTop />
        <ScrollToHash />
        <CursorGlow />
        <Navbar />
        <main id="main-content">
          <Suspense fallback={<PageSkeleton />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/projects" element={<ProjectsOverview />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              {/* <Route path="/references" element={<References />} /> */}
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
