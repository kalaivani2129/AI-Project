import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <h2 className="section-title">Testimonials</h2>

      <Swiper
        modules={[Pagination, Navigation]}
        spaceBetween={25}
        loop={true}
        pagination={{ clickable: true, dynamicBullets: true }}
        navigation
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        <SwiperSlide className="testimonials">
          <img src="/images/user-1.jpg" alt="user" className="user-image" />
          <h3 className="name">Sarah Johnson</h3>
          <i className="feedback">
            "Loved the French roast. Perfectly balanced and rich."
          </i>
        </SwiperSlide>

        <SwiperSlide className="testimonials">
          <img src="/images/user-2.jpg" alt="user" className="user-image" />
          <h3 className="name">Michael Brown</h3>
          <i className="feedback">
            "Amazing aroma and taste!"
          </i>
        </SwiperSlide>

        <SwiperSlide className="testimonials">
          <img src="/images/user-3.jpg" alt="user" className="user-image" />
          <h3 className="name">Emily Davis</h3>
          <i className="feedback">
            "Best coffee I’ve had in years."
          </i>
        </SwiperSlide>

        <SwiperSlide className="testimonials">
          <img src="/images/user-4.jpg" alt="user" className="user-image" />
          <h3 className="name">John Smith</h3>
          <i className="feedback">
            "Smooth and rich flavor."
          </i>
        </SwiperSlide>

        <SwiperSlide className="testimonials">
          <img src="/images/user-5.jpg" alt="user" className="user-image" />
          <h3 className="name">Anna Lee</h3>
          <i className="feedback">
            "Absolutely loved it."
          </i>
        </SwiperSlide>
      </Swiper>
    </section>
  );
}

export default Testimonials;
