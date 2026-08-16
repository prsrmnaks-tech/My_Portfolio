import React from 'react';
import './Banner.css';

function Banner() {
  return (
    <section className="banner" id="home">
      <div className="banner-content">
        <div className="text-content">
          <span className="section-label">Portfolio</span>
          <h1>G Parasuraman</h1>

          <p className="intro">
            Computer Science student and aspiring full stack Java developer.
          </p>
    
          <p className="desc">
            I enjoy creating web applications, learning new tools, and solving
            programming problems. I am always eager to take on practical
            challenges and grow as a developer.
          </p>

          <div className="details">
            <p><strong>College:</strong>Prince Dr K vasudenvan Engineering college</p>
            <p><strong>Department:</strong> Computer Science & Engineering</p>
            <p><strong>CGPA:</strong> 8.1 / 10</p>
            <p><strong>Goal:</strong> Full Stack Java Developer</p>
          </div>
        </div>

        <div className="image">
          <div className="profile-orbit">
            <img className="profile-photo" src="/parasu.png" alt="G Parasuraman profile" />
            <span className="tech-circle tech-circle-top">
              <img src="/images.png" alt="Java" />
            </span>
            <span className="tech-circle tech-circle-right">
              <img src="/images (2).png" alt="Python" />
            </span>
            <span className="tech-circle tech-circle-bottom">
              <img src="/images (4).png" alt="JavaScript" />
            </span>
            <span className="tech-circle tech-circle-left">
              <img src="/images (1).png" alt="React" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
