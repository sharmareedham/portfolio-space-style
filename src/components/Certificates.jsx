
const certificates = [
  {
    number: '01',
    issuer: 'SOLITAIRE',
    title: 'MERN Stack Development Internship',
    description: 'Practical experience and learning in MERN Stack development.',
    status: 'Certificate Awaited',
    pending: true,
    color: 'purple',
  },
  {
    number: '02',
    issuer: 'AI FOR TECHIES',
    title: '30-Day Python Using AI Workshop',
    description: 'Learning Python programming with AI-assisted development.',
    file: '/certificates/python-ai-workshop.pdf',
    color: 'cyan',
  },
  {
    number: '03',
    issuer: 'OPSWAT ACADEMY',
    title: 'Introduction to Critical Infrastructure Protection',
    description: 'Learning the fundamentals of critical infrastructure protection.',
    file: '/certificates/opswat-cip.pdf',
    color: 'blue',
  },
  {
    number: '04',
    issuer: 'CISCO NETWORKING ACADEMY',
    title: 'Introduction to Cybersecurity',
    description: 'Foundational knowledge of cyber threats, vulnerabilities and defence.',
    file: '/certificates/cisco-cybersecurity.pdf',
    link: 'https://www.credly.com/badges/1fb7d91d-4508-4ed7-a6d5-bbde888e23fe',
    color: 'green',
  },
]

function Certificates() {
  return (
    <section className="certificates-section" id="certificates">
      <div className="certificates-heading">
        <span>✦ LEARNING & ACHIEVEMENTS</span>
        <h2>Credentials from my journey.</h2>
        <p>
          Every skill has a story. Here are some milestones
          along my learning journey.
        </p>
      </div>

      <div className="certificates-grid">
        {certificates.map((certificate) => (
          <article
            className={`certificate-card ${certificate.color}`}
            key={certificate.number}
          >
            <div className="certificate-top">
              <span className="certificate-number">
                {certificate.number}
              </span>
              <span className="certificate-orbit">✦</span>
            </div>

            <span className="certificate-issuer">
              {certificate.issuer}
            </span>

            <h3>{certificate.title}</h3>
            <p>{certificate.description}</p>

            <div className="certificate-footer">
              {certificate.pending ? (
                <span className="certificate-pending">
                  ◷ {certificate.status}
                </span>
              ) : (
                <>
                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-link"
                  >
                    View Certificate ↗
                  </a>

                  {certificate.link && (
                    <a
                      href={certificate.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="certificate-verify"
                    >
                      Verify Badge ↗
                    </a>
                  )}
                </>
              )}
            </div>
          </article>
        ))}
      </div>

      <p className="certificates-note">
        ✧ Learning never really ends.
      </p>
    </section>
  )
}

export default Certificates
