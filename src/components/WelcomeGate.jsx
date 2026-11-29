import { Gift, Volume2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CONFIG } from '../data/config';
import { soundEngine } from '../utils/soundEngine';

export default function WelcomeGate({ onEnter }) {
  const handleOpen = async () => {
    await soundEngine.startBgm(CONFIG.bgmFile);
    soundEngine.playYes();
    confetti({
      particleCount: 75,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#ff4d8d', '#ff9ebb', '#ffd6e7', '#ffffff'],
    });
    onEnter();
  };

  return (
    <div className="welcome-gate">
      <div className="welcome-card fade-in">
        <div className="gift-pulse">
          <Gift size={44} />
        </div>
        <span className="eyebrow">Ada Paket Spesial Untukmu</span>
        <h1 className="script-title welcome-title">Halo, {CONFIG.nickname}!</h1>
        <p className="welcome-desc">
          Nyalakan suara HP atau laptopmu dulu ya, ada musik & kejutan kecil yang udah aku siapin
          khusus di hari ulang tahunmu.
        </p>

        <button type="button" className="btn-primary welcome-btn" onClick={handleOpen}>
          <Sparkles size={18} /> Buka Hadiahnya
        </button>

        <span className="audio-hint">
          <Volume2 size={14} /> Musik instrumen & efek suara aktif setelah tombol ditekan
        </span>
      </div>
    </div>
  );
}