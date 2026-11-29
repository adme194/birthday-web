import { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Heart } from 'lucide-react';
import { CONFIG } from '../data/config';
import { soundEngine } from '../utils/soundEngine';

export default function DateInvite({ onAccept }) {
  const [noAttempts, setNoAttempts] = useState(0);
  const [noPosition, setNoPosition] = useState(null);
  const [popupText, setPopupText] = useState('');
  const arenaRef = useRef(null);

  const maxAttempts = CONFIG.noPopups.length;

  const triggerNoDodge = () => {
    soundEngine.playDodge();

    const nextAttempt = noAttempts + 1;
    setNoAttempts(nextAttempt);

    const msgIndex = Math.min(nextAttempt - 1, maxAttempts - 1);
    setPopupText(CONFIG.noPopups[msgIndex]);

    const randomX = 12 + Math.random() * 68;
    const randomY = 18 + Math.random() * 62;
    setNoPosition({ left: `${randomX}%`, top: `${randomY}%` });
  };

  const handleMouseEnterNo = () => {
    if (window.matchMedia('(hover: hover)').matches) {
      triggerNoDodge();
    }
  };

  const handleClickNo = () => {
    triggerNoDodge();
  };

  const handleYesClick = () => {
    soundEngine.playYes();
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#ff5c93', '#ff9ebb', '#ffd1e3', '#ffffff', '#ff2e7a'],
    });
    setTimeout(() => {
      onAccept();
    }, 550);
  };

  const noScale = Math.max(0.28, 1 - noAttempts * 0.13);
  const yesScale = Math.min(1.26, 1 + noAttempts * 0.05);

  const getNoLabel = () => {
    if (noAttempts === 0) return 'Tidak';
    if (noAttempts === 1) return 'Yakin?';
    if (noAttempts === 2) return 'Nggak menyesal?';
    if (noAttempts === 3) return 'Masa sih? 🥺';
    if (noAttempts === 4) return 'Pikir lagi...';
    return 'kecil bgt';
  };

  return (
    <section className="section-block invite-section">
      <div className="glass-card invite-card">
        <span className="eyebrow">Pertanyaan Penting</span>
        <h2 className="section-title">
          Buat rayain ulang tahun kamu...
          <br />
          Mau ngedate sama aku nggak?
        </h2>

        <div className="popup-slot">
          {popupText ? (
            <div key={noAttempts} className="tease-popup">
              {popupText}
            </div>
          ) : (
            <p className="invite-hint">
              Pilih dengan jujur ya (tapi hati-hati sama tombol Tidak 😆)
            </p>
          )}
        </div>

        <div className="invite-arena" ref={arenaRef}>
          <button
            type="button"
            className="btn-yes"
            style={{ transform: `scale(${yesScale})` }}
            onClick={handleYesClick}
          >
            <Heart size={18} fill="currentColor" /> Iya, Mau Banget!
          </button>

          <button
            type="button"
            className={`btn-no ${noPosition ? 'is-dodging' : ''}`}
            style={{
              ...(noPosition ? { left: noPosition.left, top: noPosition.top } : {}),
              transform: `${noPosition ? 'translate(-50%, -50%) ' : ''}scale(${noScale})`,
              opacity: noAttempts >= maxAttempts + 1 ? 0.35 : 1,
            }}
            onMouseEnter={handleMouseEnterNo}
            onClick={handleClickNo}
          >
            {getNoLabel()}
          </button>
        </div>
      </div>
    </section>
  );
}