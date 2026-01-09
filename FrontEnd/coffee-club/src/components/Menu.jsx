import React from "react";

export default function Menu() {
  return (
    <section className="menu-section" id="menu">
      <h2 className="section-title">Our Menu</h2>

      <div className="section-content">
        <ul className="menu-list">

          <li className="menu-item">
            <img
              src="/images/hot-beverages.png"
              alt="Hot Beverages"
              className="menu-image"
            />
            <h3 className="name">Hot Beverages</h3>
            <p className="text">Wide range of steaming hot coffee.</p>
          </li>

          <li className="menu-item">
            <img
              src="/images/cold-beverages.png"
              alt="Cold Coffee"
              className="menu-image"
            />
            <h3 className="name">Cold Coffee</h3>
            <p className="text">Creamy and frothy cold coffee.</p>
          </li>

          <li className="menu-item">
            <img
              src="/images/desserts.png"
              alt="Desserts"
              className="menu-image"
            />
            <h3 className="name">Dessert</h3>
            <p className="text">Sweet treats to delight you.</p>
          </li>

          <li className="menu-item">
            <img
              src="/images/refreshment.png"
              alt="Refreshment"
              className="menu-image"
            />
            <h3 className="name">Refreshment</h3>
            <p className="text">Fruit and icy refreshing drinks.</p>
          </li>

          <li className="menu-item">
            <img
              src="/images/special-combo.png"
              alt="Burger"
              className="menu-image"
            />
            <h3 className="name">Burger</h3>
            <p className="text">Quick bites to satisfy hunger.</p>
          </li>

          <li className="menu-item">
            <img
              src="/images/burger-frenchfries.png"
              alt="Snacks"
              className="menu-image"
            />
            <h3 className="name">Snacks</h3>
            <p className="text">Crispy and tasty snacks.</p>
          </li>

        </ul>
      </div>
    </section>
  );
}
