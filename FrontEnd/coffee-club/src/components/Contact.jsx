import React, { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();
      setResponse(data);

      // Clear form
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error("Error submitting contact:", err);
      setResponse({ error: "Something went wrong" });
    }
  };

  return (
    <section className="contact-section" id="contact">
      <h2 className="section-title">Contact Us</h2>

      <div className="section-content">

        {/* Contact Info */}
        <ul className="contact-info-list">
          <li className="contact-info">
            <i className="fa-solid fa-location-crosshairs"></i>
            <p>123 Nk Avenue, Chennai, India - 600021</p>
          </li>

          <li className="contact-info">
            <i className="fa-regular fa-envelope"></i>
            <p>info@Coffeewebsite.com</p>
          </li>

          <li className="contact-info">
            <i className="fa-solid fa-phone"></i>
            <p>(123) 456-78909</p>
          </li>

          <li className="contact-info">
            <i className="fa-regular fa-clock"></i>
            <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
          </li>

          <li className="contact-info">
            <i className="fa-regular fa-clock"></i>
            <p>Sunday: Closed</p>
          </li>

          <li className="contact-info">
            <i className="fa-solid fa-globe"></i>
            <p>www.coffeeshopweb.com</p>
          </li>
        </ul>

        {/* Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <textarea
            placeholder="Your Message"
            className="form-input"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>

          <button className="submit-button">Submit</button>
        </form>

        {/* Response */}
        {response && (
          <pre style={{ marginTop: "1rem", background: "#eee", padding: "1rem", borderRadius: "5px" }}>
            {JSON.stringify(response, null, 2)}
          </pre>
        )}
      </div>
    </section>
  );
}
