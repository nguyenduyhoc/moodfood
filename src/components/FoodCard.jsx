import StoreFinder from './StoreFinder.jsx';
import { categories, cuisines, regions, hungerOptions } from '../data/options.js';

const priceFormatter = new Intl.NumberFormat('vi-VN');

export default function FoodCard({ food, mood, hunger, index }) {
  const category = categories[food.category];
  const moodMatch = food.moods.includes(mood);
  const hungerMatch = hunger === 'any' || hunger === food.hungerLevel;
  return (
    <article className="food-card">
      <div className={`food-illustration ${category.color}`}>
        <span className="food-number">{String(index + 1).padStart(2, '0')}</span>
        <span className="food-emoji" aria-hidden="true">{category.emoji}</span>
        <span className="food-category">{category.label}</span>
      </div>
      <div className="food-card-body">
        <div className="food-origin">{cuisines.find(({ id }) => id === food.cuisine).label}{food.region && <> <span>·</span> {regions[food.region]}</>}</div>
        <h3>{food.name}</h3>
        <p>{food.description}</p>
        <div className="food-price">{priceFormatter.format(food.priceMin)} – {priceFormatter.format(food.priceMax)} <span>₫</span></div>
        <div className="food-tags"><span>{hungerOptions.find(({ id }) => id === food.hungerLevel).label}</span><span className={moodMatch && hungerMatch ? 'match-tag' : 'explore-tag'}>{moodMatch && hungerMatch ? '✦ Hợp gu bạn' : moodMatch ? 'Hợp tâm trạng' : 'Thử vị mới'}</span></div>
        <StoreFinder food={food} />
      </div>
    </article>
  );
}
