import { useState } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function AudioControls() {
  const [bgmOn, setBgmOn] = useState(true);
  const [sfxOn, setSfxOn] = useState(true);

  const handleToggleBgm = () => {
    const next = soundEngine.toggleBgm();
    setBgmOn(next);
  };

  const handleToggleSfx = () => {
    const next = soundEngine.toggleSfx();
    setSfxOn(next);
    if (next) soundEngine.playClick();
  };

  return (
    <div className="audio-dock">
      <button
        type="button"
        className={`audio-pill ${bgmOn ? 'active' : ''}`}
        onClick={handleToggleBgm}
        title="Musik Latar"
      >
        <Music size={15} className={bgmOn ? 'spin-slow' : ''} />
        <span>{bgmOn ? 'Musik ON' : 'Musik OFF'}</span>
      </button>

      <button
        type="button"
        className={`audio-pill ${sfxOn ? 'active' : ''}`}
        onClick={handleToggleSfx}
        title="Efek Suara"
      >
        {sfxOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
        <span>{sfxOn ? 'SFX ON' : 'SFX OFF'}</span>
      </button>
    </div>
  );
}