import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { imageUrl, thumbnailWidth } from '../../data/studio';
import ProjectImage from './ProjectImage';
import WhatsAppEnquiry from './WhatsAppEnquiry';

export default function ProjectGallery({ project, view, onClose }) {
  const dialog = useRef(null);
  const gesture = useRef(null);
  const [index, setIndex] = useState(() => project.views.indexOf(view));
  const [enquiring, setEnquiring] = useState(false);
  const discuss = useRef(null);
  const back = useRef(null);
  const current = project.views[index];
  const count = project.views.length;

  useEffect(() => {
    const element = dialog.current;
    const previous = document.body.style.overflow;
    const opener = document.activeElement;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previous;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  function move(step) {
    setIndex(position => (position + count + step) % count);
  }

  function toggleEnquiry(open) {
    setEnquiring(open);
    requestAnimationFrame(() => {
      const control = open ? back.current : discuss.current;
      control?.focus({ preventScroll: open });
      if (open && dialog.current) dialog.current.scrollTop = 0;
    });
  }

  function onKeyDown(event) {
    if (enquiring) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  function endSwipe(event) {
    const start = gesture.current;
    gesture.current = null;
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      move(dx < 0 ? 1 : -1);
    }
  }

  return (
    <dialog className="project-viewer" ref={dialog} aria-labelledby="gallery-title"
      onCancel={onClose} onKeyDown={onKeyDown}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="viewer-content">
        <div className="viewer-header">
          <div>
            <span className="studio-kicker">{project.type} / {project.medium || 'AI visualisation'}</span>
            <h2 id="gallery-title">{project.name}</h2>
          </div>
          <button className="viewer-control" type="button" onClick={onClose} aria-label="Close project">
            <X size={22} />
          </button>
        </div>
        <div hidden={enquiring}>
          <div className="viewer-photo"
            onTouchStart={event => { gesture.current = event.touches.length === 1 ? event.touches[0] : null; }}
            onTouchCancel={() => { gesture.current = null; }} onTouchEnd={endSwipe}>
            <ProjectImage priority view={current} sizes="(max-width: 940px) 96vw, 900px" />
          </div>
          {count > 1 && (
            <div className="viewer-switcher">
              <button className="viewer-control" type="button" aria-label="Previous image" onClick={() => move(-1)}>
                <ArrowLeft size={20} />
              </button>
              <div className="viewer-thumbs" role="group" aria-label="Project images">
                {project.views.map((item, position) => (
                  <button key={item.id} type="button" aria-label={`Show ${item.room}`}
                    aria-pressed={index === position} onClick={() => setIndex(position)}>
                    <img src={imageUrl(item.id, thumbnailWidth)} alt="" width="66" height="44" />
                  </button>
                ))}
              </div>
              <button className="viewer-control" type="button" aria-label="Next image" onClick={() => move(1)}>
                <ArrowRight size={20} />
              </button>
            </div>
          )}
          <div className="viewer-details">
            <div aria-live="polite" aria-atomic="true">
              <h3>{current.room} <span>Image {index + 1} of {count}</span></h3>
              <p>{current.detail}</p>
            </div>
            <button type="button" ref={discuss} onClick={() => toggleEnquiry(true)} className="studio-button">
              Discuss this space <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
        <div className="viewer-enquiry" hidden={!enquiring}>
          <div className="viewer-selection">
            <button type="button" ref={back} onClick={() => toggleEnquiry(false)}>
              <ArrowLeft size={16} /> Back to photos
            </button>
            <span>{current.room}</span>
            <img src={imageUrl(current.id, thumbnailWidth)} alt="" width="66" height="44" />
          </div>
          <WhatsAppEnquiry project={project} view={current} />
        </div>
      </div>
    </dialog>
  );
}
