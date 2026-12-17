'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Arrow, Brand } from './Studio';
import { featuredServices, bookLink } from './catalog';

const links = [['Work','/work'],['Services','/#services'],['Monthly Content','/monthly-content'],['About the Director','/about'],['Pricing','/pricing']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef();
  const path = usePathname();
  const service = featuredServices.find(item => item.path === path);
  const inquiry = service ? bookLink(service.id) : '/book';
  return <header className="site-head" onKeyDown={e => {
    if (e.key === 'Escape' && open) { setOpen(false); toggle.current.focus(); }
  }} onClick={e => { if (e.target.closest('a')) setOpen(false); }}>
    <div className="wrap head-row">
      <Brand/>
      <button className="menu-toggle" ref={toggle} aria-controls="primary" aria-expanded={open} aria-label={open?'Close menu':'Open menu'} onClick={() => setOpen(!open)}><span/><span/></button>
      <nav id="primary" aria-label="Main" className={open ? 'open' : ''}>
        {links.map(([label, href]) => <Link key={href} href={href} aria-current={path === href || (href === '/work' && path.startsWith('/work/')) || (href === '/#services' && service) ? 'page' : undefined}>{label}</Link>)}
        <Link className="mobile-book" href={inquiry}>Book a Production <Arrow/></Link>
      </nav>
      <Link className="button head-book" href={inquiry} aria-label="Book a Production"><span>Book<span className="book-long"> a Production</span></span><Arrow/></Link>
    </div>
  </header>;
}
