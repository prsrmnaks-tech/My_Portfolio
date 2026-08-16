import React, { useMemo, useState } from 'react';
import './Certificates.css';

const certificatesData = [
  {
    title: 'Claude with Amazon Bedrock',
    issuer: 'Anthropic',
    tags: ['AI', 'Cloud', 'Bedrock'],
    file: 'certificate-5jr5w9j8ubz8-1773908632.pdf'
  },
  {
    title: 'AI Fluency for Students',
    issuer: 'Anthropic',
    tags: ['AI', 'Learning'],
    file: 'certificate-ahvwo728aacm-1773765421.pdf'
  },
  {
    title: 'AI Fluency for Educators',
    issuer: 'Anthropic',
    tags: ['AI', 'Education'],
    file: 'certificate-eb3b6owsggvx-1773764717.pdf'
  },
  {
    title: 'Introduction to Agent Skills',
    issuer: 'Anthropic',
    tags: ['AI Agents', 'Automation'],
    file: 'certificate-eo5wxwskipb7-1773765842.pdf'
  },
  {
    title: 'Claude with the Anthropic API',
    issuer: 'Anthropic',
    tags: ['AI', 'API'],
    file: 'certificate-f3cybo6pfh2b-1773763389.pdf'
  },
  {
    title: 'Introduction to Subagents',
    issuer: 'Anthropic',
    tags: ['AI Agents', 'Workflow'],
    file: 'certificate-h6h6ywmvexry-1774516265.pdf'
  },
  {
    title: 'Introduction to Claude Cowork',
    issuer: 'Anthropic',
    tags: ['AI', 'Productivity'],
    file: 'certificate-ihb55hdd4ury-1774502997.pdf'
  },
  {
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    tags: ['MCP', 'AI Tools'],
    file: 'certificate-ndn3jefvxt3c-1773764273.pdf'
  },
  {
    title: 'Claude with Google Vertex AI',
    issuer: 'Anthropic',
    tags: ['AI', 'Cloud', 'Vertex AI'],
    file: 'certificate-pmshkfajdfm8-1773927858.pdf'
  },
  {
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic',
    tags: ['AI', 'Foundations'],
    file: 'certificate-tjkpncdwvxjp-1773759982.pdf'
  },
  {
    title: 'AI Fluency for Nonprofits',
    issuer: 'Anthropic',
    tags: ['AI', 'Social Impact'],
    file: 'certificate-tozjnpix9d5v-1773766655.pdf'
  },
  {
    title: 'Teaching the AI Fluency Framework',
    issuer: 'Anthropic',
    tags: ['AI', 'Education'],
    file: 'certificate-ut9cbvim695o-1773825393.pdf'
  },
  {
    title: 'Model Context Protocol: Advanced Topics',
    issuer: 'Anthropic',
    tags: ['MCP', 'Advanced'],
    file: 'certificate-wx8qi8b6e8j9-1773905566.pdf'
  },
  {
    title: 'Claude 101',
    issuer: 'Anthropic',
    tags: ['AI', 'Claude'],
    file: 'certificate-xd2yxbf3wkjx-1773759037.pdf'
  },
  {
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    tags: ['AI Coding', 'Developer Tools'],
    file: 'certificate-xq4gr8r9b3nr-1773500655.pdf'
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    tags: ['HTML', 'CSS', 'Web Design'],
    file: 'freecodecamp.org_certification_parasu1212_responsive-web-design.pdf'
  },
  {
    title: 'Infosys Springboard Certificate',
    issuer: 'Infosys',
    tags: ['Programming', 'Learning'],
    file: 'infosys parasu.pdf'
  }
];

function Certificates() {
  const [activeIssuer, setActiveIssuer] = useState('All');

  const issuers = useMemo(() => (
    ['All', ...new Set(certificatesData.map((certificate) => certificate.issuer))]
  ), []);

  const visibleCertificates = activeIssuer === 'All'
    ? certificatesData
    : certificatesData.filter((certificate) => certificate.issuer === activeIssuer);

  return (
    <section className="certificates-section" id="certificates">
      <div className="certificates-wrapper">
        <div className="certificates-header">
          <span className="section-label">Certificates</span>
          <h2>Certifications</h2>
          <p>
            A collection of completed certificates across AI, programming,
            web design, cloud tools, and developer workflows.
          </p>
        </div>

        <div className="certificate-filters" aria-label="Certificate filters">
          {issuers.map((issuer) => (
            <button
              key={issuer}
              type="button"
              className={activeIssuer === issuer ? 'active' : ''}
              onClick={() => setActiveIssuer(issuer)}
            >
              {issuer}
            </button>
          ))}
        </div>

        <div className="certificates-grid">
          {visibleCertificates.map((certificate) => (
            <article className="certificate-card" key={certificate.file}>
              <div>
                <p className="certificate-issuer">{certificate.issuer}</p>
                <h3>{certificate.title}</h3>
              </div>

              <div className="certificate-tags">
                {certificate.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <a
                className="certificate-link"
                href={`/certificates/${certificate.file}`}
                target="_blank"
                rel="noreferrer"
              >
                View Certificate
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certificates;
