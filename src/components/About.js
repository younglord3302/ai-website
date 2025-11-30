import React from 'react';
import { aboutData } from '../mockData';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="container">
        {/* Hero Section */}
        <section className="about-hero">
          <div className="about-hero-content">
            <h1>About {aboutData.name}</h1>
            <p className="about-title">{aboutData.title}</p>
          </div>
          <div className="about-hero-image">
            <img
              src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400&h=500&fit=crop"
              alt={aboutData.name}
            />
          </div>
        </section>

        {/* Bio Section */}
        <section className="bio-section">
          <h2>My Story</h2>
          <p>{aboutData.bio}</p>
        </section>

        {/* Experience Section */}
        <section className="experience-section">
          <div className="experience-grid">
            <div className="experience-item">
              <h3>{aboutData.experience}</h3>
              <p>Years of Experience</p>
            </div>
            <div className="experience-item">
              <h3>{aboutData.specialties.length}</h3>
              <p>Specialties</p>
            </div>
            <div className="experience-item">
              <h3>{aboutData.awards.length}</h3>
              <p>Awards Won</p>
            </div>
          </div>
        </section>

        {/* Specialties Section */}
        <section className="specialties-section">
          <h2>My Specialties</h2>
          <div className="specialties-grid">
            {aboutData.specialties.map((specialty, index) => (
              <div key={index} className="specialty-card">
                <h3>{specialty}</h3>
                <p>Capturing life's most precious moments with creativity and passion.</p>
              </div>
            ))}
          </div>
        </section>

        {/* Awards Section */}
        <section className="awards-section">
          <h2>Achievements</h2>
          <div className="awards-grid">
            {aboutData.awards.map((award, index) => (
              <div key={index} className="award-item">
                <div className="award-icon">🏆</div>
                <h3>{award}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="about-cta">
          <h2>Ready to Work Together?</h2>
          <p>Let's create something beautiful together. Contact me to discuss your photography needs.</p>
          <a href="/contact" className="btn btn-primary">Get in Touch</a>
        </section>
      </div>
    </div>
  );
};

export default About;
