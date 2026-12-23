import React from 'react';
import { Link } from 'react-router-dom';
export default function Footer() {
  return <footer className="site-footer studio-footer"><div className="container studio-footer-inner">
    <div><Link className="studio-brand" to="/"><span className="brand-icon">DB</span><span>DADBOD<strong> STUDIOS</strong></span></Link><p>© {new Date().getFullYear()} Dadbod Studios</p></div>
    <div className="studio-footer-links"><Link to="/minigrants">Minigrants</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy &amp; analytics</Link><a href="https://www.instagram.com/dadbod_studios" data-track="social_link_click" data-platform="instagram">Instagram</a><a href="https://dadbodstudios.itch.io/" data-track="social_link_click" data-platform="itch">itch.io</a></div>
  </div></footer>;
}
