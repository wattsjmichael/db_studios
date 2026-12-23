import React from 'react';
import { Link } from 'react-router-dom';
import kilnPreview from '../images/KilnTitle.png';
import sunderPreview from '../images/ProjSunderTitle.png';
import { RedboxCard, HexboundCard } from '../components/ProjectCards';
export default function Games() {
  return <div className="container studio-list-page"><h1>Our games</h1><div className="studio-grid"><RedboxCard/><HexboundCard/></div>
    <section className="studio-projects"><h2>Earlier concepts</h2><p className="studio-muted">Design projects from the studio's archive. Not announced releases.</p><div className="studio-grid">
    {[['KILN',kilnPreview,'A claymation-inspired shooter set in a rogue lab.','/gdd/kiln'],['Project Sunder',sunderPreview,'A dark fantasy RPG exploring grief and memory.','/gdd/sunder']].map(([name,img,desc,path])=><article className="studio-project" key={name}><img className="archive-image" src={img} alt={name+' title artwork'} loading="lazy"/><div className="project-info"><h3>{name}</h3><p>{desc}</p><Link className="project-link" to={path}>View design document →</Link></div></article>)}
    </div></section>
  </div>;
}
