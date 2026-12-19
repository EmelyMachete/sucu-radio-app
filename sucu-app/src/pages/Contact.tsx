import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { station } from '../config/station';

export function Contact() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(station.address)}`;
  return (
    <main>
      <section className="page-hero compact">
        <span className="eyebrow">Contact</span>
        <h1>Let's talk.</h1>
        <p>Airtime, partnerships, advertising or music — reach the SUCU team.</p>
      </section>
      <section className="section contact-grid">
        <a href={`tel:${station.telephone}`}><Phone /><div><span>Telephone</span><strong>010 023 4490</strong></div></a>
        <a href={station.whatsapp} target="_blank" rel="noreferrer"><MessageCircle /><div><span>Studio / WhatsApp</span><strong>076 267 1787</strong></div></a>
        <a href={`mailto:${station.email}`}><Mail /><div><span>Email</span><strong>{station.email}</strong></div></a>
        <a href={mapUrl} target="_blank" rel="noreferrer"><MapPin /><div><span>Address</span><strong>{station.address}</strong></div></a>
      </section>
      <section className="section contact-form-section">
        <div>
          <span className="eyebrow">Send a message</span>
          <h2>How can we help?</h2>
        </div>
        <form onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const name = String(form.get('name') || '');
          const email = String(form.get('email') || '');
          const message = String(form.get('message') || '');
          window.location.href = `mailto:${station.email}?subject=${encodeURIComponent(`Website enquiry from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
        }}>
          <label>Name<input name="name" required /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Message<textarea name="message" rows={5} required /></label>
          <button className="primary-button" type="submit">Send enquiry</button>
        </form>
      </section>
    </main>
  );
}
