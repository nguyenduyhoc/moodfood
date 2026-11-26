import { forwardRef } from 'react';
import { moods, cuisines, budgets, hungerOptions } from '../data/options.js';
import FoodCard from './FoodCard.jsx';

const RecommendationResults = forwardRef(function RecommendationResults({ result, onRefresh, onRelax, onEdit }, ref) {
  const { items, eligibleCount, moodMatches, hungerMatches, preferences } = result;
  const mood = moods.find(({ id }) => id === preferences.mood);
  const canRefresh = eligibleCount > items.length;
  const filterDescription = preferences.budget === 'any'
    ? 'thuộc ẩm thực đã chọn, không giới hạn giá'
    : 'có khoảng giá giao với ngân sách và thuộc ẩm thực đã chọn';
  return (
    <section className="results" aria-labelledby="results-title">
      <div className="results-heading">
        <div><span className="eyebrow">THỰC ĐƠN DÀNH RIÊNG CHO BẠN</span><h2 ref={ref} tabIndex={-1} id="results-title">{items.length ? <>{items.length} món ngon, một chút cảm hứng <span aria-hidden="true">{mood.emoji}</span></> : 'Chưa tìm được món phù hợp'}</h2></div>
        {items.length > 0 && <button type="button" className="button-secondary" onClick={onRefresh} disabled={!canRefresh}><span aria-hidden="true">↻</span> Đổi gợi ý</button>}
      </div>
      <div className="result-summary"><span>{mood.emoji} {mood.label}</span><span>{hungerOptions.find(({ id }) => id === preferences.hunger).label}</span><span>{budgets.find(({ id }) => id === preferences.budget).label}</span><span>{cuisines.find(({ id }) => id === preferences.cuisine).label}</span><button type="button" onClick={onEdit}>Chỉnh sở thích ↗</button></div>
      <div role="status" className="result-status">
        {items.length === 10 ? `Đã chọn 10 món ${filterDescription}.` : items.length > 0 ? `Chỉ có ${eligibleCount} món ${filterDescription}. Không tự ý mở rộng bộ lọc.` : `Không có món nào ${filterDescription}. Thử thay đổi một bộ lọc bên dưới nhé.`}
        {items.length > 0 && (moodMatches < items.length || hungerMatches < items.length) && <span> Có {moodMatches}/{items.length} món hợp tâm trạng và {hungerMatches}/{items.length} món hợp mức đói; những món còn lại là lựa chọn để khám phá.</span>}
      </div>
      {items.length < 10 && <div className="filter-guidance"><span aria-hidden="true">💡</span><span>Muốn có thêm lựa chọn?</span>{preferences.cuisine !== 'all' && <button type="button" onClick={() => onRelax('cuisine', 'all')}>Thử tất cả ẩm thực</button>}{preferences.budget !== 'any' && <button type="button" onClick={() => onRelax('budget', 'any')}>Thử tùy giá</button>}<button type="button" onClick={onEdit}>Tự chỉnh bộ lọc</button></div>}
      {items.length > 0 ? <div className="food-grid">{items.map((food, index) => <FoodCard key={food.id} food={food} mood={preferences.mood} hunger={preferences.hunger} index={index} />)}</div> : <div className="empty-state"><span aria-hidden="true">🥢</span><h3>Đổi một chút, ngon hơn một chút</h3><p>Danh mục vẫn còn nhiều món ngon đang chờ.<br />Bạn có thể chọn ẩm thực khác hoặc tăng ngân sách.</p></div>}
      {items.length > 0 && <p className="results-footnote">{canRefresh ? 'Chưa thấy món muốn ăn? Đổi gợi ý để khám phá một lựa chọn khác.' : 'Đây là toàn bộ món phù hợp với bộ lọc. Hãy chỉnh sở thích để khám phá thêm.'}</p>}
    </section>
  );
});

export default RecommendationResults;
