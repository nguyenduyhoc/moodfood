import { useEffect, useRef, useState } from 'react';
import Header, { BowlIcon } from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import MoodSelector from './components/MoodSelector.jsx';
import PreferenceFilters from './components/PreferenceFilters.jsx';
import RecommendationResults from './components/RecommendationResults.jsx';
import { foods } from './data/foods.js';
import { recommendFoods } from './utils/recommendation.js';

const initialPreferences = { mood: 'happy', hunger: 'medium', budget: '30to50', cuisine: 'all' };

export default function App() {
  const [preferences, setPreferences] = useState(initialPreferences);
  const [result, setResult] = useState(null);
  const resultsTitle = useRef(null);
  const selectionTitle = useRef(null);

  useEffect(() => {
    if (result && resultsTitle.current) {
      resultsTitle.current.focus({ preventScroll: true });
      resultsTitle.current.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    }
  }, [result]);

  function changePreference(key, value) {
    setPreferences((current) => ({ ...current, [key]: value }));
    setResult(null);
  }

  function findFood(event) {
    event.preventDefault();
    setResult({ ...recommendFoods(foods, preferences), preferences: { ...preferences } });
  }

  function refresh() {
    setResult({ ...recommendFoods(foods, result.preferences, { previousIds: result.items.map(({ id }) => id) }), preferences: result.preferences });
  }

  function relax(key, value) {
    const next = { ...preferences, [key]: value };
    setPreferences(next);
    setResult({ ...recommendFoods(foods, next), preferences: next });
  }

  function edit() {
    selectionTitle.current.focus({ preventScroll: true });
    selectionTitle.current.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  }

  return (
    <div id="top">
      <a className="skip-link" href="#selection">Đến phần chọn món</a>
      <Header />
      <main>
        <Hero />
        <div className="page-width">
          <section id="selection" className="selection-section" aria-labelledby="selection-title">
            <div className="section-heading"><div><span className="eyebrow">BỮA TIẾP THEO, THEO CÁCH CỦA BẠN</span><h2 id="selection-title" ref={selectionTitle} tabIndex={-1}>Một món ngon bắt đầu từ bạn.</h2></div><span className="selection-time">✦ Chỉ mất 30 giây</span></div>
            <form onSubmit={findFood}>
              <MoodSelector value={preferences.mood} onChange={(value) => changePreference('mood', value)} />
              <PreferenceFilters preferences={preferences} onChange={changePreference} />
              <div className="submit-row"><p>Không cần đăng nhập.<br /><span>Chỉ cần một chiếc bụng và một tâm trạng.</span></p><button className="button-primary" type="submit"><BowlIcon /> Tìm món cho mình <span aria-hidden="true">→</span></button></div>
            </form>
          </section>
          {result ? <RecommendationResults ref={resultsTitle} result={result} onRefresh={refresh} onRelax={relax} onEdit={edit} /> : <div className="before-results"><span aria-hidden="true">✧</span><p>Món ngon của bạn đang chờ.<br /><strong>Chọn cảm xúc, để phần còn lại cho MoodFood.</strong></p></div>}
          <section id="how-it-works" className="how-it-works" aria-labelledby="how-title"><div><span className="eyebrow">ĐƠN GIẢN VẬY THÔI</span><h2 id="how-title">Ít đắn đo.<br />Nhiều ngon miệng.</h2></div><ol><li><span>01</span><div><h3>Lắng nghe cảm xúc</h3><p>Chọn tâm trạng và sở thích của bạn lúc này.</p></div></li><li><span>02</span><div><h3>Khám phá 10 món ngon</h3><p>Gợi ý từ 180 món Việt, Hàn và Nhật, ngay trên thiết bị.</p></div></li><li><span>03</span><div><h3>Chọn món bạn thích</h3><p>Chưa ưng? Đổi gợi ý và thử một hương vị mới.</p></div></li></ol></section>
        </div>
      </main>
      <footer className="page-width footer"><div className="footer-top"><span className="footer-brand"><BowlIcon /> MoodFood</span><span>Ăn ngon một chút. Yêu đời một chút.</span><a href="#top">Về đầu trang ↑</a></div><p>Gợi ý theo tâm trạng mang tính giải trí, không phải lời khuyên khoa học hay y tế. Giá là ước tính, không phải giá nhà hàng theo thời gian thực.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} MoodFood · Your Mood, Your Food.</span><span>Không tài khoản · Không lưu dữ liệu cá nhân</span></div></footer>
    </div>
  );
}
