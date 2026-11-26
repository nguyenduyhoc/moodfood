export default function Hero() {
  return (
    <section className="hero page-width" aria-labelledby="hero-title">
      <div className="hero-copy">
        <span className="eyebrow">
          <span className="status-dot" /> Một chút cảm xúc, một món thật ngon
        </span>
        <h1 id="hero-title">
          Hôm nay bạn
          <br />
          cảm thấy <span>thế nào?</span>
        </h1>
        <div className="hero-facts">
          <span>
            <b>180</b> món để khám phá
          </span>
          <i />
          <span>
            <b>3</b> nền ẩm thực
          </span>
          <i />
        </div>
      </div>
      <div
        className="hero-art"
        role="img"
        aria-label="Minh họa tô mì với trứng, rau và đũa, cùng những cảm xúc vui vẻ"
      >
        <span className="art-label art-label-top">
          <span>🥰</span> Món ngon, mood tốt
        </span>
        <span className="art-spark spark-one">✦</span>
        <span className="art-spark spark-two">✧</span>
        <svg className="bowl-art" viewBox="0 0 480 380" aria-hidden="true">
          <defs>
            <linearGradient id="bowl" x1="0" y1="0" x2="0.5" y2="1">
              <stop stopColor="#f5a878" />
              <stop offset="1" stopColor="#d65832" />
            </linearGradient>
            <linearGradient id="broth" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#e8b06c" />
              <stop offset="1" stopColor="#be793c" />
            </linearGradient>
          </defs>
          <ellipse
            cx="240"
            cy="323"
            rx="143"
            ry="19"
            fill="#8b633d"
            opacity=".12"
          />
          <path
            d="M86 193c9 84 58 126 154 126s145-42 154-126Z"
            fill="url(#bowl)"
          />
          <path
            d="M138 258c24 22 63 34 107 34"
            fill="none"
            stroke="#ffc6a0"
            strokeWidth="5"
            strokeLinecap="round"
            opacity=".7"
          />
          <ellipse cx="240" cy="193" rx="157" ry="76" fill="#ffe9c8" />
          <ellipse cx="240" cy="193" rx="140" ry="61" fill="url(#broth)" />
          <g fill="none" stroke="#ffe2a2" strokeWidth="7" strokeLinecap="round">
            <path d="M129 202c30-70 81-17 129-41s77 18 76 35" />
            <path d="M136 217c22-57 91-9 121-36s76 12 66 39" />
            <path d="M155 231c4-37 49-42 80-23s65 20 79-8" />
            <path d="M155 180c49-26 92 54 139 9" />
          </g>
          <g fill="#568456">
            <ellipse
              cx="141"
              cy="166"
              rx="18"
              ry="35"
              transform="rotate(-50 141 166)"
            />
            <ellipse
              cx="166"
              cy="153"
              rx="14"
              ry="33"
              transform="rotate(-25 166 153)"
            />
            <ellipse
              cx="183"
              cy="162"
              rx="14"
              ry="31"
              transform="rotate(10 183 162)"
            />
          </g>
          <path
            d="m131 162 40 28m-8-50 8 45"
            stroke="#9bbe7d"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <ellipse
            cx="286"
            cy="179"
            rx="41"
            ry="31"
            transform="rotate(-22 286 179)"
            fill="#fff9e6"
          />
          <ellipse cx="286" cy="179" rx="21" ry="19" fill="#f6b63f" />
          <ellipse cx="286" cy="175" rx="13" ry="9" fill="#ffcf60" />
          <g fill="#d16f45">
            <path d="M206 148q24-21 42 0l-7 15q-22 7-38-2Z" />
            <path d="M205 230q21-25 43-9l6 16q-23 17-48 8Z" />
          </g>
          <g fill="#3f7549">
            <rect
              x="195"
              y="186"
              width="8"
              height="15"
              rx="2"
              transform="rotate(25 195 186)"
            />
            <rect
              x="263"
              y="217"
              width="8"
              height="13"
              rx="2"
              transform="rotate(-25 263 217)"
            />
            <rect x="318" y="196" width="8" height="12" rx="2" />
            <rect x="233" y="176" width="7" height="12" rx="2" />
          </g>
          <path
            d="m330 155 103-108m-87 114 102-105"
            stroke="#765034"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M203 95c-13-13 14-20 0-35m35 37c-14-18 15-24 0-43m35 41c-12-13 13-19 0-33"
            stroke="#b5a28b"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            opacity=".55"
          />
        </svg>
        <span className="art-label art-label-bottom">
          <span className="tiny-bowl">🍜</span>
          <span>
            Không biết ăn gì?<b>Cứ để MoodFood!</b>
          </span>
          <span className="label-arrow">↗</span>
        </span>
      </div>
    </section>
  );
}
