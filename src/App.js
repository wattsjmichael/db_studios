import React from 'react';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';

import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Redbox from './pages/Redbox';
import { Analytics, Privacy } from './components/Analytics';
import './studio.css';
import Worlds from './pages/Worlds'
import About from './pages/About';
import Games from './pages/Games';
import Minigrants from './pages/Minigrants';
import Contact from './pages/Contact';
import KilnGDD from './pages/KilnGDD';
import ProjectSunderGDD from './pages/SunderGDD';

function RouteEffects() {
  const {pathname, hash} = useLocation();
  React.useEffect(()=>{
    const names = {'/':'Independent games','/redbox':'Project Redbox','/games':'Games','/worlds':'Horizon Worlds','/about':'About','/contact':'Contact','/privacy':'Privacy & analytics','/minigrants':'Minigrants','/gdd/kiln':'KILN','/gdd/sunder':'Project Sunder'};
    document.title = 'Dadbod Studios | '+(names[pathname] || 'Page not found');
    const canonical = document.querySelector('link[rel=canonical]');
    if(canonical) canonical.href = 'https://www.dadbodstudios.com'+pathname;
    if(hash) { const timeout = setTimeout(()=>document.getElementById(hash.slice(1))?.scrollIntoView(),0); return ()=>clearTimeout(timeout); }
    window.scrollTo(0,0);
  },[pathname,hash]);
  return null;
}
function StudioOrLegacy() {
  const {hash,search}=useLocation();
  return ['#demo','#screenshots','#devlogs'].includes(hash) ? <Navigate replace to={'/redbox'+search+hash}/> : <Home/>;
}
function App() {
  return (
    <Router>
      <RouteEffects />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<StudioOrLegacy />} />
          <Route path="/redbox" element={<Redbox />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/KilnGDD" element={<Navigate to="/gdd/kiln" replace/>} />
          <Route path="/worlds" element={<Worlds />} /> 
          <Route path="/games" element={<Games />} />
          <Route path="/about" element={<About />} />
          <Route path="/minigrants" element={<Minigrants />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gdd/kiln" element={<KilnGDD />} />
          <Route path="/gdd/sunder" element={<ProjectSunderGDD />} />
          <Route path="*" element={<div className="container site-page"><h1>Page not found</h1><a href="/">Return to Dadbod Studios</a></div>} />
        </Routes>
      </main>
      <Footer />
      <Analytics />
    </Router>
  );
}

export default App;

