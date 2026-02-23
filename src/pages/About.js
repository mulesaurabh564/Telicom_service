import React from 'react';
import ImageSlider from '../components/ImageSlider';
import '../styles/About.css';

const About = () => {
  const missionVisionImages = [
    {
      id: 1,
      title: 'Our Mission',
      url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'Our Vision',
      url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop'
    }
  ];

  const teamMembers = [
    { name: 'John Smith', role: 'CEO & Founder' },
    { name: 'Sarah Johnson', role: 'CTO' },
    { name: 'Mike Davis', role: 'Head of Customer Service' },
    { name: 'Emily Brown', role: 'Operations Manager' }
  ];

  return (
    <main className="about">
      <section className="about-hero">
        <h1>About TeliCom Service</h1>
        <p>Leading the future of telecommunications</p>
      </section>

      <section className="company-info">
        <div className="container">
          <h2>Company Overview</h2>
          <p>TeliCom Service is a leading telecommunications and customer service provider with over a decade of experience in delivering innovative solutions to businesses worldwide. We are committed to providing reliable, secure, and scalable communication solutions that help businesses thrive.</p>
        </div>
      </section>

      <section className="mission-vision-section">
        <div className="container">
          <div className="mission-vision-container">
            <div className="mission-item">
              <img src={missionVisionImages[0].url} alt="Our Mission" className="mission-vision-image" />
              <div className="mission-content">
                <h3>Our Mission</h3>
                <p>To provide world-class telecommunications and customer service solutions that empower businesses to connect, communicate, and grow.</p>
                <ul className="mission-points">
                  <li>✓ Deliver exceptional service quality</li>
                  <li>✓ Innovate continuously</li>
                  <li>✓ Build lasting partnerships</li>
                </ul>
              </div>
            </div>

            <div className="vision-item">
              <img src={missionVisionImages[1].url} alt="Our Vision" className="mission-vision-image" />
              <div className="vision-content">
                <h3>Our Vision</h3>
                <p>To become the most trusted and innovative telecommunications provider globally, known for our commitment to excellence and customer success.</p>
                <ul className="vision-points">
                  <li>✓ Global presence</li>
                  <li>✓ Cutting-edge technology</li>
                  <li>✓ Customer-centric approach</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="team">
        <div className="container">
          <h2>Our Team</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-member">
                <div className="member-avatar"></div>
                <h4>{member.name}</h4>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="experience">
        <div className="container">
          <h2>Our Experience</h2>
          <div className="experience-items">
            <div className="experience-item">
              <h3>10+ Years</h3>
              <p>Industry Experience</p>
            </div>
            <div className="experience-item">
              <h3>10,000+</h3>
              <p>Satisfied Customers</p>
            </div>
            <div className="experience-item">
              <h3>50+</h3>
              <p>Countries Served</p>
            </div>
            <div className="experience-item">
              <h3>99.9%</h3>
              <p>Uptime Guarantee</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
