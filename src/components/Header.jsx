export function BowlIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M7 19h26c-1.5 10-6.5 15-13 15S8.5 29 7 19Z" fill="currentColor" />
      <path d="M14 7v6m6-8v8m6-6v6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="header page-width">
      <a className="brand" href="#top" aria-label="MoodFood — về đầu trang">
        <span className="brand-icon"><BowlIcon /></span>
        <span>Mood<span className="brand-accent">Food</span><small>Your Mood, Your Food.</small></span>
      </a>
      <nav aria-label="Điều hướng chính">
        <a href="#how-it-works">Cách hoạt động</a>
        <a className="nav-cta" href="#selection">Khám phá món ăn <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}
