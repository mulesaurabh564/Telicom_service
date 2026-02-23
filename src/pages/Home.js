import React from 'react';
import ImageSlider from '../components/ImageSlider';
import '../styles/Home.css';

const Home = () => {
  const sliderImages = [
    {
      id: 1,
      title: 'Customer Service Excellence',
      description: 'Delivering exceptional customer service solutions',
      url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop'
    },
    {
      id: 2,
      title: 'Advanced Telecommunications',
      description: 'Cutting-edge telecom technology',
      url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=600&fit=crop'
    },
    {
      id: 3,
      title: 'Trusted by Thousands',
      description: 'Serving businesses worldwide',
      url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop'
    },
    {
      id: 4,
      title: 'Global Reach',
      description: 'Connecting people across continents',
      url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=600&fit=crop'
    }
  ];

  const whyChooseUs = [
    { icon: '⚡', title: 'Fast Service', description: 'Quick response times' },
    { icon: '🔒', title: 'Secure', description: 'Enterprise-level security' },
    { icon: '💼', title: 'Professional', description: 'Expert team' },
    { icon: '🌍', title: 'Global', description: 'Worldwide coverage' },
    { icon: '24/7', title: 'Always Available', description: 'Round the clock support' },
    { icon: '💎', title: 'Premium Quality', description: 'Best in industry' }
  ];

  const stats = [
    { number: '10K+', label: 'Customers' },
    { number: '99.9%', label: 'Uptime' },
    { number: '50+', label: 'Countries' },
    { number: '24/7', label: 'Support' }
  ];

  return (
    <main className="home">
      <section className="hero-slider">
        <ImageSlider images={sliderImages} />
      </section>

      <section className="industries">
        <div className="container">
          <h2>Industries We Serve</h2>
          <div className="industries-grid">
            <div className="industry-card">
              <h3>Healthcare</h3>
              <p>Providing reliable communication solutions for healthcare providers</p>
            </div>
            <div className="industry-card">
              <h3>Finance</h3>
              <p>Secure and compliant telecom solutions for financial institutions</p>
            </div>
            <div className="industry-card">
              <h3>Retail</h3>
              <p>Seamless customer engagement solutions for retail businesses</p>
            </div>
            <div className="industry-card">
              <h3>Education</h3>
              <p>Communication tools for educational institutions and online learning</p>
            </div>
          </div>
        </div>
      </section>

      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose TeliCom Service?</h2>
          <div className="features-grid">
            {whyChooseUs.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="call-to-action">
        <div className="container">
          <h2>Ready to Transform Your Communication?</h2>
          <p>Get started with TeliCom Service today and experience the difference</p>
          <button className="cta-button">Get Started Now</button>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <h2>Our Impact</h2>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
