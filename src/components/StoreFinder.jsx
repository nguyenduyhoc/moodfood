import { useId, useState } from 'react';
import { buildMapsSearchUrl } from '../utils/stores.js';

const LOCATION_ERROR = 'Không lấy được vị trí của bạn. Hãy nhập khu vực, ví dụ quận hoặc thành phố.';

export default function StoreFinder({ food }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [area, setArea] = useState('');
  const [coords, setCoords] = useState(null);
  const [status, setStatus] = useState('');
  const panelId = `${id}-panel`;
  const areaId = `${id}-area`;

  function useCurrentLocation() {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setStatus(LOCATION_ERROR);
      return;
    }
    setStatus('Đang lấy vị trí…');
    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude, longitude } }) => {
        setCoords({ lat: latitude, lng: longitude });
        setStatus('Đã dùng vị trí hiện tại của bạn.');
      },
      () => {
        setCoords(null);
        setStatus(LOCATION_ERROR);
      },
    );
  }

  function changeArea(event) {
    setArea(event.target.value);
    setCoords(null);
    setStatus('');
  }

  const hasPlace = Boolean(coords) || area.trim() !== '';
  const url = buildMapsSearchUrl(food.name, { area, coords });

  return (
    <div className="store-finder">
      <button type="button" className="store-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
        Tìm quán bán món này
      </button>
      {open && (
        <div className="store-panel" id={panelId}>
          <label htmlFor={areaId}>Khu vực (quận, thành phố…)</label>
          <input id={areaId} type="text" value={area} onChange={changeArea} placeholder="Ví dụ: Quận 1, TP.HCM" />
          <button type="button" className="store-location" onClick={useCurrentLocation}>Dùng vị trí hiện tại</button>
          <p className="store-status" role="status">{status}</p>
          {!hasPlace && <p className="store-note">Hãy thêm khu vực hoặc vị trí để kết quả gần bạn hơn.</p>}
          <a className="store-link" href={url} target="_blank" rel="noopener noreferrer">Mở Google Maps</a>
          <p className="store-note">Google Maps sẽ hiển thị quán, đánh giá và chỉ đường. MoodFood không lưu vị trí của bạn.</p>
        </div>
      )}
    </div>
  );
}
