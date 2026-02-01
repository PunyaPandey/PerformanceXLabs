import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CustomCursor from './components/CustomCursor';
import MotionControl from './components/MotionControl';

// Lazy load below-the-fold components
const DataSection = lazy(() => import('./components/DataSection'));
const Approach = lazy(() => import('./components/Approach'));
const Services = lazy(() => import('./components/Services'));
const Process = lazy(() => import('./components/Process'));
const Leadership = lazy(() => import('./components/Leadership'));
const Values = lazy(() => import('./components/Values'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
  return (
    <div className="bg-background-light text-text-main font-sans antialiased cursor-none">
      <CustomCursor />
      <MotionControl />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<div className="h-96 w-full bg-background-light" />}>
          <DataSection />
          <Approach />
          <Services />
          <Process />
          <Leadership />
          <Values />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={<div className="h-24 w-full bg-black" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
