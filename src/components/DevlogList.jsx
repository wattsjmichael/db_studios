import React from 'react';
const posts = [['Day 3','1607431/day-3'],['Day 2','1589388/day-2'],['Day 1','1587481/day-1']];
export default function DevlogList() {
  return <div className="row g-4">{posts.map(([title,slug]) => <div className="col-md-4" key={slug}><article className="redbox-card h-100"><h3>{title}</h3><a className="redbox-text-link" href={'https://dadbodstudios.itch.io/project-redbox/devlog/'+slug} data-track="game_link_click" data-game="redbox" data-platform="itch">Read development log →</a></article></div>)}</div>;
}
