const SEARCH_BASE = 'https://www.google.com/maps/search/';

export function buildMapsSearchUrl(foodName, { area, coords } = {}) {
  const name = typeof foodName === 'string' ? foodName.trim() : '';
  const base = `${name} quán`.trim();
  const lat = Number(coords?.lat);
  const lng = Number(coords?.lng);
  if (coords && Number.isFinite(lat) && Number.isFinite(lng)) {
    return `${SEARCH_BASE}${encodeURIComponent(base)}/@${lat},${lng},15z`;
  }
  const place = typeof area === 'string' ? area.trim() : '';
  const query = place ? `${base} ${place}` : base;
  return `${SEARCH_BASE}?${new URLSearchParams({ api: '1', query })}`;
}
