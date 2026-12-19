import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

export function About() {
  return (
    <main>
      <section className="page-hero">
        <img src={logo} alt="" />
        <span className="eyebrow">About SUCU Radio SA</span>
        <h1>The Home of Dreamers.<br />Where Your Voice Matters.</h1>
      </section>
      <section className="section about-grid">
        <article>
          <span>01</span>
          <h2>Information</h2>
          <p>News, announcements and opportunities that people can actually use — from community notices to bursaries and tenders.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Inspiration</h2>
          <p>Conversations with people who built something from nothing, and music that keeps South Africa moving.</p>
        </article>
        <article>
          <span>03</span>
          <h2>Impact</h2>
          <p>Airtime for voices, businesses and causes that rarely receive a platform elsewhere.</p>
        </article>
      </section>
      <section className="section mission-panel">
        <div>
          <span className="eyebrow">Our purpose</span>
          <h2>Community radio with continental reach</h2>
        </div>
        <p>SUCU Radio SA is owned by SUCU MEDIA GROUP (PTY) LTD and exists to broadcast the stories, music and enterprise of South Africans and Africans. We give dreamers a platform and turn listening into opportunity.</p>
        <Link className="primary-button" to="/listen">Listen now</Link>
      </section>
    </main>
  );
}
