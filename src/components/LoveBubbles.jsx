import { useState } from 'react';
import { X, Heart } from 'lucide-react';
import { CONFIG, FALLBACK_IMG } from '../data/config';
import { soundEngine } from '../utils/soundEngine';

export default function LoveBubbles() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const openPhoto = (item) => {
    soundEngine.playBubblePop();
    setSelectedPhoto(item);
  };

  const closePhoto = () => {
    soundEngine.playClick();
    setSelectedPhoto(null);
  };

  return (
    <section id="love-bubbles-section" className="section-block">
      <div className="section-header">
        <span className="eyebrow">Galeri Gelembung Cinta</span>
        <h2 className="section-title">Potongan Momen Favoritku</h2>
        <p className="section-desc">
          Klik salah satu gelembung love di bawah buat lihat foto dan pesan kecilnya.
        </p>
      </div>

      <div className="bubbles-grid">
        {CONFIG.bubblePhotos.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className="love-bubble-btn"
            style={{ animationDelay: `${idx * 0.45}s` }}
            onClick={() => openPhoto(item)}
            aria-label={`Buka foto ${item.date}`}
          >
            <svg viewBox="0 0 100 100" className="heart-svg">
              <defs>
                <clipPath id={`heart-clip-${item.id}`}>
                  <path d="M50 88 C20 66, 6 48, 6 30 C6 15, 18 6, 31 6 C40 6, 46 11, 50 18 C54 11, 60 6, 69 6 C82 6, 94 15, 94 30 C94 48, 80 66, 50 88 Z" />
                </clipPath>
              </defs>

              <image
                href={item.src}
                width="100"
                height="100"
                preserveAspectRatio="xMidYMid slice"
                clipPath={`url(#heart-clip-${item.id})`}
                onError={(e) => {
                  e.currentTarget.setAttribute('href', FALLBACK_IMG);
                }}
              />

              <path
                d="M50 88 C20 66, 6 48, 6 30 C6 15, 18 6, 31 6 C40 6, 46 11, 50 18 C54 11, 60 6, 69 6 C82 6, 94 15, 94 30 C94 48, 80 66, 50 88 Z"
                fill="none"
                stroke="#ffffff"
                strokeWidth="3.5"
              />
              <ellipse
                cx="30"
                cy="24"
                rx="9"
                ry="4.5"
                transform="rotate(-30 30 24)"
                fill="rgba(255,255,255,0.45)"
              />
            </svg>
            <span className="bubble-label">{item.date}</span>
          </button>
        ))}
      </div>

      {selectedPhoto && (
        <div
          className="modal-backdrop"
          onClick={closePhoto}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={closePhoto}
              aria-label="Tutup foto"
            >
              <X size={20} />
            </button>
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.caption}
              className="modal-img"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMG;
              }}
            />
            <div className="modal-caption">
              <span className="modal-tag">
                <Heart size={14} fill="currentColor" /> {selectedPhoto.date}
              </span>
              <p>{selectedPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}