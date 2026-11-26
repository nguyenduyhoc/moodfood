import goldenRetriever from '../assets/golden-retriever.svg';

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
          <span><b>180</b> món để khám phá</span>
          <i />
          <span><b>3</b> nền ẩm thực</span>
        </div>
      </div>
      <div className="hero-art">
        <span className="art-label art-label-top">
          <span aria-hidden="true">🐾</span> Có mình chọn món cùng bạn!
        </span>
        <span className="art-spark spark-one" aria-hidden="true">✦</span>
        <span className="art-spark spark-two" aria-hidden="true">✧</span>
        <img
          className="retriever-art"
          src={goldenRetriever}
          width="480"
          height="420"
          alt="Chú chó Golden Retriever lông vàng, đeo khăn xanh lam và mỉm cười bên chiếc bát có hình dấu chân."
          fetchPriority="high"
        />
        <span className="art-label art-label-bottom">
          <span className="tiny-bowl" aria-hidden="true">🍜</span>
          <span>Không biết ăn gì?<b>Cứ để MoodFood!</b></span>
          <span className="label-arrow" aria-hidden="true">↗</span>
        </span>
      </div>
    </section>
  );
}
