import phone from '../assets/phone-icon.png';
import xIcon from '../assets/x-icon.png';
import tiktok from '../assets/tiktok-icon.png';
import youtube from '../assets/youtube-icon.png';
import facebook from '../assets/facebook-icon.png';
import instagram from '../assets/instagram-icon.png';
import { Globe } from 'lucide-react';
import { station } from '../config/station';
import footerArtwork from '../assets/original-artwork/SUCU RADIO App Files/App Home Page/Contacts Banner (Blank).png';

const socialArtwork = [
  { name: 'X', image: xIcon, href: station.x },
  { name: 'TikTok', image: tiktok, href: station.tiktok },
  { name: 'YouTube', image: youtube, href: station.youtube },
  { name: 'Facebook', image: facebook, href: station.facebook },
  { name: 'Instagram', image: instagram, href: station.instagram },
];

export function StationFooter() {
  return (
    <footer className="station-footer">
      <img className="station-footer-artwork" src={footerArtwork} alt="" />
      <div className="footer-studio">
        <span>Studio Line</span>
        <a className="footer-phone-icon" href={station.whatsapp} target="_blank" rel="noreferrer" aria-label="Message SUCU Radio on WhatsApp">
          <img src={phone} alt="" />
        </a>
        <a className="footer-phone-number" href={`tel:${station.studioPhone}`}>076 267 1787</a>
      </div>
      <nav className="footer-socials" aria-label="Social media">
        <a className="footer-website" href={station.website} target="_blank" rel="noreferrer" aria-label="Visit the SUCU Media Group website">
          <Globe aria-hidden="true" />
        </a>
        {socialArtwork.map((social) => {
          return (
            <a key={social.name} href={social.href} target="_blank" rel="noreferrer" aria-label={`SUCU Radio SA on ${social.name}`}>
              <img src={social.image} alt="" />
            </a>
          );
        })}
      </nav>
    </footer>
  );
}
