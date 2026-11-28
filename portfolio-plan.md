# Genshin-Inspired Personal Portfolio

**Project Type:** Interactive personal portfolio website  
**Frontend:** React + Vite  
**Language:** JavaScript  
**Styling:** CSS  
**Animation:** GSAP + Framer Motion  
**Deployment:** Vercel

---

## 1. Project Vision

Build an immersive, Genshin Impact-inspired personal portfolio that presents my personality, skills, projects, interests, ambitions and life journey through an interactive game-inspired interface.

The website should recreate the atmosphere and UI experience of Genshin Impact while remaining a functional, responsive and accessible portfolio.

I will create and provide the illustrations and artwork used throughout the website.

## 2. Opening Sequence — Cinematic Intro

The website starts with a cinematic loading sequence.

### Animation sequence

1. Completely black background.
2. Scattered white four-pointed stars.
3. Stars have subtle glowing and twinkling animations.
4. A laptop appears in the center, viewed from the backside.
5. A loading bar appears at the bottom center.
6. The laptop rotates 180 degrees to reveal its screen.
7. The screen starts glowing bright white.
8. The camera zooms into the glowing screen.
9. The screen fills the viewport with white.
10. Transition into the actual portfolio.

**Requirements:**
- Smooth, cinematic animation.
- Proper animation timing.
- Loading progress indicator.
- Skip intro option.
- genshin music everywhere.
- Intro plays once per browser session.

**Technology:** GSAP, CSS transforms and React.

## 3. Main Portfolio Layout

### Layout approach: Hybrid continuous scrolling

The portfolio will use one continuous, vertically scrollable page containing distinct sections.

Each section can have its own visual environment and layout.

- Natural scrolling throughout the website.
- Full-screen introductory sections where appropriate.
- Content-heavy sections can extend beyond the viewport.
- Smooth scrolling when navigating through menus.
- No forced scrolling or artificial page-locking.
- Each section maintains a consistent Genshin-inspired visual identity.

### Persistent interface

The following elements remain available while navigating:

- Transparent navbar.
- Hamburger menu.
- Paimon menu.
- Floating Aether head.
- Social character switcher.

## 4. Navigation System

### Navbar

A transparent Genshin-inspired navigation bar containing selected portfolio shortcuts.

### Hamburger Menu (Paimon Menu)

Opens a menu containing the same navigation shortcuts available in the navbar.

Opens a sidebar containing the complete portfolio navigation.

The sidebar includes all sections, including Achievements.

All navigation elements should have smooth transitions and game-inspired visual effects.

## 5. Portfolio Sections (Menus)

### 5.1 Character — About Me

Contains:
- Personal introduction.
- Educational background.
- Personal details.
- Personality.
- Current status.

### 5.2 Wish — My Dream

Contains:
- Personal ambitions.
- Career aspirations.
- Long-term goals.
- Things I want to achieve.
- My vision for the future.

### 5.3 Adventurer's Handbook — Skills & Projects

Contains:
- Programming languages.
- Frameworks and technologies.
- Technical skills.
- Projects.
- GitHub repositories.
- Development experience.

### 5.4 Events — My Interests

Contains:
- Hobbies.
- Gaming.
- Creative interests.
- Activities.
- Other things I enjoy.

### 5.5 Battle Pass — My Life (Y1–Y90)

A visual timeline representing my life journey.

Contains:
- Academic milestones.
- Personal achievements.
- Experiences.
- Important projects.
- Future milestones.

The Y1–Y90 presentation will use a Genshin Battle Pass-inspired progression interface.

### 5.6 Achievements

Accessible through the Paimon menu.

Contains:
- Certificates.
- Awards.
- Accomplishments.
- Competition achievements.
- Important milestones.
- all previously mentioned menus

## 6. Floating Aether Companion

A floating Aether head remains visible as an independent interactive element.

### Controls

| Key | Movement |
|---|---|
| W | Up |
| A | Left |
| S | Down |
| D | Right |

### Behaviour

- Aether floats independently above the website.
- WASD controls only Aether's screen position.
- Normal website scrolling remains completely unaffected.
- Aether does not control navigation or scrolling.
- Smooth movement and idle floating animation.
- Movement restricted to viewport boundaries.
- Keyboard controls disabled when typing into input fields.
- Character remains independent of portfolio sections.

## 7. Social Character Switcher

A Genshin-inspired character-switching interface positioned around the right-center of the viewport.

It will contain shortcuts to:

- GitHub.
- LinkedIn.
- Instagram.
- Email.
- Other social profiles.

Each shortcut should have:
- Custom icon or illustration.
- Hover effects.
- Tooltip.
- Click interaction.
- External profile redirection where appropriate.

## 8. Visual Design Direction

The overall website should resemble the actual Genshin Impact game interface.

### Design principles

- Transparent navigation elements.
- Genshin-inspired typography.
- Game-style icons and illustrations.
- Subtle glowing effects.
- Smooth transitions.
- Atmospheric backgrounds.
- Consistent spacing and alignment.
- Custom artwork supplied by me.

Avoid making it look like a conventional developer portfolio with a Genshin skin.

The objective is to make the entire experience feel like a personal Genshin-inspired world.

## 9. Technical Stack

| Technology | Responsibility |
|---|---|
| React | Component-based application |
| Vite | Development and build tooling |
| JavaScript | Application logic |
| CSS | Layout, styling and effects |
| GSAP | Cinematic animations |
| Framer Motion | UI and menu transitions |
| Custom SVG/PNG assets | Illustrations and icons |

## 10. Proposed Project Structure

```text
portfolio/
│
├── public/
│   └── assets/
│       ├── characters/
│       ├── backgrounds/
│       ├── icons/
│       ├── illustrations/
│       └── audio/
│
├── src/
│   ├── components/
│   │   ├── Intro/
│   │   ├── Navbar/
│   │   ├── HamburgerMenu/
│   │   ├── PaimonMenu/
│   │   ├── Aether/
│   │   └── SocialSwitcher/
│   │
│   ├── sections/
│   │   ├── Character/
│   │   ├── Wish/
│   │   ├── Handbook/
│   │   ├── Events/
│   │   ├── BattlePass/
│   │   └── Achievements/
│   │
│   ├── hooks/
│   ├── assets/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
└── package.json
```

## 11. Development Roadmap

### Phase 1 — Cinematic Intro
- Set up React and Vite.
- Create star background.
- Implement laptop animation.
- Implement loading bar.
- Implement rotation and zoom.
- Add skip functionality.
- Implement session-based intro playback.

### Phase 2 — Main Environment
- Establish global styling.
- Create the main background.
- Set up continuous scrolling.
- Define section dimensions.
- Establish the visual design system.

### Phase 3 — Navigation
- Implement transparent navbar.
- Implement hamburger menu.
- Implement Paimon sidebar.
- Connect navigation to sections.
- Add transitions.

### Phase 4 — Aether Companion
- Add Aether artwork.
- Implement WASD movement.
- Implement viewport boundaries.
- Add idle animation.
- Ensure scrolling independence.

### Phase 5 — Portfolio Content
- Build Character.
- Build Wish.
- Build Handbook.
- Build Events.
- Build Battle Pass.
- Build Achievements.

### Phase 6 — Social Interface
- Create character switcher.
- Add social icons.
- Add tooltips and transitions.
- Connect external profiles.

### Phase 7 — Final Polish
- Integrate custom artwork.
- Add sound effects and optional music.
- Optimize animations.
- Implement responsive layouts.
- Test keyboard and touch interactions.
- Optimize loading performance.
- Deploy on Vercel.

## 12. Important Development Rules

1. Build incrementally. Do not generate the entire website in one step.
2. Keep components modular and maintainable.
3. Prioritize animation quality and performance.
4. Never compromise normal scrolling behaviour.
5. Aether movement must remain independent of scrolling.
6. All navigation shortcuts must work correctly.
7. Use custom artwork supplied for the project.
8. Make desktop the primary design target while maintaining mobile usability.
9. Test each phase before moving to the next.
10. Keep the website functional, not just visually impressive.

---

**Final Goal**

Create a memorable, interactive, Genshin Impact-inspired personal portfolio that feels like entering and exploring my own world.