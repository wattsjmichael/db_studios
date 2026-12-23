import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <nav className="studio-nav site-nav"><div className="container studio-nav-inner">
    <Link to="/" className="studio-brand" onClick={()=>setOpen(false)}><span className="brand-icon">DB</span><span>DADBOD<strong> STUDIOS</strong></span></Link>
    <button className="studio-menu" aria-expanded={open} aria-controls="studio-navigation" onClick={()=>setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    <div id="studio-navigation" className={'studio-nav-links'+(open?' is-open':'')}>
      {[['/games','Games'],['/worlds','Horizon Worlds'],['/about','About'],['/contact','Contact']].map(([path,label])=><NavLink to={path} key={path} onClick={()=>setOpen(false)}>{label}</NavLink>)}
      <Link to="/redbox#demo" className="studio-button nav-play" onClick={()=>setOpen(false)}>Play Redbox</Link>
    </div>
  </div></nav>;
}
