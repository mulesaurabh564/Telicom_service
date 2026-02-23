import React from 'react';
import ImageSlider from '../components/ImageSlider';
import '../styles/Services.css';

const Services = () => {
  const servicesSliderImages = [
    {
      id: 1,
      title: 'Professional Services',
      description: 'Expert consultation and implementation',
      url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop'
    },
    {
      id: 2,
      title: 'Quality Support',
      description: 'Dedicated customer support team',
      url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=600&fit=crop'
    }
  ];

  const serviceCategories = [
    {
      icon: '📞',
      title: 'Telecom Services',
      services: ['Voice Services', 'SMS Solutions', 'Call Center Solutions']
    },
    {
      icon: '💬',
      title: 'Digital Solutions',
      services: ['Chat Support', 'Email Management', 'Social Media Integration']
    },
    {
      icon: '⚙️',
      title: 'Technical Support',
      services: ['System Integration', 'API Development', 'Custom Solutions']
    }
  ];

  const benefits = [
    'Scalable Solutions',
    'Cost Effective',
    'Secure Platform',
    'Easy Integration',
    '24/7 Support',
    'Custom Features',
    'High Performance',
    'Reliable Infrastructure'
  ];

  return (
    <main className="services">
      <section className="services-hero">
        <h1>Our Services</h1>
        <p>Comprehensive solutions for your communication needs</p>
      </section>

      <section className="services-slider">
        <ImageSlider images={servicesSliderImages} />
      </section>

      <section className="services-list">
        <div className="container">
          <h2>Service Categories</h2>
          <div className="services-grid">
            {serviceCategories.map((category, index) => (
              <div key={index} className="service-category">
                <div className="service-icon">{category.icon}</div>
                <h3>{category.title}</h3>
                <ul>
                  {category.services.map((service, idx) => (
                    <li key={idx}>{service}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="benefits">
        <div className="container">
          <h2>Why Our Services?</h2>
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-item">
                <span className="checkmark">✓</span>
                <p>{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="service-description">
        <div className="container">
          <h2>About Our Services</h2>
          <p>TeliCom Service offers a comprehensive suite of telecommunications and customer service solutions designed to meet the unique needs of businesses of all sizes. Our services are built on cutting-edge technology and backed by a team of experienced professionals committed to your success.</p>
        </div>
      </section>
    </main>
  );
};

export default Services;
