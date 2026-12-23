import React from 'react';
import { Link } from 'react-router-dom';
export default function About() {
  return <div className="container studio-list-page studio-about"><p className="studio-eyebrow">About the studio</p><h1>Small team.<br/>Big curiosity.</h1><p>Dadbod Studios is an independent game studio creating games with satisfying combat, meaningful progression and a reason to come back for another run.</p><p>From browser-based action RPGs to Meta Horizon experiments, we build, playtest and learn in public.</p><Link className="studio-button" to="/contact">Get in touch</Link></div>;
}
