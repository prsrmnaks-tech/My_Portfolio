import React from 'react';
import './Achievements.css';

function Achievements() {
  const achievements = [
    {
      value: '150+',
      title: 'LeetCode Problems',
      description: 'Solved coding problems focused on data structures, algorithms, and problem-solving practice.',
      tags: ['DSA', 'Algorithms', 'Problem Solving']
    },
    {
      value: '150+',
      title: 'HackerRank Problems',
      description: 'Completed programming challenges to strengthen logic building and core coding fundamentals.',
      tags: ['Coding', 'Practice', 'Fundamentals']
    },
    {
      value: 'Hackathon',
      title: 'Hackathon Participated',
      description: 'Participated in hackathon events and worked on practical solutions in a team environment.',
      tags: ['Teamwork', 'Innovation', 'Competition']
    }
  ];

  return (
    <section className="achievements-section" id="achievements">
      <div className="achievements-wrapper">
        <div className="achievements-header">
          <span className="section-label">Achievements</span>
          <h2>Coding Milestones</h2>
          <p>
            Highlights from my coding practice, competitive problem solving,
            and event participation.
          </p>
        </div>

        <div className="achievements-grid">
          {achievements.map((achievement) => (
            <article className="achievement-card" key={achievement.title}>
              <span className="achievement-value">{achievement.value}</span>
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>

              <div className="achievement-tags">
                {achievement.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
