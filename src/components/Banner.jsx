const Banner = () => {
  return (
    <section className="banner">
      {/* DARK GRADIENT OVERLAY */}
      <div className="banner-overlay" />

      {/* CONTENT */}
      <div className="banner-content">
        <h1 className="banner-title">Game of Thrones</h1>

        <p className="banner-info">
          2019 • Action • Adventure • Drama
        </p>

        <p className="banner-description">
          Game of Thrones is about several noble families in the fictional land 
          of Westeros fighting brutally for control of the Iron Throne, while 
          an ancient supernatural threat rises in the North.
        </p>

        <div className="banner-buttons">
          <button className="btn-play">▶ Play</button>
          <button className="btn-info">ℹ More Info</button>
        </div>
      </div>
    </section>
  );
};

export default Banner;
