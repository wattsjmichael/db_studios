import React from 'react';
import DevlogList from '../components/DevlogList';
import './Home.css';

const candidate = process.env.REACT_APP_REDBOX_STEAM_URL || '';
const steamUrl = /^https:\/\/store\.steampowered\.com\/app\/\d+(?:\/[^?#]*)?(?:\?[^#]*)?$/.test(candidate) ? candidate : null;
const itchUrl = 'https://dadbodstudios.itch.io/project-redbox';

export default function Redbox() {
  return (
    <div className="redbox-page">
      <section className="redbox-hero">
        <div className="redbox-grid" aria-hidden="true" />
        <div className="container position-relative">
          <p className="redbox-kicker">A playable demo from Dadbod Studios</p>
          <h1>PROJECT<br /><span>REDBOX</span></h1>
          <p className="redbox-lead">
            Step inside. Learn the rules. Then find a way to break them.
          </p>
          <div className="d-flex flex-wrap gap-3">
            <a className="btn redbox-primary" href="#demo">Play in your browser</a>
            <a className="btn redbox-secondary" href={itchUrl} data-track="game_link_click" data-game="redbox" data-platform="itch">Open on itch.io</a>
          </div>
        </div>
      </section>

      <section className="redbox-section" id="demo">
        <div className="container">
          <div className="redbox-section-heading">
            <p className="redbox-kicker">Project Redbox</p>
            <h2>Play the latest build</h2>
            <p>
              A dark sci-fi action roguelite built around fast combat,
              rare loot, and persistent progression.
            </p>
          </div>
          <div className="game-embed-shell">
            <div className="game-embed-wrap">
              <iframe
                frameBorder="0"
                src="https://itch.io/embed-upload/18347166?color=080b10"
                loading="lazy"
                allowFullScreen
                width="1295"
                height="755"
                title="Play Project Redbox"
              >
                <a href={itchUrl}>Play Project Redbox on itch.io</a>
              </iframe>
            </div>

            <div className="game-guidance">
              <div>
                <p className="redbox-kicker mb-2">Before you play</p>
                <p className="mb-0">Click inside the game before using keyboard controls.</p>
                <p className="mobile-game-note mb-0">
                  For the best experience, open Project Redbox on a larger screen.
                </p>
              </div>
              <div className="game-links">
                <a
                  className="btn site-button-primary itch-cta"
                  data-track="game_link_click" data-game="redbox" data-platform="itch"
                  href={itchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Play on itch.io
                </a>
                {steamUrl && <a className="btn site-button-secondary" href={steamUrl} data-track="game_link_click" data-game="redbox" data-platform="steam">Wishlist on Steam</a>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="redbox-section redbox-section-dark" id="screenshots">
        <div className="container"><div className="redbox-section-heading"><h2>Enter the Wastes.</h2><p>Explore combat zones, gather randomized gear, and build up your Hunter between runs. The current build is a work in progress.</p></div><a href={itchUrl} className="btn redbox-secondary" data-track="game_link_click" data-game="redbox" data-platform="itch">See the game page and media on itch.io</a></div>
      </section>

      <section className="redbox-section" id="devlogs">
        <div className="container">
          <div className="redbox-section-heading">
            <p className="redbox-kicker">Behind the build</p>
            <h2>Development logs</h2>
            <p>Follow the actual development updates on itch.io.</p>
          </div>
          <DevlogList />
        </div>
      </section>

      <section className="wishlist-section"><div className="container text-center"><h2>Follow Project Redbox.</h2><p>Play the demo and follow development on itch.io.</p><a className="btn redbox-primary" href={itchUrl} data-track="game_link_click" data-game="redbox" data-platform="itch">Visit itch.io</a>{steamUrl && <a className="btn redbox-secondary ms-3" href={steamUrl} data-track="game_link_click" data-game="redbox" data-platform="steam">Wishlist on Steam</a>}</div></section>
    </div>
  );
}

