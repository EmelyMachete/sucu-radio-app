import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { MiniPlayer } from './components/MiniPlayer';
import { RadioProvider } from './context/RadioContext';
import { Home } from './pages/Home';
import { Listen } from './pages/Listen';
import { Shows } from './pages/Shows';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import './App.css';

function AppRoutes() {
  const { pathname } = useLocation();
  const useReferenceShell = pathname === '/' || pathname === '/shows';
  return (
    <>
      {!useReferenceShell && <Navigation />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/listen" element={<Listen />} />
        <Route path="/shows" element={<Shows />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <MiniPlayer />
    </>
  );
}

function App() {
  return (
    <RadioProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppRoutes />
      </BrowserRouter>
    </RadioProvider>
  );
}

export default App;
