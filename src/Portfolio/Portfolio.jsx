
import "./Portfolio.css";

const sections = [
  {
    id: "Game",
    image: "Game.jpg",
    number: "00",
    title: "Game",
    subtitle: "The person behind the journey",
    description:
      "Get to know me, my background, education and personality.",
  },
  {
    id: "character",
    image: "character.jpg",
    number: "01",
    title: "Character",
    subtitle: "The person behind the journey",
    description:
      "Get to know me, my background, education and personality.",
  },
  {
    id: "wish",
    image: "wish.jpg",
    number: "02",
    title: "Wish",
    subtitle: "A vision for the future",
    description:
      "My ambitions, dreams and the future I'm working towards.",
  },
  {
    id: "handbook",
    image: "handbook.jpg",
    number: "03",
    title: "Adventurer's Handbook",
    subtitle: "Skills, knowledge and creations",
    description:
      "My technical skills, projects and experiences.",
  },
  {
    id: "events",
    image: "events.jpg",
    number: "04",
    title: "Events",
    subtitle: "Beyond the ordinary",
    description:
      "My interests, hobbies and the things I enjoy.",
  },
  {
    id: "battle-pass",
    image: "battle-pass.jpg",
    number: "05",
    title: "Battle Pass",
    subtitle: "A journey through time",
    description:
      "My milestones, experiences and life timeline.",
  },
  {
    id: "achievements",
    image: "achievements.jpg",
    number: "06",
    title: "Achievements",
    subtitle: "Memories worth keeping",
    description:
      "Certificates, awards and accomplishments.",
  },
];

function Portfolio() {
  return (
    <main className="portfolio">
      {sections.map((section) => (
        <section
          className="portfolio-section"
          id={section.id}
          key={section.id}
          style={{
            backgroundImage: `url("/assets/backgrounds/${section.image}")`,
          }}
        >
          <div className="section-content">
            <span className="section-number">
              {section.number}
            </span>

            <p className="section-subtitle">
              {section.subtitle}
            </p>

            <h1>{section.title}</h1>

            <p className="section-description">
              {section.description}
            </p>
          </div>
        </section>
      ))}
    </main>
  );
}

export default Portfolio;
