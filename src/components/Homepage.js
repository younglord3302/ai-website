import React from 'react';
import { Link } from 'react-router-dom';
import { photos, categories } from '../mockData';
import './Homepage.css';

const Homepage = () => {
  // Get featured photos from each category
  const featuredPhotos = categories.map(category => {
    const categoryPhotos = photos.filter(photo => photo.category === category.id);
    return categoryPhotos[0]; // Take first photo from each category
  }).filter(Boolean);

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Capturing Life's Beautiful Moments</h1>
          <p>Professional photography services for portraits, weddings, and landscapes</p>
          <div className="hero-buttons">
            <Link to="/gallery" className="btn btn-primary">View Gallery</Link>
            <Link to="/booking" className="btn btn-secondary">Book Now</Link>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=600&fit=crop"
            alt="Hero"
          />
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="featured-work">
        <div className="container">
          <h2>Featured Work</h2>
          <div className="featured-grid">
            {featuredPhotos.map(photo => (
              <div key={photo.id} className="featured-item">
                <img src={photo.url} alt={photo.title} />
                <div className="featured-overlay">
                  <h3>{photo.title}</h3>
                  <p>{photo.description}</p>
                  <Link to={`/gallery?category=${photo.category}`} className="btn btn-small">
                    View More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            {categories.map(category => (
              <div key={category.id} className="service-card">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <Link to={`/gallery?category=${category.id}`} className="btn btn-outline">
                  View Gallery
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Capture Your Moments?</h2>
          <p>Let's create something beautiful together</p>
          <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
        </div>
      </section>
    </div>
  );
};

export default Homepage;
