export const moods = [
  { id: 'happy', label: 'Vui vẻ', emoji: '😄', hint: 'Một ngày thật tuyệt' },
  { id: 'sad', label: 'Buồn một chút', emoji: '😢', hint: 'Cần chút vỗ về' },
  { id: 'angry', label: 'Bực bội', emoji: '😡', hint: 'Muốn đổi tâm trạng' },
  { id: 'tired', label: 'Mệt mỏi', emoji: '😴', hint: 'Nạp lại năng lượng' },
  { id: 'content', label: 'Thấy yêu đời', emoji: '🥰', hint: 'Tận hưởng hôm nay' },
  { id: 'undecided', label: 'Chưa biết nữa', emoji: '🤔', hint: 'Cứ để mình chọn' },
];

export const hungerOptions = [
  { id: 'light', label: 'Hơi đói', icon: '🥢' },
  { id: 'medium', label: 'Đói vừa', icon: '🍚' },
  { id: 'hearty', label: 'Rất đói', icon: '🍲' },
  { id: 'any', label: 'Tùy món', icon: '✨' },
];

export const budgets = [
  { id: 'under30', label: 'Dưới 30k', min: 0, max: 30000 },
  { id: '30to50', label: '30k – 50k', min: 30000, max: 50000 },
  { id: '50to100', label: '50k – 100k', min: 50000, max: 100000 },
  { id: 'over100', label: 'Trên 100k', min: 100000, max: Infinity },
  { id: 'any', label: 'Tùy giá', min: 0, max: Infinity },
];

export const cuisines = [
  { id: 'all', label: 'Tất cả', icon: '🌏' },
  { id: 'vietnamese', label: 'Việt Nam', icon: '🇻🇳' },
  { id: 'korean', label: 'Hàn Quốc', icon: '🇰🇷' },
  { id: 'japanese', label: 'Nhật Bản', icon: '🇯🇵' },
];

export const regions = { north: 'Miền Bắc', central: 'Miền Trung', south: 'Miền Nam' };
export const categories = {
  noodles: { label: 'Bún & mì', emoji: '🍜', color: 'peach' },
  rice: { label: 'Cơm', emoji: '🍚', color: 'sage' },
  soup: { label: 'Canh & súp', emoji: '🥣', color: 'sage' },
  hotpot: { label: 'Lẩu', emoji: '🍲', color: 'peach' },
  grilled: { label: 'Nướng', emoji: '🍢', color: 'sand' },
  fried: { label: 'Chiên giòn', emoji: '🍗', color: 'sand' },
  stirfried: { label: 'Xào', emoji: '🥘', color: 'peach' },
  snack: { label: 'Ăn nhẹ', emoji: '🥟', color: 'sand' },
  dessert: { label: 'Món ngọt', emoji: '🍡', color: 'pink' },
  drink: { label: 'Đồ uống', emoji: '🍵', color: 'sage' },
  seafood: { label: 'Hải sản', emoji: '🦐', color: 'pink' },
};
