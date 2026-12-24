import { useState } from 'react';
import { enquiryText, studio } from '../../data/studio';
import WhatsAppIcon from './WhatsAppIcon';
import './WhatsAppEnquiry.css';

export default function WhatsAppEnquiry({ project, view }) {
  const [details, setDetails] = useState({});
  function field(key) {
    return {
      value: details[key] ?? '',
      onChange: event => setDetails({ ...details, [key]: event.target.value }),
    };
  }

  return (
    <form className="wa-enquiry" aria-label="WhatsApp enquiry" action={studio.whatsapp}
      method="get" target="_blank" rel="noopener noreferrer">
      <fieldset>
        <legend>Tell us a little about your space <span>All fields optional</span></legend>
        <div className="wa-fields">
          <label>Property type
            <select {...field('property')}>
              <option value="">Choose a property</option>
              <option>1 BHK apartment</option>
              <option>2 BHK apartment</option>
              <option>3 BHK apartment</option>
              <option>4+ BHK apartment</option>
              <option>House or villa</option>
              <option>Office</option>
              <option>Commercial space</option>
              <option>Other</option>
            </select>
          </label>
          <label>Area or city
            <input {...field('area')} placeholder="e.g. Boduppal" maxLength={70} />
          </label>
          <label>Approximate budget
            <input {...field('budget')} placeholder="e.g. ₹8–12 lakh" maxLength={45} />
          </label>
          <label>Work needed
            <input {...field('work')} placeholder="e.g. Full home interiors" maxLength={180} />
          </label>
        </div>
      </fieldset>
      {/* Only the assembled draft is sent to WhatsApp. The studio receives it when the visitor presses Send. */}
      <input type="hidden" name="text" value={enquiryText({ project, view, ...details })} />
      <button className="studio-button" type="submit">
        <WhatsAppIcon size={21} /> Continue on WhatsApp
      </button>
      <small>Review and edit your message in WhatsApp before sending.</small>
    </form>
  );
}
