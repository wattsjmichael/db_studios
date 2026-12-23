import React from 'react';
import { Link } from 'react-router-dom';

export const itchUrl = 'https://dadbodstudios.itch.io/project-redbox';
export const hexboundUrl = 'https://devpost.com/software/hexbound';

export function RedboxCard() {
  return <article className="studio-project">
    <Link to="/redbox" className="project-art redbox-art" aria-label="Explore Project Redbox"><div className="project-art-grid"/><span>PROJECT<br/><strong>REDBOX</strong></span></Link>
    <div className="project-info"><p className="studio-eyebrow">PC / browser · Playable demo</p><h3>Project Redbox</h3><p>Drop into hostile territory, hunt for rare gear and return stronger. A dark sci-fi action RPG.</p><Link className="project-link" to="/redbox">Explore &amp; play →</Link></div>
  </article>;
}
export function HexboundCard() {
  return <article className="studio-project">
    <a href={hexboundUrl} data-track="game_link_click" data-game="hexbound" data-platform="devpost" className="project-art hexbound-art" aria-label="View Hexbound on Devpost"><div className="hex-rune" aria-hidden="true">✦</div><span>HEXBOUND</span></a>
    <div className="project-info"><p className="studio-eyebrow hex-status">Meta Horizon · Competition project</p><h3>HEXBOUND</h3><p>Match tiles, cast magic and outplay enemies on a shared battlefield. A dark fantasy puzzle RPG.</p><a className="project-link" href={hexboundUrl} data-track="game_link_click" data-game="hexbound" data-platform="devpost">View project →</a></div>
  </article>;
}

