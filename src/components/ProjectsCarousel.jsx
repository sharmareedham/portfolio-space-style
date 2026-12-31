
import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    number: '01',
    name: 'Online Interview Assistant',
    category: 'AI • WEB DEVELOPMENT',
    description:
      'An AI-powered interview preparation platform that generates technical and soft-skill questions and provides personalised feedback to help candidates improve.',
    technologies: ['React', 'Python', 'FastAPI', 'Google Gemini', 'SQL'],
    image: '/images/online-interview.png',
    liveDemo: 'https://online-interview-assistant.vercel.app/',
    github: 'https://github.com/sharmareedham/Online-Interview-Assistant'
  },
  {
    number: '02',
    name: 'BusDisha',
    category: 'TRANSPORTATION • WEB APPLICATION',
    description:
      'A bus information platform that helps passengers explore routes, stops and connections, making journey planning simpler and more convenient.',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'SQLite'],
    image: '/images/busdisha.png',
    liveDemo: 'https://busdisha.vercel.app/',
    github: 'https://github.com/sharmareedham/BusDisha'
  },
  {
    number: '03',
    name: 'RS Hotel',
    category: 'HOTEL WEBSITE',
    description:
      'A hotel website concept featuring room listings, accommodation details, amenities and location information for a smooth browsing experience.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/rs-hotel.png',
    liveDemo: 'https://rs-hotel.vercel.app/',
    github: 'https://github.com/sharmareedham/rs-hotel'
  },
  {
    number: '04',
    name: 'My Shop',
    category: 'E-COMMERCE',
    description:
      'An e-commerce website featuring product categories, product search, wishlist and shopping cart functionality for an easy online shopping experience.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/my-shop.png',
    liveDemo: 'https://rs-my-shop.vercel.app/',
    github: 'https://github.com/sharmareedham/my-shop'
  },
  {
    number: '05',
    name: 'Space Portfolio',
    category: 'PERSONAL PORTFOLIO',
    description:
      'An interactive personal portfolio built around a space-inspired experience to showcase my projects, technical skills and creative journey.',
    technologies: ['React', 'Three.js', 'Framer Motion', 'CSS'],
    image: '/images/space-portfolio.png',
    liveDemo: 'https://reedham-sharma-portfolio.vercel.app/',
    github: 'https://github.com/sharmareedham/portfolio-space-style'
  }
]

function ProjectsCarousel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const pointerStart = useRef(null)
  const wheelLock = useRef(false)
  const wheelTimer = useRef(null)

  const next = () => setActive(current => (current + 1) % projects.length)

  const previous = () =>
    setActive(current => (current - 1 + projects.length) % projects.length)

  useEffect(() => {
    if (paused) return

    const timer = setInterval(next, 4500)
    return () => clearInterval(timer)
  }, [paused])

  useEffect(() => {
    return () => clearTimeout(wheelTimer.current)
  }, [])

  const handlePointerDown = event => {
    if (event.target.closest('a, button')) return
    pointerStart.current = event.clientX
  }

  const handlePointerUp = event => {
    if (pointerStart.current === null) return

    const distance = event.clientX - pointerStart.current

    if (distance > 50) previous()
    if (distance < -50) next()

    pointerStart.current = null
  }

  const getOffset = index => {
    let offset = index - active

    if (offset > 2) offset -= projects.length
    if (offset < -2) offset += projects.length

    return offset
  }

  const handleWheel = event => {
    if (Math.abs(event.deltaX) < Math.abs(event.deltaY)) return
    if (Math.abs(event.deltaX) < 15 || wheelLock.current) return

    wheelLock.current = true

    if (event.deltaX > 0) next()
    else previous()

    wheelTimer.current = setTimeout(() => {
      wheelLock.current = false
    }, 650)
  }

  return (
    <div
      className="project-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onWheel={handleWheel}
      onPointerCancel={() => {
        pointerStart.current = null
      }}
    >
      <div className="project-carousel-stage">
        {projects.map((project, index) => {
          const offset = getOffset(index)

          return (
            <article
              key={project.name}
              className={`carousel-project-card ${
                offset === 0 ? 'active-card' : ''
              }`}
              style={{
                transform: `translateX(${offset * 68}%) scale(${
                  1 - Math.abs(offset) * 0.13
                })`,
                opacity:
                  Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.22,
                zIndex: 10 - Math.abs(offset),
                pointerEvents: offset === 0 ? 'auto' : 'none'
              }}
            >
              <div className="carousel-card-top">
                <span>
                  {project.number} / {project.category}
                </span>
                <span className="carousel-card-symbol">✧</span>
              </div>

              <div className="carousel-project-preview">
                <img
                  src={project.image}
                  alt={`${project.name} website screenshot`}
                  className="project-screenshot"
                />
              </div>

              <div className="carousel-project-info">
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map(tech => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-action-buttons">
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-action-btn live-demo-btn"
                  >
                    <span>Live Demo</span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-action-btn github-btn"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="github-icon"
                    >
                      <path
                        fill="currentColor"
                        d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.98 1.98 3.29 1.5.1-.72.4-1.22.72-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.24-5.1 5.52.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
                      />
                    </svg>
                    <span>GitHub</span>
                  </a>
                </div>

                <div className="carousel-card-footer">
                  <span>PROJECT {project.number} / 05</span>
                  <span>✦</span>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <button
        className="carousel-arrow carousel-prev"
        onClick={previous}
        aria-label="Previous project"
      >
        ‹
      </button>

      <button
        className="carousel-arrow carousel-next"
        onClick={next}
        aria-label="Next project"
      >
        ›
      </button>

      <div className="carousel-dots">
        {projects.map((project, index) => (
          <button
            key={project.name}
            className={active === index ? 'active-dot' : ''}
            onClick={() => setActive(index)}
            aria-label={`Show ${project.name}`}
          />
        ))}
      </div>
    </div>
  )
}

export default ProjectsCarousel
