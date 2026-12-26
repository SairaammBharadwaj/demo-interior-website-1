import { ArrowUpRight } from 'lucide-react';
import Reveal from '../common/Reveal';
import { servicePath } from '../../data/paths';
import { ServiceIllustration, Home, Kitchen, Bedroom, Lounge, Office, Keys } from './ServiceIllustration';

const services = [
  { title: 'Residential interiors', description: 'A connected design for your home, from the overall layout to the corners you use most.', icon: Home },
  { title: 'Modular kitchens', description: 'Thoughtful storage, durable surfaces and a layout that makes everyday cooking feel easier.', icon: Kitchen },
  { title: 'Bedroom design', description: 'Calmer palettes, softer lighting and wardrobes that make room for the way you live.', icon: Bedroom },
  { title: 'Living spaces', description: 'Comfortable, inviting rooms with the right balance of personality and practical detail.', icon: Lounge },
  { title: 'Commercial interiors', description: 'From offices to fitness studios, we plan how people arrive, move and work.', icon: Office },
  { title: 'Turnkey projects', description: 'One considered direction, carried from design planning through coordinated execution.', icon: Keys },
];

export default function Services() {
  return (
    <section id="services" className="studio-section studio-services">
      <div className="studio-container">
        <Reveal className="studio-section-heading">
          <div>
            <p className="studio-kicker">02 / What we do</p>
            <h2>The whole picture.<br /><span>Every little detail.</span></h2>
          </div>
          <p>Start with a single room or a blank floor plan. <br />We’ll help you find a clear direction.</p>
        </Reveal>
        <div className="studio-services-grid">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i % 3 * 0.07}>
              <a className="studio-service" href={servicePath(service.title)}>
                <div className="studio-service-top">
                  <ServiceIllustration><service.icon /></ServiceIllustration>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="studio-service-link">Let’s explore <ArrowUpRight size={16} /></span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
