import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Expand } from 'lucide-react';
import { imageUrl, projectView, thumbnailWidth } from '../../data/studio';
import ProjectImage from '../common/ProjectImage';

const scenes = ['arch-living', 'vijayawada-bedroom', 'attapur-kitchen'].map(projectView);

export default function Hero({ ready, onOpen }) {
  const [active, setActive] = useState(0);
  const { project, view } = scenes[active];
  const reduced = useReducedMotion();
  const entrance = delay => ({
    initial: { opacity: 0, y: reduced ? 0 : 16 },
    animate: { opacity: ready ? 1 : 0, y: 0 },
    transition: { duration: reduced ? 0 : 0.5, delay: reduced ? 0 : delay },
  });

  return (
    <section id="home" className="studio-hero studio-hero-editorial">
      <div className="studio-container editorial-hero-layout">
        <motion.div className="editorial-hero-copy" {...entrance(0)}>
          <p className="studio-kicker">Dream Space Interiors / Hyderabad</p>
          <h1>A little more<br />space. A lot<br /><span>more you.</span></h1>
          <p className="editorial-hero-description">
            Interiors shaped around your day, from the kitchen where it starts to the corner where you unwind.
          </p>
          <div className="editorial-hero-actions">
            <a href="#projects" className="studio-button">Explore projects <ArrowUpRight size={17} /></a>
            <a href="#contact" className="studio-text-link">Start a conversation <ArrowUpRight size={16} /></a>
          </div>
        </motion.div>
        <motion.div className="editorial-hero-visual" {...entrance(0.08)}>
          <button type="button" className="editorial-hero-photo" aria-haspopup="dialog"
            onClick={() => onOpen(project, view)} aria-label={`Open ${project.name}, ${view.room}`}>
            <ProjectImage view={view} priority sizes="(max-width: 800px) 100vw, (max-width: 1340px) 56vw, 738px" />
            <span className="studio-project-open"><Expand size={17} /></span>
          </button>
          <div className="editorial-photo-caption" aria-live="polite">
            <span>{project.name} / {view.room}</span>
            <small>AI visualisation</small>
          </div>
          <div className="editorial-scene-selector" role="group" aria-label="Choose a room">
            {scenes.map(({ view: item }, index) => (
              <button type="button" key={item.id} aria-pressed={active === index} onClick={() => setActive(index)}>
                <img src={imageUrl(item.id, thumbnailWidth)} alt="" width="72" height="48" />
                <span>{item.room}</span><small>0{index + 1}</small>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
      <div className="studio-container editorial-hero-bottom">
        <a href="#about"><ArrowDown size={16} /> Meet the studio</a>
        <span>Residential interiors <i /> Kitchens <i /> Commercial spaces</span>
      </div>
    </section>
  );
}
