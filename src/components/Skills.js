import React from 'react';
import './Skills.css';

function Skills() {
  const skillsData = [
    {
      name: 'Java',
      url: '/images.png',
      level: 85,
      color: '#f89820',
      description: 'Core Java, OOP, Collections'
    },
    {
      name: 'Python',
      url: '/images (2).png',
      level: 80,
      color: '#3776ab',
      description: 'Python 3, Libraries, Automation'
    },
    {
      name: 'JavaScript',
      url: '/images (4).png',
      level: 75,
      color: '#f7df1e',
      description: 'ES6+, DOM Manipulation, APIs'
    },
    {
      name: 'HTML5',
      url: '/htmlim.jpg',
      level: 90,
      color: '#e34f26',
      description: 'Semantic HTML, Accessibility'
    },
    {
      name: 'CSS3',
      url: '/csss.png',
      level: 85,
      color: '#1572b6',
      description: 'Flexbox, Grid, Animations'
    },
    {
      name: 'React.js',
      url: '/images (1).png',
      level: 70,
      color: '#61dafb',
      description: 'Components, Hooks, Router'
    }
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="skills-wrapper">
        <span className="section-label">Skills</span>
        <h2 className="skills-heading">Technical Skills</h2>

        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <div
              key={index}
              className="skill-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img className="imgcard" src={skill.url} alt={`${skill.name} logo`} />
              <h3 className="sname">{skill.name}</h3>
              <p className="sdesc">{skill.description}</p>
              <div className="skill-progress" aria-label={`${skill.name} level ${skill.level}%`}>
                <span style={{ width: `${skill.level}%`, background: skill.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
