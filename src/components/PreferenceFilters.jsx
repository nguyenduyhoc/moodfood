import { hungerOptions, budgets, cuisines } from '../data/options.js';

function OptionGroup({ name, title, icon, options, value, onChange }) {
  return (
    <fieldset className="preference-group">
      <legend><span aria-hidden="true">{icon}</span> {title}</legend>
      <div className="option-grid">
        {options.map((option) => (
          <label className={`choice ${value === option.id ? 'selected' : ''}`} key={option.id}>
            <input type="radio" name={name} value={option.id} checked={value === option.id} onChange={() => onChange(name, option.id)} />
            {option.icon && <span aria-hidden="true">{option.icon}</span>} {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function PreferenceFilters({ preferences, onChange }) {
  return (
    <div className="preferences">
      <h3><span className="step-number">02</span> Thêm một chút sở thích</h3>
      <div className="preference-columns">
        <OptionGroup name="hunger" title="Bạn đói đến mức nào?" icon="◔" options={hungerOptions} value={preferences.hunger} onChange={onChange} />
        <OptionGroup name="budget" title="Ngân sách mỗi món" icon="◇" options={budgets} value={preferences.budget} onChange={onChange} />
        <OptionGroup name="cuisine" title="Hôm nay ăn món nước nào?" icon="◎" options={cuisines} value={preferences.cuisine} onChange={onChange} />
      </div>
      <p className="budget-note">Giá tham khảo theo phần (lẩu theo nồi). {preferences.budget === 'any' ? 'Tùy giá: không giới hạn giá món ăn.' : 'Món được chọn khi khoảng giá giao với ngân sách.'} Giá thực tế có thể khác.</p>
    </div>
  );
}
