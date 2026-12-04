import React from "react";

function ImageCard({ image, title, description }) {
  return (
    <article className="image-card">
      <img src={image} alt={title} loading="lazy" />
      <div className="card-body">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

export default ImageCard;