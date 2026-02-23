import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../styles/ImageSlider.css';

const ImageSlider = ({ images = [] }) => {
  const defaultImages = [
    {
      id: 1,
      title: 'Professional Service',
      description: 'Best in class service delivery',
      url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop'
    },
    {
      id: 2,
      title: 'Customer Support',
      description: '24/7 Support Available',
      url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=600&fit=crop'
    }
  ];

  const sliderImages = images.length > 0 ? images : defaultImages;

  return (
    <div className="image-slider">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        className="swiper-container"
      >
        {sliderImages.map((image) => (
          <SwiperSlide key={image.id}>
            <div className="slide">
              <img src={image.url} alt={image.title} />
              <div className="slide-overlay">
                <h2>{image.title}</h2>
                <p>{image.description}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ImageSlider;
