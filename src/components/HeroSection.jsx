import { Sparkles, ChevronDown } from 'lucide-react';
import { CONFIG, FALLBACK_IMG } from '../data/config';
import { soundEngine } from '../utils/soundEngine';

export default function HeroSection() {
  const scrollToGallery = () => {
    soundEngine.playClick();
    const el = document.getElementById('love-bubbles-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section">
      <div className="glass-card hero-card">
        <span className="pill-badge">
          <Sparkles size={14} /> Spesial Hari Lahirmu
        </span>

        <div className="hero-photo-wrap">
          <div className="hero-photo-ring">
            <img
              src={CONFIG.heroPhoto}
              alt={CONFIG.nickname}
              className="hero-photo"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMG;
              }}
            />
          </div>
          <span className="floating-sticker sticker-left">🎂</span>
          <span className="floating-sticker sticker-right">🌸</span>
        </div>

        <h1 className="script-title">{CONFIG.heroTitle}</h1>
        <p className="hero-subtitle">{CONFIG.heroSubtitle}</p>

        <button type="button" className="btn-primary" onClick={scrollToGallery}>
          Lihat Gelembung Kenangan <ChevronDown size={18} />
        </button>
      </div>
    </section>
  );
}