import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';
import { CONFIG } from '../data/config';
import { soundEngine } from '../utils/soundEngine';

export default function ScratchVoucher() {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const width = canvas.width;
    const height = canvas.height;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#ff8fb8');
    grad.addColorStop(0.5, '#ffb7d2');
    grad.addColorStop(1, '#ff6ea3');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ Gosok Pakai Jari / Mouse ✨', width / 2, height / 2 - 4);
    ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Buka Bonus Kado Rahasia', width / 2, height / 2 + 20);
  }, []);

  const scratchAt = (clientX, clientY) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    soundEngine.playScratch();
    strokeCountRef.current += 1;

    // Cek persentase gosokan tiap 10 goresan agar hemat performa HP
    if (strokeCountRef.current % 10 === 0) {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      for (let i = 3; i < pixels.length; i += 16) {
        if (pixels[i] < 128) transparent += 1;
      }
      const ratio = transparent / (pixels.length / 16);
      if (ratio > 0.44) {
        setRevealed(true);
        soundEngine.playYes();
        confetti({
          particleCount: 70,
          spread: 75,
          origin: { y: 0.7 },
          colors: ['#ff4d8d', '#ffd166', '#ffffff', '#ff9ebb'],
        });
      }
    }
  };

  return (
    <div className="glass-card surprise-card">
      <span className="eyebrow">Interaksi 3 • Kartu Gosok Rahasia</span>
      <h2 className="section-title">Bonus Kado Spesial Buat Kamu</h2>
      <p className="section-desc">
        {revealed
          ? 'Yeay kebuka! Jangan lupa klaim pas kita ketemu ya 💖'
          : 'Gosok area pink di bawah buat lihat hadiah tambahan dari aku.'}
      </p>

      <div className="scratch-container">
        <div className="scratch-reward">
          <Sparkles size={20} className="reward-icon" />
          <h3>{CONFIG.scratchReward.title}</h3>
          <p>{CONFIG.scratchReward.desc}</p>
        </div>

        {!revealed && (
          <canvas
            ref={canvasRef}
            width={340}
            height={145}
            className="scratch-canvas"
            onPointerDown={(e) => {
              isDrawingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!isDrawingRef.current) return;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              isDrawingRef.current = false;
            }}
            onPointerCancel={() => {
              isDrawingRef.current = false;
            }}
          />
        )}
      </div>
    </div>
  );
}