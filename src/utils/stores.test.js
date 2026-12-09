import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMapsSearchUrl } from './stores.js';

const queryOf = (url) => new URL(url).searchParams.get('query');

test('area is added to the search query and Vietnamese text round-trips', () => {
  const url = buildMapsSearchUrl('Bún bò Huế', { area: ' Quận 1, TP.HCM ' });
  assert.ok(url.startsWith('https://www.google.com/maps/search/?api=1&query='));
  assert.equal(queryOf(url), 'Bún bò Huế quán Quận 1, TP.HCM');
  assert.ok(!url.includes('ế'));
  assert.ok(!/key=/.test(url));
});

test('coordinates appear in the URL', () => {
  const url = buildMapsSearchUrl('Phở bò', { coords: { lat: 10.77, lng: 106.69 } });
  assert.ok(url.includes('/@10.77,106.69,15z'));
  assert.ok(url.includes(encodeURIComponent('Phở bò quán')));
});

test('empty or whitespace area searches the dish alone', () => {
  for (const area of [undefined, '', '   ', null, 5]) {
    assert.equal(queryOf(buildMapsSearchUrl('Cà phê sữa', { area })), 'Cà phê sữa quán');
  }
  assert.equal(queryOf(buildMapsSearchUrl('Cà phê sữa')), 'Cà phê sữa quán');
});

test('invalid coordinates fall back to the area and odd input does not throw', () => {
  const url = buildMapsSearchUrl('Bánh mì', { area: 'Hà Nội', coords: { lat: NaN, lng: 1 } });
  assert.equal(queryOf(url), 'Bánh mì quán Hà Nội');
  assert.doesNotThrow(() => buildMapsSearchUrl(undefined, null));
  assert.doesNotThrow(() => buildMapsSearchUrl(null, { coords: null }));
});
