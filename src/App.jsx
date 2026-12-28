import ShootingStars from './components/ShootingStars'
import './App.css'
import UniverseScene from './components/UniverseScene'

function App() {
  return (
    <div className="portfolio">
      {/* Space background and shooting stars */}
<div className="space-background">
  <ShootingStars />
</div>

{/* 3D Astronaut */}
<UniverseScene />

      {/* 3D Universe and Astronaut */}
      <UniverseScene />

      {/* HERO SECTION */}
      <main className="hero-section" id="top">

        {/* NAVIGATION */}
        <nav className="navbar">

          <a href="#top" className="nav-logo">
            REEDHAM.
          </a>

          <div className="nav-links">
            <a href="#top">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#journey">Journey</a>
          </div>

          <a href="#contact" className="hero-btn primary-btn">
            Let's Talk ↗
          </a>

        </nav>

        {/* INTRODUCTION */}
        <div className="hero-content">

          <p className="hero-greeting">
            ✦ WELCOME TO MY UNIVERSE
          </p>

          <h1 className="hero-title">
            Hi, I'm
            <br />
            <span className="name">
              Reedham Sharma.
            </span>
          </h1>

          <p className="hero-description">
            A creative mind with a passion for
            <span className="highlight"> code </span>
            and endless
            <span className="curiosity"> curiosity.</span>
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="hero-btn primary-btn">
              Explore My Work ↗
            </a>

            <a href="#contact" className="hero-btn secondary-btn">
              Let's Connect
            </a>

          </div>

        </div>

      </main>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">

        <div className="about-container">

          {/* Portrait */}
          <div className="about-visual">

            <div className="portrait-orbit orbit-one"></div>
            <div className="portrait-orbit orbit-two"></div>

            <div className="portrait-frame">
              <img
                src="/images/reedham-portrait.png"
                alt="Reedham Sharma"
                className="about-portrait"
              />
            </div>

            <div className="portrait-label">
              ✦ The person behind the code
            </div>

          </div>

          {/* Introduction */}
          <div className="about-content">

            <p className="about-eyebrow">
              ✦ BEYOND THE STARS
            </p>

            <h2 className="about-title">
              A little about
              <span> me.</span>
            </h2>

            <p className="about-text">
              Hey! I'm Reedham, a Computer Science student
              with a curious mind and a love for creating
              things with technology.
            </p>

            <p className="about-text">
              I enjoy exploring web development, experimenting
              with AI-powered ideas and turning what I learn
              into practical projects.
            </p>

            <p className="about-text">
              For me, every new skill is another opportunity
              to create something meaningful. I'm always
              learning, experimenting and discovering what's
              possible.
            </p>

            <div className="about-tags">
              <span>Curious Mind</span>
              <span>Creative Thinker</span>
              <span>Always Learning</span>
            </div>

          </div>

        </div>

      </section>

      {/* PROJECTS SECTION */}
      <section className="projects-section" id="projects">

        <div className="projects-heading">

          <p className="projects-eyebrow">
            ✦ MISSIONS COMPLETED
          </p>

          <h2 className="projects-title">
            Things I've <span>created.</span>
          </h2>

          <p className="projects-subtitle">
            A collection of ideas I've turned into
            working projects through curiosity and code.
          </p>

        </div>

        <div className="projects-grid">

          {/* PROJECT 1 */}
          <article className="project-card">

            <div className="project-number">01 / FEATURED</div>

            <div className="project-preview interview-preview">

              <span className="preview-icon">✦</span>

              <h3>AI Interview Assistant</h3>

              <p>Practice. Improve. Succeed.</p>

              <div className="preview-window">

                <span>INTERVIEW SESSION</span>

                <div className="preview-line"></div>
                <div className="preview-line short"></div>

                <span className="preview-status">
                  ● AI is evaluating...
                </span>

              </div>

            </div>

            <div className="project-info">

              <h3>Online Interview Assistant</h3>

              <p>
                An AI-powered platform that helps candidates
                prepare for interviews through technical and
                soft-skill questions with personalized feedback.
              </p>

              <div className="project-tags">
                <span>React</span>
                <span>Python</span>
                <span>FastAPI</span>
                <span>AI / GenAI</span>
                <span>SQL</span>
              </div>

              <div className="project-footer">
                <span>AI & Web Development</span>
                <span>↗</span>
              </div>

            </div>

          </article>

          {/* PROJECT 2 */}
          <article className="project-card">

            <div className="project-number">02 / FEATURED</div>

            <div className="project-preview bus-preview">

              <span className="preview-icon">✧</span>

              <h3>BusMitra</h3>

              <p>Your journey, made easier.</p>

              <div className="bus-route">
                <span>●</span>
                <div></div>
                <span>●</span>
              </div>

              <p className="route-label">
                Route information • Bus updates
              </p>

            </div>

            <div className="project-info">

              <h3>BusMitra</h3>

              <p>
                A roadways information platform designed
                to make bus journeys easier by bringing
                useful travel information together.
              </p>

              <div className="project-tags">
                <span>Web Development</span>
                <span>Transportation</span>
                <span>Bus Information</span>
              </div>

              <div className="project-footer">
                <span>Web Application</span>
                <span>↗</span>
              </div>

            </div>

          </article>

        </div>

      </section>

      {/* SKILLS SECTION */}
      <section className="skills-section" id="skills">

        <div className="skills-heading">

          <p className="skills-eyebrow">
            ✦ MY TECH UNIVERSE
          </p>

          <h2 className="skills-title">
            Tools of my <span>craft.</span>
          </h2>

          <p className="skills-subtitle">
            Technologies I'm exploring, learning and using
            to bring my ideas to life.
          </p>

        </div>

        <div className="skills-grid">

          <div className="skill-card">

            <div className="skill-card-top">
              <span>01</span>
              <span>⌘</span>
            </div>

            <h3>Programming Languages</h3>

            <p>The foundation behind my logic.</p>

            <div className="skill-list">
              <span>Python</span>
              <span>C</span>
              <span>C++</span>
              <span>Java</span>
              <span>JavaScript</span>
            </div>

          </div>

          <div className="skill-card">

            <div className="skill-card-top">
              <span>02</span>
              <span>✧</span>
            </div>

            <h3>Frontend Development</h3>

            <p>Building interactive experiences.</p>

            <div className="skill-list">
              <span>HTML</span>
              <span>CSS</span>
              <span>React</span>
              <span>JavaScript</span>
            </div>

          </div>

          <div className="skill-card">

            <div className="skill-card-top">
              <span>03</span>
              <span>◈</span>
            </div>

            <h3>Backend & Database</h3>

            <p>Making applications work behind the scenes.</p>

            <div className="skill-list">
              <span>Python</span>
              <span>FastAPI</span>
              <span>SQL</span>
              <span>MySQL</span>
            </div>

          </div>

          <div className="skill-card">

            <div className="skill-card-top">
              <span>04</span>
              <span>✦</span>
            </div>

            <h3>Exploring Next</h3>

            <p>Areas I want to grow into.</p>

            <div className="skill-list">
              <span>AI / ML</span>
              <span>Cybersecurity</span>
              <span>Generative AI</span>
              <span>MERN Stack</span>
            </div>

          </div>

        </div>

        <p className="skills-note">
          ✦ Always learning. Always experimenting.
        </p>

      </section>

      {/* EDUCATION & JOURNEY SECTION */}
      <section className="journey-section" id="journey">

        <div className="journey-heading">

          <p className="journey-eyebrow">
            ✦ MY JOURNEY SO FAR
          </p>

          <h2 className="journey-title">
            Every step has a <span>story.</span>
          </h2>

          <p className="journey-subtitle">
            Learning, experimenting and finding my own
            path through the world of technology.
          </p>

        </div>

        <div className="journey-timeline">

          {/* EDUCATION */}
          <div className="journey-item">

            <div className="journey-marker">01</div>

            <div className="journey-card">

              <span className="journey-category">
                EDUCATION
              </span>

              <h3>Bachelor of Technology</h3>

              <h4>Computer Science & Engineering</h4>

              <p>
                Shri Krishan Institute of Engineering
                and Technology, affiliated with
                Kurukshetra University.
              </p>

              <span className="journey-status">
                Currently Pursuing
              </span>

            </div>

          </div>

          {/* TECHNICAL LEARNING */}
          <div className="journey-item">

            <div className="journey-marker">02</div>

            <div className="journey-card">

              <span className="journey-category">
                EXPLORATION
              </span>

              <h3>Exploring Technology</h3>

              <h4>Learning beyond the classroom</h4>

              <p>
                Exploring programming, web development,
                databases and AI-powered technologies
                while strengthening my technical foundation.
              </p>

              <span className="journey-status">
                Always Learning
              </span>

            </div>

          </div>

          {/* PROJECTS */}
          <div className="journey-item">

            <div className="journey-marker">03</div>

            <div className="journey-card">

              <span className="journey-category">
                BUILDING
              </span>

              <h3>Turning Ideas into Projects</h3>

              <h4>Learning by creating</h4>

              <p>
                Working on projects like Online Interview
                Assistant and BusMitra, applying what I learn
                to build practical applications.
              </p>

              <span className="journey-status">
                Growing Through Experience
              </span>

            </div>

          </div>

        </div>

        <p className="journey-footer">
          ✦ This is only the beginning of my journey.
        </p>

      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">

        {/* Cosmic portal */}
        <div id="earth" className="contact-portal">

          <div className="portal-ring ring-one"></div>
          <div className="portal-ring ring-two"></div>
          <div className="portal-core"></div>

        </div>

        <div className="contact-content">

          <p className="contact-eyebrow">
            ✦ TRANSMISSION OPEN
          </p>

          <h2 className="contact-title">
            Have an idea?
            <br />
            <span>Let's make it happen.</span>
          </h2>

          <p className="contact-description">
            Whether it's an interesting project, a creative
            collaboration or just a conversation about technology,
            I'd love to hear from you.
          </p>

          <div className="contact-buttons">

            <a
              href="mailto:sharmareedham118@gmail.com"
              className="contact-btn contact-primary"
            >
              Send me an email ↗
            </a>

            <a
              href="https://www.linkedin.com/in/sharmareedham"
              target="_blank"
              rel="noreferrer"
              className="contact-btn contact-secondary"
            >
              Connect on LinkedIn ↗
            </a>

          </div>

          <p className="contact-footer">
            ✦ Thanks for exploring my universe.
          </p>

        </div>

      </section>

    </div>
  )
}

export default App
