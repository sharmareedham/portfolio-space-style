
import ShootingStars from './components/ShootingStars'
import './App.css'
import UniverseScene from './components/UniverseScene'
import StarCursor from './components/StarCursor'
import ProjectsCarousel from './components/ProjectsCarousel'
import SkillsAsteroids from './components/SkillsAsteroids'
import Certificates from './components/Certificates'
import './components/Certificates.css'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

function App() {
  return (
    <div className="portfolio">

      {/* SPACE BACKGROUND */}
      <div className="space-background">
        <ShootingStars />
      </div>

      {/* 3D UNIVERSE */}
      <UniverseScene />
      <StarCursor />

      {/* HERO SECTION */}
      <main className="hero-section" id="top">

        <nav className="navbar">
          <a href="#top" className="nav-logo">
            <span>&lt;RS&gt;</span> REEDHAM.
          </a>

          <div className="nav-links">
            <a href="#top">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#journey">Journey</a>
            <a href="#workflow">How We'll Work</a>
          </div>

          <a href="#contact" className="hero-btn primary-btn">
            Let's Talk ↗
          </a>
        </nav>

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
            <a
               href="/resume.pdf"
               target="_blank"
               rel="noreferrer"
               className="hero-btn secondary-btn resume-btn"
          >
              📄 Resume
           </a>
          </div>

        </div>
      </main>

      
      {/* ABOUT SECTION */}
      <section className="about-section" id="about">

        <div className="about-container">

          {/* PORTRAIT */}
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

          {/* INTRODUCTION */}
          <div className="about-content">

            <p className="about-eyebrow">
              ✦ BEYOND THE STARS
            </p>

            <h2 className="about-title">
              A little about
              <span> me.</span>
            </h2>

            <p className="about-text about-lead">
             A good website does more than look impressive. It loads
             quickly, makes sense at first glance and helps people do
             what they came to do. That's the standard I build towards.
            </p>

            <p className="about-text">
              I'm Reedham Sharma, a web developer in my final year of
              B.Tech in Computer Science and Engineering. I've interned
              at Solitaire Infosys, Mohali, and built projects including
              an online interview assistant powered by React, FastAPI
              and Google Gemini.
            </p>

            <p className="about-text">
               When we work together, you'll know the scope, timeline and
               price before development starts, and you'll see progress
               as your site takes shape.
            </p>

            <div className="about-tags">
               <span>Web Development</span>
               <span>Responsive Design</span>
               <span>React</span>
               <span>Open to Freelance</span>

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

        <ProjectsCarousel />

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

        <SkillsAsteroids />

        <p className="skills-note">
          ✦ Always learning. Always experimenting.
        </p>

      </section>

      {/* JOURNEY SECTION */}
      <section className="journey-section" id="journey">

        <div className="journey-heading">

          <p className="journey-eyebrow">
            ✦ MY JOURNEY SO FAR
          </p>

          <h2 className="journey-title">
            Every step has a <span>story.</span>
          </h2>

          <p className="journey-subtitle">
            From learning the fundamentals to building real-world
            projects, every experience takes me one step forward.
          </p>

        </div>

        <div className="journey-timeline">

          {/* EDUCATION */}
          <div className="journey-item">

            <div className="journey-marker">01</div>

            <div className="journey-card">

              <span className="journey-category">
                ✦ EDUCATION
              </span>

              <h3>Bachelor of Technology</h3>

              <h4>Computer Science & Engineering</h4>

              <p>
                Pursuing my B.Tech at Shri Krishan Institute
                of Engineering and Technology, affiliated with
                Kurukshetra University.
              </p>

              <span className="journey-status">
                Currently Pursuing
              </span>

            </div>
          </div>
          

    {/* MERN STACK INTERNSHIP */}
      <div className="journey-item">

        <div className="journey-marker">02</div>

         <div className="journey-card">

         <span className="journey-category">
          ✦ PROFESSIONAL EXPERIENCE
         </span>

         <h3>MERN Stack Internship</h3>

          <h4>Solitaire Infosys, Mohali</h4>

           <p>
             Gained practical exposure to full-stack web development
             through MERN Stack training, exploring modern web
             technologies and application development.
           </p>

          <span className="journey-status">
            Completed
          </span>

           </div>
         </div>


          {/* PROJECTS */}
          <div className="journey-item">

            <div className="journey-marker">03</div>

            <div className="journey-card">

              <span className="journey-category">
                ✦ CREATION & EXPLORATION
              </span>

              <h3>Turning Ideas into Projects</h3>

              <h4>Learning by building</h4>

              <p>
                Creating projects like Online Interview Assistant,
                BusMitra and other web experiences while exploring
                new technologies and strengthening my skills.
              </p>

              <span className="journey-status">
                Always Building
              </span>

            </div>
          </div>

          {/* FREELANCING */}
          <div className="journey-item">

            <div className="journey-marker">04</div>

            <div className="journey-card">

              <span className="journey-category">
                ✦ NEW BEGINNING
              </span>

              <h3>Beginning My Freelance Journey</h3>

              <h4>Turning skills into opportunities</h4>

              <p>
                Taking my first steps into freelancing, with a
                goal of working on real client projects, solving
                problems and creating meaningful digital experiences.
              </p>

              <span className="journey-status">
                Journey in Progress
              </span>

            </div>
          </div>

        </div>

        <p className="journey-footer">
          ✦ Every new experience is another chapter.
        </p>

      </section>

    
      
      {/* HOW WE'LL WORK - PLANETARY TIMELINE */}
      <section className="workflow-section" id="workflow">

        <div className="workflow-heading">
          <p className="workflow-eyebrow">✦ THE WAY WE CREATE</p>
          <h2 className="workflow-title">
            From idea <span>to orbit.</span>
          </h2>
          <p className="workflow-subtitle">
            Every great project follows a journey.
            Here's how we'll bring your idea to life.
          </p>
        </div>

        
<div className="workflow-universe">

  <div className="workflow-orbit orbit-a"></div>
  <div className="workflow-orbit orbit-b"></div>

  {[
    {
      number: '01',
      title: 'DISCOVERY',
      description: 'We discuss your idea, goals and requirements to understand exactly what you need.',
      position: 'planet-discovery',
      color: 'discovery'
    },
    {
      number: '02',
      title: 'PLANNING',
      description: 'We finalize project features, scope, timeline and pricing before development.',
      position: 'planet-planning',
      color: 'planning'
    },
    {
      number: '03',
      title: 'DEVELOPMENT',
      description: 'I design and build your solution, sharing progress as your idea comes to life.',
      position: 'planet-development',
      color: 'development'
    },
    {
      number: '04',
      title: 'DELIVERY',
      description: 'Testing, final refinements, deployment and project handover.',
      position: 'planet-delivery',
      color: 'delivery'
    },
    {
      number: '05',
      title: 'SUPPORT',
      description: 'Feedback, fixes and agreed maintenance even after the project is delivered.',
      position: 'planet-support',
      color: 'support'
    }
  ].map((step) => (
    <div
      className={`interactive-planet ${step.position} ${step.color}`}
      key={step.number}
      tabIndex={0}
      role="group"
      aria-label={`${step.number}: ${step.title}`}
    >
      <div className="planet-inner">
        {/* Number and name stay visible while the planet is small */}
        <div className="planet-label">
          <span className="planet-number">{step.number}</span>
          <span className="planet-name">{step.title}</span>
        </div>

        {/* Full details appear when the planet is hovered or focused */}
        <div className="planet-information">
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </div>
      </div>
    </div>
  ))}

  <div className="workflow-decoration decor-one"></div>
  <div className="workflow-decoration decor-two"></div>
  <div className="workflow-decoration decor-three"></div>

</div>


        <p className="workflow-footer">
          ✦ Your idea. Our collaboration. One finished mission.
        </p>

      </section>
     
     <Certificates />

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">

       {/* Keep this for the 3D universe landing animation */}
       <div id="earth" className="planet-spot"></div>

       <div className="contact-content">

          <p className="contact-eyebrow">
            ✦ THE NEXT CHAPTER STARTS HERE
          </p>

          <h2 className="contact-title">
            Let's create something
            <br />
            <span>beyond the ordinary.</span>
          </h2>

          <p className="contact-description">
            Have an idea, a project or an opportunity in mind?
            I'm always open to meaningful collaborations and
            interesting conversations.
          </p>

           <div className="cx-grid">
  {/* LEFT CARD */}
  <div className="cx-card">
    <h3>Let's connect.</h3>
    <p className="cx-text">
      I'd love to hear what you're working on.
      Reach out through any of these channels.
    </p>

    <div className="cx-row">
      <span className="cx-icon">✉</span>
      <div className="cx-info">
        <small>EMAIL ADDRESS</small>
        <a href="mailto:sharmareedham118@gmail.com">sharmareedham118@gmail.com</a>
      </div>
      <button
        type="button"
        className="cx-copy"
        aria-label="Copy email address"
        onClick={(e) => {
          const button = e.currentTarget
          navigator.clipboard.writeText('sharmareedham118@gmail.com').then(() => {
            button.textContent = '✓'
            setTimeout(() => (button.textContent = '⧉'), 2000)
          })
        }}
      >
        ⧉
      </button>
    </div>

    <div className="cx-row">
      <span className="cx-icon">⌖</span>
      <div className="cx-info">
        <small>LOCATION</small>
        <span>Kurukshetra, Haryana, India</span>
      </div>
    </div>

    <div className="cx-row">
      <span className="cx-icon">⌘</span>
      <div className="cx-info">
        <small>SOCIAL &amp; PROFESSIONAL LINKS</small>
        <div className="cx-chips">
          <a href="https://github.com/sharmareedham" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
          <a href="https://www.linkedin.com/in/sharmareedham" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
        </div>
      </div>
    </div>

    <div className="cx-points">
      <div className="cx-point">
        <span>✓</span>
        <div>
          <strong>100% Code Ownership</strong>
          <small>You get the full source code</small>
        </div>
         </div>
           <div className="cx-point">
            <span>⚙</span>
           <div>
             <strong>Modern Tech Stack</strong>
             <small>React, JavaScript, Node.js &amp; Python</small>
            </div>
           </div>
                <div className="cx-point">
                <span>▣</span>
            <div>
              <strong>Responsive Design</strong>
                <small>Built for phones and laptops</small>
            </div>
           </div>
            <div className="cx-point">
                 <span>↻</span>
              <div>
                    <strong>Bug Fix Support</strong>
                    <small>Free fixes for 15 days after delivery</small>
               </div>
             </div>
            </div>
          </div>

        {/* RIGHT CARD */}
           <div className="cx-card cx-project">
               <span className="contact-card-eyebrow">✦ HAVE SOMETHING IN MIND?</span>
                <h3>Have a project worth exploring?</h3>
             <p className="cx-text">
                From web development to creative digital ideas,
                let's turn possibilities into something real.
             </p>
              <a
                href="mailto:sharmareedham118@gmail.com?subject=Let's%20Work%20Together"
                      className="cx-send"
               >
                Send me an email ↗
              </a>
             <span className="contact-availability">✦ Open to freelance opportunities</span>
           </div>
         </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="site-footer">

        <div className="footer-signature">
          &lt;/RS&gt;
        </div>

        <p className="footer-description">
          Building ideas with curiosity, creativity and code.
        </p>

        <div className="footer-socials">

          <a
            href="https://github.com/sharmareedham"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub /> GitHub

          </a>

          <a
            href="https://www.linkedin.com/in/sharmareedham"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
        
            <FaLinkedin /> LinkedIn

          </a>

          <a
            href="mailto:sharmareedham118@gmail.com"
            aria-label="Email"
          >
           
            <FaEnvelope /> Email
          </a>

        </div>
        <p className="asset-credit">
         3D model adapted and animated for this portfolio ·
          <a href="https://skfb.ly/pPBUM" target="_blank" rel="noopener noreferrer">
           Astronaut by Jungle Jim
          </a>
           · Licensed under{' '}
          <a
             href="https://creativecommons.org/licenses/by/4.0/"
             target="_blank"
              rel="noopener noreferrer"
          >
             CC BY 4.0
           </a>
         </p>

        <div className="footer-bottom">
          <span>© 2026 Reedham Sharma. All rights reserved.</span>
          <span>✦ Crafted with curiosity and code.</span>
        </div>

      </footer>


    </div>
  )
}

export default App
