import React from "react";

export default function Gallery() {
  return (
    <section className="gallery-section" id="gallery">
      <h2 className="section-title">Gallery</h2>

      <div className="section-content">
        <ul className="gallery-list">

          <li className="gallery-item">
            <img
              src="/images/gallery-1.jpg"
              alt="Gallery"
              className="gallery-image"
            />
          </li>

          <li className="gallery-item">
            <img
              src="/images/gallery-2.jpg"
              alt="Gallery"
              className="gallery-image"
            />
          </li>

          <li className="gallery-item">
            <img
              src="/images/gallery-3.jpg"
              alt="Gallery"
              className="gallery-image"
            />
          </li>

          <li className="gallery-item">
            <img
              src="/images/gallery-4.jpg"
              alt="Gallery"
              className="gallery-image"
            />
          </li>

          <li className="gallery-item">
            <img
              src="/images/gallery-5.jpg"
              alt="Gallery"
              className="gallery-image"
            />
          </li>

          <li className="gallery-item">
            <img
              src="/images/gallery-6.jpg"
              alt="Gallery"
              className="gallery-image"
            />
          </li>

        </ul>
      </div>
    </section>
  );
}
