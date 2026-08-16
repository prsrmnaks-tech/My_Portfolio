import React, { useState } from 'react';
import './Projects.css';

const projectsData = [
  {
    name: 'Medicine Inventory',
    repo: 'prsrmnaks-tech/Medicine_Inventory',
    description: 'Inventory management project for organizing medicine stock and records.',
    tags: ['Inventory', 'Management', 'Project'],
    category: 'Applications',
    url: 'https://github.com/prsrmnaks-tech/Medicine_Inventory'
  },
 
  {
    name: 'Attendance Dashboard',
    repo: 'prsrmnaks-tech/Attendance-Dashboard-',
    description: 'Dashboard-style project for attendance tracking and quick data overview.',
    tags: ['Dashboard', 'Attendance', 'UI'],
    category: 'Dashboards',
    url: 'https://github.com/prsrmnaks-tech/Attendance-Dashboard-'
  },
  {
    name: 'Employee Attendance Dashboard',
    repo: 'prsrmnaks-tech/Employee-Attendance-Dashboard-',
    description: 'Employee attendance dashboard concept with a simple management-focused layout.',
    tags: ['Employee', 'Dashboard', 'Tracking'],
    category: 'Dashboards',
    url: 'https://github.com/prsrmnaks-tech/Employee-Attendance-Dashboard-'
  },
  {
    name: 'College Website',
    repo: 'prsrmnaks-tech/College_-website',
    description: 'College website project built to practice page structure, styling, and navigation.',
    tags: ['HTML', 'CSS', 'Website'],
    category: 'Websites',
    url: 'https://github.com/prsrmnaks-tech/College_-website'
  },
  {
    name: 'Student Portfolio',
    repo: 'prsrmnaks-tech/Student-Portfolio',
    description: 'Personal portfolio repository for presenting profile, skills, projects, and contact details.',
    tags: ['Portfolio', 'React', 'Frontend'],
    category: 'Websites',
    url: 'https://github.com/prsrmnaks-tech/Student-Portfolio'
  },
  {
    name: 'Password Strength Checker',
    repo: 'prsrmnaks-tech/Password_Strength_Checker',
    description: 'Security-focused mini project that checks password strength and gives feedback.',
    tags: ['Security', 'Validation', 'Tool'],
    category: 'Mini Projects',
    url: 'https://github.com/prsrmnaks-tech/Password_Strength_Checker'
  },
  {
    name: 'ATM Machine Operation',
    repo: 'prsrmnaks-tech/ATM-Machine-Operation',
    description: 'Console-style project that models basic ATM operations and programming logic.',
    tags: ['Logic', 'Banking', 'Practice'],
    category: 'Mini Projects',
    url: 'https://github.com/prsrmnaks-tech/ATM-Machine-Operation'
  },
  {
    name: 'Number Guessing Game',
    repo: 'prsrmnaks-tech/Number_Guessing_Game',
    description: 'Beginner-friendly game project for practicing loops, conditions, and user interaction.',
    tags: ['Game', 'Logic', 'Python'],
    category: 'Mini Projects',
    url: 'https://github.com/prsrmnaks-tech/Number_Guessing_Game'
  },
  {
    name: 'Python Units',
    repo: 'prsrmnaks-tech/Unit-1_Python',
    description: 'Collection of Python unit practice repositories covering fundamentals and exercises.',
    tags: ['Python', 'Practice', 'Learning'],
    category: 'Learning',
    url: 'https://github.com/prsrmnaks-tech/Unit-1_Python'
  },
  {
    name: 'OOP Units',
    repo: 'prsrmnaks-tech/UNIT-5_OOPS',
    description: 'Object-oriented programming practice repositories covering core OOP concepts.',
    tags: ['OOP', 'Java', 'Practice'],
    category: 'Learning',
    url: 'https://github.com/prsrmnaks-tech/UNIT-5_OOPS'
  },
  {
    name: 'HTML Unit',
    repo: 'prsrmnaks-tech/UNIT-1_HTML',
    description: 'HTML learning repository used for practicing web page structure and basics.',
    tags: ['HTML', 'Frontend', 'Learning'],
    category: 'Learning',
    url: 'https://github.com/prsrmnaks-tech/UNIT-1_HTML'
  }
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', ...new Set(projectsData.map((project) => project.category))];

  const visibleProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter((project) => project.category === activeCategory);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-wrapper">
        <div className="projects-header">
          <span className="section-label">GitHub</span>
          <h2>Projects & Repositories</h2>
          <p>
            Selected repositories from my GitHub profile, grouped by applications,
            dashboards, websites, mini projects, and learning practice.
          </p>
        </div>

        <div className="project-filters" aria-label="Project filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={activeCategory === category ? 'active' : ''}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.repo}>
              <div className="project-topline">
                <span>{project.category}</span>
                <small>Public Repo</small>
              </div>

              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="project-actions">
                <a href={project.url} target="_blank" rel="noreferrer">
                  View Repository
                </a>
                <span>{project.repo}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
