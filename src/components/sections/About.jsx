import Reveal from '../common/Reveal';
import { ArrowUpRight } from 'lucide-react';
import { projectView } from '../../data/studio';
import ProjectImage from '../common/ProjectImage';

export default function About() {
  return <section id="about" className="studio-section studio-about"><div className="studio-container studio-about-grid">
    <Reveal className="studio-about-image">
      <ProjectImage view={projectView('arch-dining').view} sizes="(max-width: 800px) 94vw, (max-width: 1340px) 44vw, 558px" />
      <span>The Arched House / AI visualisation</span>
    </Reveal>
    <Reveal className="studio-about-copy" delay={0.12}><p className="studio-kicker">01 / The studio</p><h2>A space should feel<br /><span>like it belongs to you.</span></h2><p className="studio-lead">The way you live is where we begin.</p><p>Slow mornings, a full dining table, a quiet corner at the end of the day. We bring your routines and ideas into a thoughtful plan, with materials, light and details that work together.</p><p>From our studio in Boduppal, Hyderabad, the interior designers at Dream Space Interiors plan homes, modular kitchens and commercial spaces.</p>
    <div className="studio-principles"><div><small>01</small><h3>Personal by design</h3><p>Built around your space and your everyday.</p></div><div><small>02</small><h3>Considered in detail</h3><p>A clear relationship between function and finish.</p></div></div><a href="#contact" className="studio-text-link">Tell us what you’re imagining <ArrowUpRight size={16} /></a></Reveal>
  </div></section>;
}
