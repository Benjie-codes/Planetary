import React from 'react';
import '../App.css';

export default function VisualizeCard({ name, distance, image }) {
  return (
    <div className="visualize_container">
      <div className="planet_card">
        <img src={image} alt={name} className="planet_image" />
        <div className="planet_info">
          <h3 className="planet_name">{name}</h3>
          <p className="planet_distance">{distance}</p>
        </div>
      </div>
    </div>
  );
}
