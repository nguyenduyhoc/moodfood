import { moods } from '../data/options.js';

export default function MoodSelector({ value, onChange }) {
  return (
    <fieldset className="mood-fieldset">
      <legend><span className="step-number">01</span> Chọn tâm trạng của bạn <span className="legend-note">Không cần nghĩ quá nhiều nhé</span></legend>
      <div className="mood-grid">
        {moods.map((mood) => (
          <label key={mood.id} className={`mood-option ${value === mood.id ? 'selected' : ''}`}>
            <input type="radio" name="mood" value={mood.id} checked={value === mood.id} onChange={() => onChange(mood.id)} />
            <span className="selection-check" aria-hidden="true">✓</span>
            <span className="mood-emoji" aria-hidden="true">{mood.emoji}</span>
            <strong>{mood.label}</strong><small>{mood.hint}</small>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
