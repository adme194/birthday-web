import { useState } from 'react';
import { Calendar, Clock, MapPin, ArrowLeft, Sparkles } from 'lucide-react';
import { CONFIG } from '../data/config';
import { soundEngine } from '../utils/soundEngine';

const TIME_PRESETS = ['10:00', '13:30', '16:30', '19:00'];

export default function DatePlanner({ initialPlan, onBack, onSubmit }) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [date, setDate] = useState(initialPlan.date || todayStr);
  const [time, setTime] = useState(initialPlan.time || '16:30');
  const [selectedPlaces, setSelectedPlaces] = useState(initialPlan.places || []);
  const [customPlace, setCustomPlace] = useState(initialPlan.customPlace || '');
  const [note, setNote] = useState(initialPlan.note || '');
  const [error, setError] = useState('');

  const togglePlace = (label) => {
    soundEngine.playSelect();
    setSelectedPlaces((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !time) {
      soundEngine.playDodge();
      setError('Pilih tanggal dan jam dulu ya sayang.');
      return;
    }
    if (selectedPlaces.length === 0 && !customPlace.trim()) {
      soundEngine.playDodge();
      setError('Pilih minimal 1 tujuan atau tulis tempat yang kamu mau.');
      return;
    }

    setError('');
    onSubmit({
      date,
      time,
      places: selectedPlaces,
      customPlace: customPlace.trim(),
      note: note.trim(),
    });
  };

  return (
    <section className="glass-card planner-card">
      <button type="button" className="btn-ghost back-btn" onClick={onBack}>
        <ArrowLeft size={16} /> Kembali
      </button>

      <div className="planner-header">
        <span className="eyebrow">Yeay, Kamu Bilang Iya! 🎉</span>
        <h2 className="section-title">Atur Jadwal Ngedate Kita</h2>
        <p className="section-desc">
          Hari spesial ini kamu bosnya. Tentukan kapan dan mau kemana aja!
        </p>
      </div>

      <form onSubmit={handleSubmit} className="planner-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date-input">
              <Calendar size={16} /> Tanggal Berapa?
            </label>
            <input
              id="date-input"
              type="date"
              min={todayStr}
              value={date}
              onChange={(e) => {
                soundEngine.playClick();
                setDate(e.target.value);
              }}
              className="styled-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="time-input">
              <Clock size={16} /> Jam Berapa?
            </label>
            <input
              id="time-input"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="styled-input"
            />
            <div className="time-chips">
              {TIME_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`chip-btn ${time === preset ? 'selected' : ''}`}
                  onClick={() => {
                    soundEngine.playSelect();
                    setTime(preset);
                  }}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="form-group">
          <label>
            <MapPin size={16} /> Mau Kemana Aja? (Bisa pilih lebih dari satu)
          </label>
          <div className="places-grid">
            {CONFIG.datePlaces.map((place) => {
              const isSelected = selectedPlaces.includes(place.label);
              return (
                <button
                  key={place.id}
                  type="button"
                  className={`place-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => togglePlace(place.label)}
                >
                  <span className="place-emoji">{place.emoji}</span>
                  <span>{place.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="custom-place">Atau ada tempat impian lain? (Opsional)</label>
          <input
            id="custom-place"
            type="text"
            placeholder="Contoh: Beli gelato, main ke pantai, dll..."
            value={customPlace}
            onChange={(e) => setCustomPlace(e.target.value)}
            className="styled-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="extra-note">Request khusus / dresscode? (Opsional)</label>
          <textarea
            id="extra-note"
            rows="2"
            placeholder="Contoh: Pakai baju warna senada ya, atau bawa kamera!"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="styled-input"
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="btn-primary full-width">
          Kunci Jadwal & Buka Kejutan Akhir <Sparkles size={18} />
        </button>
      </form>
    </section>
  );
}