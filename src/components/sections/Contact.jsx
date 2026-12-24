import { MapPin, Phone, Mail } from 'lucide-react';
import Reveal from '../common/Reveal';
import WhatsAppEnquiry from '../common/WhatsAppEnquiry';
import SocialLinks from '../common/SocialLinks';
import { studio, projectView } from '../../data/studio';
import ProjectImage from '../common/ProjectImage';

export default function Contact() {
  return <section id="contact" className="studio-section studio-contact">
    <div className="studio-container studio-contact-grid">
      <Reveal>
        <p className="studio-kicker">05 / A new beginning</p>
        <h2>Have a space in mind?<br /><span>Let’s make it yours.</span></h2>
        <WhatsAppEnquiry />
      </Reveal>
      <Reveal className="studio-contact-details">
        <div className="studio-contact-detail">
          <a className="studio-contact-icon" href={studio.telephone} aria-label={`Call the studio: ${studio.phone}`} title="Call the studio"><Phone size={25} strokeWidth={1.5} aria-hidden="true"/></a>
          <span><small>Call the studio</small>{studio.phone}</span>
        </div>
        <div className="studio-contact-detail">
          <a className="studio-contact-icon" href={`mailto:${studio.email}`} aria-label={`Email the studio: ${studio.email}`} title="Email the studio"><Mail size={25} strokeWidth={1.5} aria-hidden="true"/></a>
          <span><small>Write to us</small>{studio.email}</span>
        </div>
        <div className="studio-contact-detail">
          <a className="studio-contact-icon" href={studio.map} target="_blank" rel="noopener noreferrer" aria-label="Get directions to Dream Space Interiors" title="Get directions"><MapPin size={26} strokeWidth={1.5} aria-hidden="true"/></a>
          <span><small>Find us in Hyderabad</small>{studio.address.map(line => <span className="studio-address-line" key={line}>{line}</span>)}</span>
        </div>
        <div className="studio-contact-profiles"><p className="studio-kicker">Follow the studio</p><SocialLinks profilesOnly/></div>
      </Reveal>
      <Reveal className="studio-contact-image" delay={0.1}>
        <ProjectImage view={projectView('attapur-bedroom').view} sizes="(max-width: 800px) 94vw, (max-width: 1340px) 46vw, 560px" />
        <div><span className="studio-kicker">A little more you.</span><p>Good spaces begin<br />with a conversation.</p><small>Attapur Residence / AI visualisation</small></div>
      </Reveal>
    </div>
  </section>;
}
