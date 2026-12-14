import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import Navbar from './components/navbar.jsx';
import Index from './pages/Index.jsx';
import Footer from './components/footer.jsx';
// import References from './pages/references.jsx';
import CursorGlow from './effects/CursorGlow.jsx';
import PageSkeleton from './components/PageSkeleton.jsx';

const projectSeo = {
  1: {
    title: 'LeetXender Platform',
    description: 'Explore how I modernized LeetXender support dashboards, ticketing, chat, and communication workflows with Django and JavaScript.'
  },
  2: {
    title: 'Smmleet',
    description: 'See how I built SMS activation workflows, REST APIs, and service-management tools for Smmleet with Django.'
  },
  3: {
    title: 'AI Crop-Climate Prediction',
    description: 'Explore an interpretable machine-learning project predicting crop outcomes from climate data across Nigerian regions.'
  },
  4: {
    title: 'NextStep Navigator',
    description: 'Discover an AI-powered career guidance platform built with React and Django, featuring recommendations and skills roadmaps.'
  },
  5: {
    title: 'Fan Hub Plus',
    description: 'Explore Fan Hub Plus, a full-stack fandom archive with moderated character collections and an AI-powered lore assistant.'
  },
  6: {
    title: 'RouteX',
    description: 'Explore RouteX, a full-stack and mobile platform for hazard reporting, route navigation, and community safety.'
  }
};

function SeoMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const projectId = pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];
    const project = projectSeo[projectId];
    const isProjectsPage = /^\/projects\/?$/.test(pathname);
    const title = project
      ? `${project.title} | Ibitokun David`
      : isProjectsPage
        ? 'Projects | Ibitokun David'
        : 'Ibitokun David | Backend-Focused Web Developer';
    const description = project?.description
      ?? (isProjectsPage
        ? 'Browse full-stack web development and machine-learning projects by Ibitokun David, built with Django, React, and Python.'
        : 'Ibitokun David is a backend-focused web developer building full-stack applications with Django, React, and Python. Explore selected projects and get in touch.');
    const canonicalPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = `https://www.davidibitokun.me${canonicalPath}`;
    const robots = projectId && !project ? 'noindex, follow' : 'index, follow';

    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[name="robots"]')?.setAttribute('content', robots);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);
  }, [pathname]);

  return null;
}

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
        <SeoMetadata />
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
