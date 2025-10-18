// src/App.jsx
import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

// Import Layout and Loader
// import Layout from './components/Layout';
import Loader from './Loader';;

// --- Lazy-loaded Page Components ---
// This imports the pages only when they are needed.
const Home = lazy(() => import('./pages/Home'));
const AboutPage = lazy(() => import('./pages/About')); // Add this line
const Legacy = lazy(() => import('./pages/Legacy'));
const MilestonesPage = lazy(() => import('./pages/MileStone'));
const FormerPrincipals = lazy(() => import('./pages/FormerPrincipals'));
const WorkshopPage = lazy(() => import('./pages/WorkshopPage'));
const CurtainRaiserPage = lazy(() => import('./pages/CurtainRaiser'));
const GlimpseOfUCEK = lazy(() => import('./pages/GlimpseOfUCEK'));
const Alumnis = lazy(() => import('./pages/Alumnis'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));


function App() {
  return (
    // The Suspense component shows the Loader while a page is being fetched
    <Suspense fallback={<Loader />}>
      <Routes>
        {/* All pages are now wrapped by the Layout component */}
          <Route index element={<Home />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="legacy" element={<Legacy />} />
          <Route path="milestones" element={<MilestonesPage />} />
          <Route path="former-principals" element={<FormerPrincipals />} />
          <Route path="workshop-nep" element={<WorkshopPage />} />
          <Route path='curtain-raiser' element={<CurtainRaiserPage />} />
          <Route path="glimpse-ucek" element={<GlimpseOfUCEK />} />
          <Route path="distinguished-alumni" element={<Alumnis />} />
          <Route path="contact" element={<Contact />} />
          
          {/* This is the route for any page not found */}
          <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default App;