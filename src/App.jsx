import React, { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Coffee, Instagram, MapPin, Menu, X, Clock3, Leaf, Heart } from 'lucide-react';

const menu = [
  { name: 'Honey Oat Latte', note: 'Double espresso · oat milk · local honey', price: '$5.80', tag: 'HOUSE FAVORITE' },
  { name: 'Maple Sea Salt Cold Brew', note: '18-hour steep · maple · a little sea salt', price: '$5.50', tag: 'SLOW STEEPED' },
  { name: 'Flat White', note: 'Velvety microfoam · our seasonal espresso', price: '$4.60' },
  { name: 'Cardamom Bun', note: 'Fresh from the oven every morning', price: '$4.20', tag: 'BAKED DAILY' }
];
const photos = [
  'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=85'
];

function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Home');
  const links = ['Home', 'Our story', 'Menu', 'Visit'];
  const go = (label) => { setActive(label); setOpen(false); document.getElementById(label === 'Home' ? 'home' : label.toLowerCase().replace(' ', '-'))?.scrollIntoView({ behavior: 'smooth' }); };
  return <div className="site-shell">
    <div className="announcement"><span>GOOD COFFEE. GOOD PEOPLE. EVERY SINGLE DAY.</span><span className="announcement-right">OPEN DAILY · 7AM — 6PM</span></div>
    <header className="nav-wrap">
      <a className="brand" href="#home" onClick={() => setActive('Home')}><span className="brand-mark"><Coffee size={19}/></span><span>ember <i>&</i> oak<small>COFFEE HOUSE</small></span></a>
      <nav className={open ? 'nav-links is-open' : 'nav-links'}>{links.map(l => <button key={l} className={active === l ? 'nav-link active' : 'nav-link'} onClick={() => go(l)}>{l}</button>)}</nav>
      <a className="nav-cta" href="#visit">Find a table <ArrowUpRight size={15}/></a>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> YOUR NEIGHBORHOOD COFFEE HOUSE</div>
          <h1>A little pause.<br/><em>A lot of good.</em></h1>
          <p>Thoughtfully sourced coffee, warm pastries, and a corner of the world that feels like yours.</p>
          <div className="hero-actions"><a className="button button-dark" href="#menu">Explore the menu <ArrowRight size={16}/></a><a className="text-link" href="#story">Our little story <ArrowUpRight size={15}/></a></div>
          <div className="hero-note"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span></div><span><strong>Made with care,</strong> shared with everyone.</span></div>
        </div>
        <div className="hero-visual"><img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=90" alt="Barista preparing a fresh cup of coffee"/><div className="hero-stamp"><span>EST.</span><strong>2018</strong><span>BREWED WITH LOVE</span></div><div className="image-caption"><span>01 / 03</span><span>THE EVERYDAY RITUAL</span></div></div>
        <a className="scroll-cue" href="#story"><ArrowDown size={15}/> SCROLL A LITTLE</a>
      </section>

      <section className="ticker" aria-label="Our philosophy"><div>GOOD BEANS <b>✳</b> SLOW MORNINGS <b>✳</b> KIND PEOPLE <b>✳</b> ONE MORE CUP <b>✳</b> GOOD BEANS <b>✳</b> SLOW MORNINGS <b>✳</b> KIND PEOPLE <b>✳</b> ONE MORE CUP <b>✳</b></div></section>

      <section className="story section-pad" id="our-story">
        <div className="section-kicker">01 — A GOOD THING, BREWING</div>
        <div className="story-grid"><div><h2>Not just a coffee.<br/><em>A feeling.</em></h2></div><div className="story-text"><p className="large-copy">We believe the best things happen when you slow down long enough to taste them.</p><p>Ember & Oak started with a simple idea: make exceptional coffee without making it complicated. We partner with thoughtful growers, roast in small batches, and make every cup like it matters. Because it does.</p><a className="under-link" href="#visit">Come say hello <ArrowUpRight size={15}/></a></div></div>
        <div className="photo-triptych">{photos.map((p,i)=><div className={'photo photo-'+i} key={p}><img src={p} alt={['Our cozy coffee bar','Freshly brewed coffee','A welcoming neighborhood cafe'][i]}/></div>)}</div>
      </section>

      <section className="menu-section section-pad" id="menu"><div className="menu-heading"><div><div className="section-kicker">02 — MADE FRESH, MADE FOR YOU</div><h2>Your next<br/><em>favorite thing.</em></h2></div><p>Good ingredients. No shortcuts.<br/>A menu that follows the seasons.</p></div>
        <div className="menu-list">{menu.map((item,i)=><article className="menu-item" key={item.name}><span className="menu-number">0{i+1}</span><div className="menu-name">{item.tag && <span className="item-tag">{item.tag}</span>}<h3>{item.name}</h3><p>{item.note}</p></div><span className="menu-price">{item.price}</span><ArrowUpRight className="menu-arrow" size={18}/></article>)}</div>
        <div className="menu-foot"><span>OUR MENU CHANGES WITH THE SEASONS</span><span>ASK US WHAT'S NEW <ArrowRight size={14}/></span></div>
      </section>

      <section className="quote-band"><div className="quote-mark">“</div><blockquote>There is always time<br/>for <em>one good cup.</em></blockquote><span>— THE EMBER & OAK WAY</span></section>

      <section className="visit section-pad" id="visit"><div className="visit-copy"><div className="section-kicker">03 — YOUR SEAT IS WAITING</div><h2>Meet you<br/><em>over coffee.</em></h2><p>Bring a book, bring a friend, or just bring yourself. We'll put the kettle on.</p><div className="visit-details"><div><MapPin size={18}/><span><strong>Find our little corner</strong>124 Willow Street, Portland, OR</span></div><div><Clock3 size={18}/><span><strong>We're here for you</strong>Every day, 7:00 AM — 6:00 PM</span></div></div><a className="button button-light" href="https://maps.google.com/?q=124+Willow+Street+Portland+OR" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16}/></a></div><div className="visit-image"><img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85" alt="Warm and welcoming cafe interior"/><div className="visit-image-label"><Leaf size={16}/> YOUR EVERYDAY ESCAPE</div></div></section>
    </main>
    <footer><div className="footer-top"><a className="brand brand-footer" href="#home"><span className="brand-mark"><Coffee size={19}/></span><span>ember <i>&</i> oak<small>COFFEE HOUSE</small></span></a><p>Good coffee makes<br/>a good day better.</p><a className="social-link" href="https://instagram.com" target="_blank" rel="noreferrer">FOLLOW OUR DAYS <Instagram size={16}/></a></div><div className="footer-bottom"><span>© 2026 EMBER & OAK COFFEE HOUSE</span><span>MADE SLOWLY, WITH <Heart size={12} fill="currentColor"/> IN PORTLAND</span><a href="#home">BACK TO TOP ↑</a></div></footer>
  </div>;
}
export default App;