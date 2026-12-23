import React from 'react';
import { Link } from 'react-router-dom';
import { RedboxCard, HexboundCard } from '../components/ProjectCards';

export default function Home() {
  return <div className="studio-page">
    <section className="studio-hero container">
      <div className="studio-hero-copy">
        <p className="studio-eyebrow">Independent game studio · Pacific Northwest</p>
        <h1>Big worlds.<br/>Small studio.</h1>
        <p>We make the games we want to play. Dark sci-fi action, fantasy strategy, and the thrill of one more run.</p>
        <div className="studio-actions"><Link className="studio-button" to="/redbox#demo">Play Project Redbox <span aria-hidden="true">↗</span></Link><Link className="studio-button outline" to="/games">Explore our games</Link></div>
      </div>
      <div className="studio-mark" aria-hidden="true"><div className="mark-orbit"></div><div className="mark-box"><i></i><b>DB</b><span>STUDIOS</span></div></div>
    </section>
    <section className="container studio-projects">
      <div className="studio-section-heading"><h2>Our games</h2><Link to="/games">See all projects →</Link></div>
      <div className="studio-grid"><RedboxCard/><HexboundCard/></div>
    </section>
    <section className="container studio-community">
      <div><h2>Follow the build.</h2><p>Development updates, gameplay clips, and new experiments from Dadbod Studios.</p></div>
      <div className="studio-actions">
        <a className="studio-button" href="https://www.instagram.com/dadbod_studios" data-track="social_link_click" data-platform="instagram">Instagram ↗</a>
        <a className="studio-button outline" href="https://dadbodstudios.itch.io/" data-track="social_link_click" data-platform="itch">itch.io ↗</a>
      </div>
    </section>
  </div>;
}

