import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { photos, categories } from '../mockData';
import './Gallery.css';

const Gallery = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [filteredPhotos, setFilteredPhotos] = useState(photos);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredPhotos(photos);
    } else {
      setFilteredPhotos(photos.filter(photo => photo.category === selectedCategory));
    }
  }, [selectedCategory]);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setSearchParams(categoryId === 'all' ? {} : { category: categoryId });
  };

  const openModal = (photo) => {
    setSelectedPhoto(photo);
  };

  const closeModal = () => {
    setSelectedPhoto(null);
  };

  return (
    <div className="gallery">
      <div className="container">
        <h1>Photo Gallery</h1>

        {/* Category Filter */}
        <div className="filter-buttons">
          <button
            className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('all')}
          >
            All Photos
          </button>
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => handleCategoryChange(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="photo-grid">
          {filteredPhotos.map(photo => (
            <div
              key={photo.id}
              className="photo-item"
              onClick={() => openModal(photo)}
            >
              <img src={photo.url} alt={photo.title} />
              <div className="photo-overlay">
                <h3>{photo.title}</h3>
                <p>{photo.description}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredPhotos.length === 0 && (
          <div className="no-photos">
            <p>No photos found in this category.</p>
          </div>
        )}

        {/* Modal */}
        {selectedPhoto && (
          <div className="modal" onClick={closeModal}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <span className="close-btn" onClick={closeModal}>&times;</span>
              <img src={selectedPhoto.url} alt={selectedPhoto.title} className="modal-image" />
              <div className="modal-info">
                <h2>{selectedPhoto.title}</h2>
                <p>{selectedPhoto.description}</p>
                <span className="category-tag">
                  {categories.find(cat => cat.id === selectedPhoto.category)?.name}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
