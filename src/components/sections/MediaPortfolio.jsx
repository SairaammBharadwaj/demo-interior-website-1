import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ArrowUp, Play, X } from 'lucide-react';
import { films, designs, filmUrl } from '../../data/media';
import { projectEnquiry } from '../../data/studio';
import ProjectImage from '../common/ProjectImage';
import BrandMark from '../common/BrandMark';
import './media.css';

function FilmPlayer({ film, close }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const dialog = ref.current;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, []);
  return (
    <dialog className="film-dialog" ref={ref} aria-labelledby="film-name" onCancel={close}
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div>
        <header><h2 id="film-name">{film.name}</h2>
          <button type="button" aria-label="Close film" onClick={close}><X /></button>
        </header>
        <div className="film-screen">
          {failed ? <p role="alert">This film couldn’t play. <a href={filmUrl(film, 'mp4')}>Open video</a></p> :
            <video aria-label={film.name + ' — silent walkthrough'} controls playsInline autoPlay muted
              src={filmUrl(film, 'mp4')} poster={filmUrl(film, 'webp')}
              onPlaying={() => setPlaying(true)} onError={() => setFailed(true)} />}
          {playing && !failed && <div className="film-signature"><BrandMark /></div>}
        </div>
        <footer><span>Silent film · 0:{film.seconds}</span>
          <a href={projectEnquiry(film, { room: 'interior' })} target="_blank" rel="noopener noreferrer">
            Discuss this space <ArrowUpRight size={16} />
          </a>
        </footer>
      </div>
    </dialog>
  );
}

function More({ open, setOpen, label, target }) {
  return <button type="button" className="studio-text-link media-more" aria-expanded={open}
    aria-controls={target} onClick={() => {
      setOpen(!open);
      if (open) document.getElementById(target).closest('section').scrollIntoView({ behavior: 'instant' });
    }}>
    {open ? 'Show fewer' : label}{open ? <ArrowUp size={17} /> : <ArrowRight size={17} />}
  </button>;
}

export default function MediaPortfolio({ onOpen }) {
  const [film, setFilm] = useState(null);
  const [allFilms, setAllFilms] = useState(false);
  const [allDesigns, setAllDesigns] = useState(false);
  const [filter, setFilter] = useState('All');
  const filtered = designs.filter(item => filter === 'All' || item.category === filter);
  return <>
    <section id="films" className="studio-section media-films">
      <div className="studio-container">
        <div className="studio-section-heading">
          <div><p className="studio-kicker">03.1 / Project films</p>
            <h2>Step inside <span>our spaces.</span></h2></div>
          <a href="#designs" className="studio-text-link">3D designs ↓</a>
        </div>
        <div id="film-list" className="media-grid film-list">
          {films.slice(0, allFilms ? films.length : 2).map(item =>
            <button key={item.id} type="button" aria-haspopup="dialog" onClick={() => setFilm(item)}
              aria-label={'Play ' + item.name + ', ' + item.seconds + ' seconds'}>
              <span className="media-frame">
                <img loading="lazy" decoding="async" src={filmUrl(item, 'webp')} alt="" />
                <span className="film-play"><Play size={19} fill="currentColor" strokeWidth={1} /></span>
                <span className="film-time">0:{item.seconds}</span>
              </span>
              <span className="media-caption"><strong>{item.name}</strong><small>{item.type}{item.portrait && ' · Vertical'}</small></span>
            </button>)}
        </div>
        <More open={allFilms} setOpen={setAllFilms} label="View all films" target="film-list" />
      </div>
    </section>
    <section id="designs" className="studio-section media-designs">
      <div className="studio-container">
        <div className="studio-section-heading">
          <div><p className="studio-kicker">03.2 / 3D designs</p>
            <h2>Before it becomes <span>a space.</span></h2></div>
          <div className="studio-filters" role="group" aria-label="Filter 3D designs">
            {['All', 'Residential', 'Commercial'].map(type =>
              <button key={type} type="button" aria-pressed={type === filter}
                onClick={() => { setFilter(type); setAllDesigns(false); }}>{type}</button>)}
          </div>
        </div>
        <div className="media-grid design-list" id="design-list">
          {filtered.slice(0, allDesigns ? filtered.length : 3).map(item =>
            <button key={item.id} type="button" aria-haspopup="dialog" aria-label={`Explore ${item.name}, ${item.type}, ${item.views.length} ${item.views.length === 1 ? 'view' : 'views'}`} onClick={() => onOpen(item, item.views[0])}>
              <span className="media-frame">
                <ProjectImage view={item.views[0]} sizes="(max-width: 680px) 94vw, (max-width: 1340px) 31vw, 398px" />
                <span className="studio-project-open"><ArrowUpRight size={18} /></span>
              </span>
              <span className="media-caption"><strong>{item.name}</strong>
                <small>{item.type} · {item.views.length} {item.views.length === 1 ? 'view' : 'views'}</small></span>
            </button>)}
        </div>
        {filtered.length > 3 && <More open={allDesigns} setOpen={setAllDesigns}
          label="Explore all designs" target="design-list" />}
      </div>
    </section>
    {film && <FilmPlayer film={film} close={() => setFilm(null)} />}
  </>;
}
