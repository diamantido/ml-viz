const Home = () => {
  return (
    <>
      <section id="center">
        <div className="led-board bg-(--bg)">
          <h2 className="dot-matrix-text bg-[radial-gradient(circle,var(--accent)_1.5px,transparent_2.5px)] bg-size-[6px_6px]">
            Ido Diamant
          </h2>
        </div>
        <div className="hero"></div>
      </section>
      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs" className="flex justify-center align-center self-center">
          <h3>Coming soon</h3>
        </div>
        <div id="social bg-gray-200">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect</h2>
          <ul>
            <li>
              <a href="https://github.com/diamantido" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/in/ido-diamant" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#linkedin-icon"></use>
                </svg>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
};

export default Home;
