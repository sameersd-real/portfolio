
import "./Home.css";

function Home() {
  return (
    <main className="home">
      <div className="home-overlay" />

      <section className="home-content">
        <p className="home-eyebrow">
          WELCOME TO MY WORLD
        </p>

        <h1 className="home-title">
          Sameer
        </h1>

        <p className="home-subtitle">
          Computer Science Student · Developer · Creator
        </p>

        <p className="home-description">
          Exploring ideas, building things, and creating
          experiences through technology.
        </p>

        <a href="#featured-work" className="home-explore">
          <span>EXPLORE PORTFOLIO</span>
          <span className="home-arrow">→</span>
        </a>
      </section>

      <div className="home-location">
        MONDSTADT · CITY OF FREEDOM
      </div>
    </main>
  );
}

export default Home;
