import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Send,
  Heart,
  RotateCcw,
  Edit3,
  Mic,
  MicOff,
  Sparkles,
  Moon,
  Sun,
} from 'lucide-react';
import { CONFIG } from '../data/config';
import { soundEngine } from '../utils/soundEngine';
import ScratchVoucher from './ScratchVoucher';

function formatIndonesianDate(dateStr) {
  if (!dateStr) return '-';
  const parsed = new Date(`${dateStr}T00:00:00`);
  return parsed.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function launchFireworks() {
  const colors = ['#ff4d8d', '#ff9ebb', '#ffd166', '#ffffff', '#ff758f'];
  const bursts = [
    { delay: 0, origin: { x: 0.25, y: 0.6 }, count: 70 },
    { delay: 320, origin: { x: 0.75, y: 0.55 }, count: 70 },
    { delay: 680, origin: { x: 0.5, y: 0.48 }, count: 120 },
  ];

  bursts.forEach(({ delay, origin, count }) => {
    setTimeout(() => {
      confetti({
        particleCount: count,
        spread: 95,
        startVelocity: 38,
        origin,
        colors,
      });
    }, delay);
  });
}

export default function FinalSurprise({ datePlan, onEditPlan }) {
  const [candles, setCandles] = useState([true, true, true, true, true]);
  const [isDimmed, setIsDimmed] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState('');
  const [blowLevel, setBlowLevel] = useState(0);
  const [wishText, setWishText] = useState('');
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [loveCount, setLoveCount] = useState(0);

  const micStreamRef = useRef(null);
  const rafRef = useRef(null);
  const lastBlowRef = useRef(0);
  const candlesRef = useRef(candles);
  candlesRef.current = candles;

  const allOut = candles.every((lit) => !lit);
  const litCount = candles.filter(Boolean).length;

  const stopMic = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    setMicActive(false);
    setBlowLevel(0);
  };

  useEffect(() => {
    return () => stopMic();
  }, []);

  const blowCandle = (index) => {
    setCandles((prev) => {
      if (!prev[index]) return prev;
      soundEngine.playCandleBlow();
      const updated = prev.map((lit, i) => (i === index ? false : lit));

      if (updated.every((lit) => !lit)) {
        stopMic();
        setTimeout(() => {
          setIsDimmed(false);
          soundEngine.playGrandFinale();
          launchFireworks();
        }, 450);
      }
      return updated;
    });
  };

  const blowNextLitCandle = () => {
    const nextIdx = candlesRef.current.findIndex((lit) => lit);
    if (nextIdx !== -1) {
      blowCandle(nextIdx);
    }
  };

  const startMicBlow = async () => {
    setMicError('');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError('Browser ini belum mendukung mikrofon. Cukup tap lilinnya langsung ya!');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;

      const audioCtx = soundEngine.ensureContext();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);
      setIsDimmed(true);

      const detect = () => {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i += 1) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        setBlowLevel(Math.min(100, Math.round((avg / 75) * 100)));

        const now = Date.now();
        // Ambang batas suara tiupan
        if (avg > 44 && now - lastBlowRef.current > 420) {
          lastBlowRef.current = now;
          blowNextLitCandle();
        }

        if (candlesRef.current.some(Boolean)) {
          rafRef.current = requestAnimationFrame(detect);
        }
      };

      detect();
    } catch {
      setMicError('Izin mikrofon ditolak atau belum HTTPS. Nggak apa-apa, tap lilinnya langsung aja!');
    }
  };

  const relightCandles = () => {
    soundEngine.playClick();
    setCandles([true, true, true, true, true]);
    setIsDimmed(true);
  };

  const handleToggleEnvelope = () => {
    soundEngine.playEnvelope();
    setIsLetterOpen((prev) => !prev);
  };

  const triggerLoveShower = () => {
    soundEngine.playBubblePop();
    setLoveCount((c) => c + 1);
    confetti({
      particleCount: 45,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#ff4d8d', '#ff85b3', '#ffccd5'],
    });
  };

  const allDestinations = [
    ...datePlan.places,
    ...(datePlan.customPlace ? [datePlan.customPlace] : []),
  ];

  const buildWhatsappUrl = () => {
    const text = [
      `Halo sayang! Aku udah isi jadwal birthday date kita 💖`,
      ``,
      `📅 Tanggal: ${formatIndonesianDate(datePlan.date)}`,
      `⏰ Jam: ${datePlan.time} WIB`,
      `📍 Tujuan: ${allDestinations.join(', ')}`,
      datePlan.note ? `📝 Catatan: ${datePlan.note}` : '',
      wishText.trim() ? `✨ Harapan ultahku: ${wishText.trim()}` : '',
      ``,
      `Ditunggu ya! Jangan lupa kado voucher gosoknya 😆`,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="surprise-stack">
      {/* Overlay gelap dramatis saat ritual tiup lilin */}
      {isDimmed && <div className="candlelight-backdrop" />}

      {/* INTERAKSI 1: RITUAL TIUP LILIN DRAMATIS */}
      <div className={`glass-card surprise-card cake-ritual-card ${isDimmed ? 'in-spotlight' : ''}`}>
        <span className="eyebrow">Interaksi 1 • Ritual Make a Wish</span>
        <h2 className="section-title">
          {allOut
            ? 'Selamat Ulang Tahun! Semoga Doamu Terkabul ✨'
            : isDimmed
              ? `Pejamkan Mata, Berdoa, Lalu Tiup ${litCount} Lilin Ini!`
              : 'Waktunya Tiup Lilin Ulang Tahun 🎂'}
        </h2>

        {!allOut && (
          <div className="ritual-controls">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                soundEngine.playClick();
                setIsDimmed((prev) => !prev);
              }}
            >
              {isDimmed ? <Sun size={15} /> : <Moon size={15} />}
              {isDimmed ? 'Terangkan Layar' : 'Redupkan Lampu'}
            </button>

            {!micActive ? (
              <button type="button" className="btn-primary" onClick={startMicBlow}>
                <Mic size={16} /> Tiup Pakai Mikrofon
              </button>
            ) : (
              <button type="button" className="btn-secondary active-mic" onClick={stopMic}>
                <MicOff size={16} /> Matikan Mic
              </button>
            )}
          </div>
        )}

        {micActive && !allOut && (
          <div className="blow-meter-wrap">
            <span>Tiup ke arah mikrofon HP / laptopmu sekarang 💨</span>
            <div className="blow-meter-track">
              <div className="blow-meter-fill" style={{ width: `${blowLevel}%` }} />
            </div>
          </div>
        )}

        {micError && <p className="mic-note">{micError}</p>}

        <div className="cake-stage upgraded-cake">
          <div className="candles-row five-candles">
            {candles.map((isLit, idx) => (
              <button
                key={idx}
                type="button"
                className="candle-btn"
                onClick={() => blowCandle(idx)}
                aria-label={`Tiup lilin ${idx + 1}`}
              >
                <span className={`smoke-wisp ${!isLit ? 'rising' : ''}`} />
                <span className={`flame ${isLit ? 'lit' : 'out'}`} />
                <span className="candle-stick" />
              </button>
            ))}
          </div>
          <div className="cake-top-tier">
            <span className="strawberry">🍓</span>
            <span className="strawberry">🍓</span>
            <span className="strawberry">🍓</span>
          </div>
          <div className="cake-icing" />
          <div className="cake-body">
            <span>Happy B-Day!</span>
          </div>
          <div className="cake-plate" />
        </div>

        {!allOut ? (
          <p className="tap-hint">Atau sentuh langsung nyala api lilinnya satu per satu ✨</p>
        ) : (
          <div className="wish-box fade-in">
            <label htmlFor="wish-input">
              <Sparkles size={15} /> Tulis 1 harapan ulang tahunmu (opsional, ikut terkirim ke WA):
            </label>
            <input
              id="wish-input"
              type="text"
              className="styled-input"
              placeholder="Semoga tahun ini makin bahagia bareng kamu..."
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
            />
            <button type="button" className="btn-ghost" onClick={relightCandles}>
              <RotateCcw size={15} /> Nyalakan Lilin Lagi
            </button>
          </div>
        )}
      </div>

      {/* INTERAKSI 2: AMPLOP SURAT 3D */}
      <div className="glass-card surprise-card">
        <span className="eyebrow">Interaksi 2 • Pesan Rahasia</span>
        <h2 className="section-title">Sentuh Amplopnya Buat Membuka Surat</h2>

        <div className="envelope-stage">
          <button
            type="button"
            className={`envelope-3d ${isLetterOpen ? 'is-open' : ''}`}
            onClick={handleToggleEnvelope}
            aria-label="Buka amplop surat"
          >
            <div className="env-flap" />
            <div className="env-pocket" />
            <div className="env-seal">💌</div>
            <span className="env-cta">
              {isLetterOpen ? 'Tutup Amplop' : 'Tap untuk Buka'}
            </span>
          </button>

          {isLetterOpen && (
            <article className="letter-paper letter-slide-up">
              <h3>{CONFIG.loveLetter.greeting}</h3>
              {CONFIG.loveLetter.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <p className="letter-sign">— {CONFIG.loveLetter.signature}</p>
            </article>
          )}
        </div>
      </div>

      {/* INTERAKSI 3: KARTU GOSOK KADO RAHASIA */}
      <ScratchVoucher />

      {/* INTERAKSI 4: TIKET NGEDATE DIGITAL + KIRIM WA */}
      <div className="glass-card ticket-card">
        <div className="ticket-top">
          <span className="eyebrow">Official Birthday Date Pass</span>
          <h2 className="section-title">Tiket Ngedate Kita 🎟️</h2>
        </div>

        <div className="ticket-divider" />

        <div className="ticket-details">
          <div>
            <span className="detail-label">Tanggal</span>
            <strong>{formatIndonesianDate(datePlan.date)}</strong>
          </div>
          <div>
            <span className="detail-label">Jam</span>
            <strong>{datePlan.time} WIB</strong>
          </div>
          <div className="full-span">
            <span className="detail-label">Rencana Tujuan</span>
            <strong>{allDestinations.join(' • ')}</strong>
          </div>
          {datePlan.note && (
            <div className="full-span">
              <span className="detail-label">Catatan Khusus</span>
              <strong>{datePlan.note}</strong>
            </div>
          )}
          {wishText.trim() && (
            <div className="full-span">
              <span className="detail-label">Make a Wish</span>
              <strong>“{wishText.trim()}”</strong>
            </div>
          )}
        </div>

        <div className="ticket-actions">
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noreferrer"
            className="btn-primary full-width"
            onClick={() => soundEngine.playYes()}
          >
            <Send size={17} /> Kirim Jadwal & Harapan ke WhatsApp Aku
          </a>

          <div className="secondary-actions">
            <button type="button" className="btn-secondary" onClick={triggerLoveShower}>
              <Heart size={16} fill="currentColor" /> Kirim Cinta {loveCount > 0 ? `(${loveCount})` : ''}
            </button>

            <button type="button" className="btn-ghost" onClick={onEditPlan}>
              <Edit3 size={15} /> Ubah Jadwal
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}