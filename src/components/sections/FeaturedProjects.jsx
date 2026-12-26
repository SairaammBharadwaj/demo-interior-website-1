import { useState } from 'react';
import { ArrowUpRight, Images } from 'lucide-react';
import { projects } from '../../data/studio';
import { projectPath } from '../../data/paths';
import ProjectImage from '../common/ProjectImage';
import Reveal from '../common/Reveal';

const filters = ['All', ...new Set(projects.map(project => project.type))];

function ProjectCard({ project, compact, onOpen }) {
  const cover = project.views[0];
  const count = project.views.length;
  const label = count === 1 ? '1 image' : `${count} images`;
  const sizes = compact
    ? '(max-width: 640px) 94vw, (max-width: 1050px) 46vw, (max-width: 1340px) 30vw, 395px'
    : '(max-width: 640px) 94vw, (max-width: 1340px) 46vw, 607px';
  return (
    <article className={compact ? 'studio-project-card compact' : 'studio-project-card'}>
    <button className="w-full text-left" type="button" aria-haspopup="dialog"
      onClick={() => onOpen(project, cover)} aria-label={`Explore ${project.name}, ${label}`}>
      <span className="studio-project-image">
        <ProjectImage view={cover} sizes={sizes} />
        <span className="studio-project-open"><ArrowUpRight size={20} /></span>
      </span>
      <span className="studio-project-meta">
        <span><small>{project.type}</small><strong>{project.name}</strong></span>
        <span className="project-image-count"><Images size={15} aria-hidden="true" />{label}</span>
      </span>
    </button>
    <a className="studio-text-link project-story" href={projectPath(project.name)}
      aria-label={`View project details for ${project.name}`}>View project details <ArrowUpRight size={15} /></a>
    </article>
  );
}

export default function FeaturedProjects({ onOpen }) {
  const [filter, setFilter] = useState('All');
  const visible = projects.filter(item => filter === 'All' || item.type === filter);
  // Keep pairs at the top and finish odd collections with a row of three.
  const finalTrio = visible.length >= 3 && visible.length % 2 === 1;

  return (
    <section id="projects" className="studio-section studio-projects">
      <div className="studio-container">
        <Reveal className="studio-section-heading">
          <div>
            <p className="studio-kicker">03 / Portfolio</p>
            <h2>Selected projects</h2>
          </div>
          <p>These AI visualisations recreate our project photographs. Some finishes and furnishings may differ.</p>
        </Reveal>
        <div className="studio-project-toolbar">
          <div className="studio-filters" role="group" aria-label="Filter projects">
            {filters.map(type => (
              <button key={type} type="button" aria-pressed={filter === type} onClick={() => setFilter(type)}>
                {type}
              </button>
            ))}
          </div>
          <nav className="media-links" aria-label="More portfolio collections">
            <span role="status" className="sr-only">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</span>
            <a href="#films">Project films ↓</a><a href="#designs">3D designs ↓</a>
          </nav>
        </div>
        <div className="studio-project-grid">
          {visible.map((project, index) => (
            <ProjectCard key={project.id} project={project} onOpen={onOpen}
              compact={finalTrio && index >= visible.length - 3} />
          ))}
        </div>
      </div>
    </section>
  );
}
