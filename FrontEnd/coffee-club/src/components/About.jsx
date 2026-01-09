import React from "react";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-content">

        <div className="about-image-wrapper">
          <img
            src="/images/5ce25e5a4bf75a377da2c428d6a41698.jpg"
            alt="about"
            className="about-image"
          />
        </div>

        <div className="about-details">
          <h2 className="section-title">About Us</h2>

          <p className="text">
            A coffee shop is a cozy place where people come to relax and enjoy
            freshly brewed coffee. It offers a warm and friendly atmosphere that
            makes customers feel comfortable and welcome. Along with different
            types of coffee, many coffee shops also serve snacks, pastries, and
            desserts. People often visit coffee shops to meet friends, work on
            their laptops, read books, or simply take a break from their busy
            routine. The pleasant aroma of coffee and the calm environment make
            a coffee shop a perfect place to unwind and refresh the mind.
          </p>

          <div className="social-link-list">
            <a href="#" className="social-link">
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a href="#" className="social-link">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="#" className="social-link">
              <i className="fa-brands fa-twitter"></i>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
