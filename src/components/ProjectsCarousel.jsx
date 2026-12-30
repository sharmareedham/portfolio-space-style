
import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    number: '01',
    name: 'Online Interview Assistant',
    category: 'AI • WEB DEVELOPMENT',
    description: 'An AI-powered interview preparation platform that asks technical and soft-skill questions and provides personalised feedback.',
    technologies: ['React', 'Python', 'FastAPI', 'GenAI', 'SQL'],
    symbol: '✧',
    preview: 'INTERVIEW SESSION',
    detail: 'Practice. Improve. Succeed.'
  },
  {
    number: '02',
    name: 'BusMitra',
    category: 'WEB APPLICATION',
    description: 'A roadways information platform designed to make bus journeys easier by bringing useful travel information together.',
    technologies: ['Web Development', 'Transportation', 'Bus Information'],
    symbol: '⌁',
    preview: 'YOUR JOURNEY',
    detail: 'Your journey, made easier.'
  },
  {
    number: '03',
    name: 'RS Hotel',
    category: 'HOTEL WEBSITE',
    description: 'A hotel website concept showcasing rooms, accommodation details and a welcoming online experience for guests.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    symbol: '✦',
    preview: 'WELCOME TO RS HOTEL',
    detail: 'Discover your perfect stay.'
  },
  {
    number: '04',
    name: 'My Shop',
    category: 'E-COMMERCE',
    description: 'An e-commerce platform concept designed to showcase products and provide a simple online shopping experience.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    symbol: '◇',
    preview: 'ONLINE STORE',
    detail: 'A little space for everything.'
  },
  {
    number: '05',
    name: 'Space Portfolio',
    category: 'PERSONAL PORTFOLIO',
    description: 'My personal portfolio, built around an interactive space experience to showcase my projects, skills and journey.',
    technologies: ['React', 'Three.js', 'Framer Motion', 'CSS'],
    symbol: '✧',
    preview: 'WELCOME TO MY UNIVERSE',
    detail: 'A journey through creativity and code.'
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

  const handlePointerDown = (event) => {
    pointerStart.current = event.clientX
  }

  const handlePointerUp = (event) => {
    if (pointerStart.current === null) return

    const distance = event.clientX - pointerStart.current

    if (distance > 50) previous()
    if (distance < -50) next()

    pointerStart.current = null
  }

  const getOffset = (index) => {
    let offset = index - active

    if (offset > 2) offset -= projects.length
    if (offset < -2) offset += projects.length

    return offset
  }
 const handleWheel = (event) => {
  if (Math.abs(event.deltaX) < Math.abs(event.deltaY)) return
  if (Math.abs(event.deltaX) < 15 || wheelLock.current) return

  wheelLock.current = true

  if (event.deltaX > 0) {
    next()
  } else {
    previous()
  }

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
      onPointerCancel={() => { pointerStart.current = null }}
    >
      <div className="project-carousel-stage">
        {projects.map((project, index) => {
          const offset = getOffset(index)

          return (
            <article
              key={project.name}
              className={`carousel-project-card ${offset === 0 ? 'active-card' : ''}`}
              style={{
                transform: `translateX(${offset * 68}%) scale(${1 - Math.abs(offset) * 0.13})`,
                opacity: Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.22,
                zIndex: 10 - Math.abs(offset),
                pointerEvents: offset === 0 ? 'auto' : 'none'
              }}
            >
              <div className="carousel-card-top">
                <span>{project.number} / {project.category}</span>
                <span className="carousel-card-symbol">{project.symbol}</span>
              </div>

              <div className="carousel-project-preview">
                <span className="preview-label">{project.preview}</span>
                <div className="preview-orbit">{project.symbol}</div>
                <p>{project.detail}</p>
              </div>

              <div className="carousel-project-info">
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map(tech => (
                    <span key={tech}>{tech}</span>
                  ))}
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
