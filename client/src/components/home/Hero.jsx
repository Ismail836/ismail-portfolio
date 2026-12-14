import { Link } from 'react-router-dom';
import SocialLinks from '@/components/home/SocialLinks';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <div className="hero-intro">
          <span className="eyebrow">Comsats University Islamabad</span>
          <h2 className="hero-title">Creating immersive web experiences, scalable Java systems, and gameplay logic that feels polished.</h2>
          <p className="hero-description">
            I’m Muhammad Ismail — a web developer, Java project engineer, and game developer. I build responsive web products, backend Java applications, and interactive game-ready systems with clean UI, strong performance, and product-first thinking.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">See Projects</a>
            <a href="#contact" className="button button-secondary">Contact Me</a>
            <Link to="/schedule" className="button button-secondary">Schedule</Link>
          </div>
        </div>
        <SocialLinks />
      </div>

      <div className="hero-sidebar">
        <div className="profile-card glass-card interactive-card">
          <div className="profile-card-tag">Profile</div>
          <div className="profile-frame">
            <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Muhammad Ismail" className="profile-image" onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
          <p className="profile-copy">Software Engineering undergraduate building clean web apps, Java backends, and interactive game systems.</p>
        </div>

        <div className="hero-card glass-card interactive-card">
          <div className="hero-card-header">
            <span>Skills</span>
            <strong>Unity · Blender · Java · Full-Stack Web</strong>
          </div>
          <div className="hero-card-body">
            <p>Experience in game systems, 3D asset workflows, Java applications, and polished web products that combine both client and server logic.</p>
            <div className="skill-grid">
              {['Unity', 'Blender', 'Java Dev', 'Frontend + Backend'].map((skill) => (
                <span key={skill} className="skill-pill">{skill}</span>
              ))}
            </div>
          </div>
          <div className="hero-card-meta">
            <span>Game & interactive design</span>
            <span>Web app architecture</span>
          </div>
        </div>
      </div>
    </section>
  );
}
