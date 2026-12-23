import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const key = 'dadbod-analytics-consent';
const measurementId = 'G-P255PGESBV';
const containerId = 'GTM-PPRM27CS';
const mode = process.env.REACT_APP_ANALYTICS_MODE === 'gtm' ? 'gtm' : 'ga4';
const production = ['dadbodstudios.com','www.dadbodstudios.com'].includes(window.location.hostname);
function readChoice() { try { return localStorage.getItem(key); } catch { return null; } }
let loaded = false;
let granted = readChoice() === 'yes';

function init() {
  if (!production || !granted || loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  const script = document.createElement('script');
  script.async = true;
  if (mode === 'gtm') {
    window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + containerId;
  } else {
    gtag('js',new Date());
    gtag('config',measurementId,{allow_google_signals:false, allow_ad_personalization_signals:false});
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  }
  document.head.appendChild(script);
}
function eventHandler(e) {
  if (!production || !granted || !loaded) return;
  const target = e.target.closest?.('[data-track]');
  if (!target) return;
  const name = target.dataset.track;
  const params = {platform: target.dataset.platform || 'unknown'};
  if (target.dataset.game) params.game = target.dataset.game;
  if (mode === 'gtm') window.dataLayer.push({event:name,...params});
  else window.gtag('event',name,params);
}
export function Analytics() {
  const [choice,setChoice] = useState(readChoice);
  useEffect(()=>{
    init();
    document.addEventListener('click', eventHandler);
    const sync = () => { setChoice(readChoice()); };
    window.addEventListener('dadbod-consent',sync);
    return ()=>{document.removeEventListener('click',eventHandler);window.removeEventListener('dadbod-consent',sync);};
  },[]);
  if (choice || !production) return null;
  return <aside className="analytics-banner" aria-label="Analytics preferences">
    <strong>Help us improve Dadbod Studios</strong><p>Optional analytics help us see which games and links people use. <Link to="/privacy">Privacy details</Link></p>
    <div className="studio-actions"><button className="studio-button" onClick={()=>choose('yes')}>Allow analytics</button><button className="studio-button outline" onClick={()=>choose('no')}>Decline</button></div>
  </aside>;
}
function choose(value) {
  const wasGranted = granted;
  granted = value === 'yes';
  try {localStorage.setItem(key,value);} catch {}
  if (granted) init();
  else if (wasGranted && loaded) {
    window['ga-disable-'+measurementId] = true;
    window.location.reload();
  }
  window.dispatchEvent(new Event('dadbod-consent'));
}
export function Privacy() {
  const [choice,setChoice] = useState(readChoice);
  useEffect(()=>{const sync=()=>setChoice(readChoice());window.addEventListener('dadbod-consent',sync);return()=>window.removeEventListener('dadbod-consent',sync);},[]);
  return <div className="container privacy-page"><h1>Privacy &amp; analytics</h1><p>This site offers optional Google Analytics to understand website visits and links to our games and social pages. Analytics is not required to play or browse the site.</p><p>If enabled, Google may collect browser and device information, referral information, page visits and interaction events. See <a href="https://policies.google.com/privacy">Google's privacy policy</a>.</p><h2>Your choice</h2><p>{choice==='yes'?'Analytics allowed.':choice==='no'?'Analytics declined.':'No preference saved.'} {!production && 'Analytics is disabled on this preview domain.'}</p><div className="studio-actions"><button className="studio-button" onClick={()=>choose('yes')}>Allow analytics</button><button className="studio-button outline" onClick={()=>choose('no')}>Decline analytics</button></div><h2>Third-party services</h2><p>Our embedded demo and game links use itch.io, and other links may open Meta Horizon, Instagram or Devpost. Those services have their own privacy practices. The contact form uses Formspree to deliver your message. Analytics events do not intentionally include contact-form content.</p><p>Questions? <Link to="/contact">Contact Dadbod Studios.</Link></p></div>;
}

