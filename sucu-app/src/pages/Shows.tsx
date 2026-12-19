import { ArrowLeft, ArrowRight } from 'lucide-react';
import weeklyBanner from '../assets/weekly-banner.png';
import weeklyShowsVideo from '../../sucu-weekly-shows-reel.mp4';
import { AdSlot } from '../components/AdSlot';
import { StationFooter } from '../components/StationFooter';
import { StationHeader } from '../components/StationHeader';
import { schedule } from '../data/schedule';
import { Link } from 'react-router-dom';

export function Shows() {
  return (
    <main className="weekly-page">
      <StationHeader showLiveClock weekly />
      <AdSlot
        videoSrc={weeklyShowsVideo}
        videoTitle="SUCU Radio SA open auditions reel"
      />
      <section className="weekly-content">
        <h1 className="visually-hidden">SUCU Radio SA Weekly Shows</h1>
        <img className="weekly-artwork" src={weeklyBanner} alt="Weekly Shows, Monday to Sunday" />
        <div className="weekly-timetable" aria-label="Weekly programme timetable">
          {schedule.map((show) => (
            <div className="timetable-row" key={`${show.start}-${show.name}`}>
              <time>{show.start} - {show.end}</time>
              <strong>{show.name}</strong>
            </div>
          ))}
        </div>
        <p className="news-schedule"><strong>News</strong> every hour, <strong>Headlines</strong> every ½ hour</p>
        <nav className="shows-page-navigation" aria-label="Weekly shows navigation">
          <Link to="/"><ArrowLeft aria-hidden="true" /><span>Back to <strong>Streamer</strong></span></Link>
          <Link to="/contact" aria-label="Contact SUCU Radio SA"><ArrowRight aria-hidden="true" /></Link>
        </nav>
      </section>
      <StationFooter />
    </main>
  );
}
