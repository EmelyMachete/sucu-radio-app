import { Radio } from 'lucide-react';
import logo from '../assets/logo.png';
import { RadioPlayer } from '../components/RadioPlayer';
import { useRadio } from '../context/RadioContext';

export function Listen() {
  const { metadataStatus } = useRadio();
  return (
    <main className="listen-page">
      <div className="listen-card">
        <div className="on-air-ring"><Radio /></div>
        <img className="listen-logo" src={logo} alt="SUCU Radio SA" />
        <h1>Listen Live</h1>
        <p className="listen-tagline">Africa's voice. Your station.</p>
        <RadioPlayer large />
        <p className="metadata-status">
          Metadata: {metadataStatus === 'connected' ? 'Connected' : metadataStatus === 'error' ? 'Reconnecting' : 'Connecting'}
        </p>
      </div>
    </main>
  );
}
