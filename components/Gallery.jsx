'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { Arrow, Picture, Play } from './Studio';
import { bookLink } from './catalog';
import { featured, collections } from './portfolio';

const count = n => String(n).padStart(2, '0');

function YouTubePlayer({ item, autoplay = false }) {
  return <iframe className="music-player"
    title={item.name + ' — ' + item.title + ' (music video)'}
    src={'https://www.youtube-nocookie.com/embed/' + item.youtubeId + '?playsinline=1&rel=0' + (autoplay ? '&autoplay=1' : '')}
    allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
    loading={autoplay ? 'eager' : 'lazy'} referrerPolicy="strict-origin-when-cross-origin"/>;
}

function YouTubeLink({ item }) {
  return <a className="text-link" href={'https://www.youtube.com/watch?v=' + item.youtubeId}
    target="_blank" rel="noreferrer" aria-label={'Watch ' + item.name + ' — ' + item.title + ' on YouTube'}>
    Watch on YouTube <Arrow/>
  </a>;
}

export function MusicVideos({ items }) {
  return <div className="music-list">
    {items.map(item => <article key={item.id} className="music-project">
      <YouTubePlayer item={item}/>
      <div>
        <div className="eyebrow">{item.type}</div>
        <h2>{item.name}</h2>
        <p className="project-subtitle">{item.title}</p>
        <YouTubeLink item={item}/>
      </div>
    </article>)}
  </div>;
}

function Viewer({ items, start, close, inquiryService }) {
  const [index, setIndex] = useState(start);
  const [failed, setFailed] = useState(false);
  const ref = useRef(null);
  const item = items[index];
  const service = inquiryService || item.service || collections[item.tags[0]].service;
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  function move(by) {
    setFailed(false);
    setIndex(i => (i + by + items.length) % items.length);
    ref.current.scrollTop = 0;
  }
  return <dialog className="viewer" aria-labelledby="viewer-name" ref={ref}
    onCancel={close} onClick={e => { if (e.target === e.currentTarget) close(); }}
    onKeyDown={e => {
      if (e.target.tagName === 'VIDEO') return;
      if (e.key === 'ArrowLeft') move(-1);
      if (e.key === 'ArrowRight') move(1);
    }}>
    <div className="viewer-inner">
      <button type="button" className="circle close" aria-label="Close project" onClick={close}>
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" stroke="currentColor" strokeWidth="1.6"><path d="m3 3 14 14M3 17 17 3"/></svg>
      </button>
      <div className={item.wide ? "screen wide" : "screen"}>
        {item.youtubeId ? <YouTubePlayer key={item.id} item={item} autoplay/> :
          item.src && !failed ? <video key={item.id} controls autoPlay playsInline poster={item.poster} src={item.src}
          aria-label={item.name + ' — ' + item.title} onError={() => setFailed(true)} /> :
          failed ? <p>Playback unavailable. <a className="text-link" href={item.reel || item.src} target="_blank" rel="noreferrer">Open film <Arrow/></a></p> :
          <img src={item.poster} alt={item.alt}/>}
      </div>
      <div className="project-notes" aria-live="polite">
        <div className="eyebrow">{item.type}{item.time ? ' · ' + item.time : ''}</div>
        <h2 id="viewer-name">{item.name}</h2>
        <p className="project-subtitle">{item.title}</p>
        {item.story && <p>{item.story}</p>}
        {item.time && <p className="format">{item.wide ? 'Widescreen film · 16:9' : 'Vertical film · 9:16'}</p>}
        {item.filmPath && <Link className="text-link" href={item.filmPath} onClick={close}>Open film page <Arrow/></Link>}
        {item.reel && <a className="text-link" target="_blank" rel="noreferrer" href={item.reel}>View on Instagram <Arrow/></a>}
        {item.youtubeId && <YouTubeLink item={item}/>}
        {item.id === 'african-kitchen' && <Link className="text-link" href="/work/food-beverage" onClick={close}>See the food gallery <Arrow/></Link>}
        <Link className="button" href={bookLink(service)} onClick={close}>Plan a similar shoot <Arrow/></Link>
        {items.length > 1 && <div className="viewer-nav">
          <button className="circle" aria-label="Previous project" onClick={() => move(-1)}><Arrow direction="left"/></button>
          <span className="eyebrow">{count(index+1)} / {count(items.length)}</span>
          <button className="circle" aria-label="Next project" onClick={() => move(1)}><Arrow direction="right"/></button>
        </div>}
      </div>
    </div>
  </dialog>;
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const item = featured[index];
  const change = by => setIndex(i => (i + by + featured.length) % featured.length);
  return <section className="wrap hero">
    <div className="intro">
      <div className="eyebrow dot">Dallas–Fort Worth, Texas</div>
      <h1>Commercial <br/>films <em>&amp;</em><br/><em>photography.</em></h1>
      <p>We shoot product videos, restaurant commercials and campaign photography for food, beverage and lifestyle brands.</p>
      <div className="actions">
        <Link href="/book" className="button">Book a Production <Arrow/></Link>
        <a href="#work" className="text-link">Explore work <Arrow direction="down"/></a>
      </div>
    </div>
    <div className="feature" role="group" aria-label="Featured films">
      <button className="feature-frame" aria-label={'Play ' + item.name + ' — ' + item.title} onClick={() => setOpen(true)}>
        <Picture key={item.id} src={item.id === 'cream-soda' ? '/studio/cream-close.webp' : item.poster} alt={item.alt} priority sizes="(max-width: 760px) 95vw, 48vw"/>
        <span className="feature-info" aria-live="polite">
          <span className="circle play"><Play/></span>
          <span><span className="film-title">{item.name} <span className={item.name === 'OLIPOP' ? 'flavor' : ''}>— {item.title}</span></span>
            <span className="eyebrow">{item.type} · {item.time}</span></span>
        </span>
      </button>
      <div className="film-switch">
        <button className="circle" aria-label="Previous film" onClick={() => change(-1)}><Arrow direction="left"/></button>
        <button className="circle" aria-label="Next film" onClick={() => change(1)}><Arrow direction="right"/></button>
      </div>
    </div>
    {open && <Viewer items={featured} start={index} close={() => setOpen(false)}/>}
  </section>;
}

export function Gallery({ items, compact = false, inquiryService }) {
  const [index, setIndex] = useState(null);
  return <>
    <div className={'gallery' + (compact ? ' gallery-small' : '')}>
      {items.map((item, i) => {
        const tile = <button key={item.id} className={item.youtubeId ? 'tile music-tile' : 'tile'} onClick={() => setIndex(i)}
          aria-label={(item.src || item.youtubeId ? 'Play ' : 'View ') + item.name + ' — ' + item.title}>
          <span className={'poster poster-' + item.id}>
            <Picture src={item.poster} alt={item.alt || item.title} priority={!compact && i === 0}/>
            {(item.src || item.youtubeId) && <span className="circle play"><Play/></span>}
            {item.time && <span className="eyebrow runtime">{item.time}</span>}
          </span>
          {!compact && <span className="tile-caption">
            <span><span className="tile-name">{item.name}</span><span className="tile-detail">{item.title} · {item.type}</span></span>
            <Arrow/>
          </span>}
        </button>;
        if (compact || !item.filmPath) return tile;
        return <div key={item.id} className="film-tile">
          {tile}
          <Link className="film-link" href={item.filmPath} aria-label={'Film details for ' + item.name + ' — ' + item.title}>
            Film details <Arrow/>
          </Link>
        </div>;
      })}
    </div>
    {index !== null && <Viewer items={items} inquiryService={inquiryService} start={index} close={() => setIndex(null)}/>}
  </>;
}
