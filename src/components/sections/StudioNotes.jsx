import { ArrowUpRight } from 'lucide-react';
import { projectView } from '../../data/studio';
import ProjectImage from '../common/ProjectImage';
import Reveal from '../common/Reveal';

const notes = [
  {
    id: 'vijayawada-study',
    subject: 'Storage',
    title: 'A seat that earns its space',
    copy: 'A corner bench makes room for two readers. Deep drawers below it hold the things that rarely fit on a shelf.',
  },
  {
    id: 'attapur-bedroom',
    subject: 'Light',
    title: 'A softer end to the day',
    copy: 'A light behind a carved screen picks out its pattern and leaves the rest of the bedroom quiet.',
  },
  {
    id: 'roar-entry',
    subject: 'Materials',
    title: 'A wall you can see through',
    copy: 'A steel screen keeps the training floor separate from reception. Timber softens the edge of the doorway.',
  },
];

export default function StudioNotes({ onOpen }) {
  return (
    <section id="notes" className="studio-section studio-notes">
      <div className="studio-container">
        <Reveal className="studio-section-heading">
          <div>
            <p className="studio-kicker">Notes from the studio</p>
            <h2>Details worth a closer look</h2>
          </div>
        </Reveal>
        <div className="studio-note-grid">
          {notes.map(note => {
            const { project, view } = projectView(note.id);
            return (
              <article key={note.id} className="studio-note">
                <button type="button" className="studio-note-image" onClick={() => onOpen(project, view)}
                  aria-haspopup="dialog" aria-label={`Open ${project.name}, ${view.room}`}>
                  <ProjectImage view={view} sizes="(max-width: 600px) 94vw, (max-width: 1340px) 30vw, 392px" />
                  <span className="studio-project-open"><ArrowUpRight size={18} /></span>
                </button>
                <p className="studio-kicker">{note.subject}</p>
                <h3>{note.title}</h3>
                <p>{note.copy}</p>
              </article>
            );
          })}
        </div>
        <p className="studio-disclosure">AI visualisations based on project photography.</p>
      </div>
    </section>
  );
}
