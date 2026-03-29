import React, { useState, useRef, useEffect } from 'react';
import './Team.css';

import nicanorImg from '../../assets/team/Nicanor-Garza-Zazueta-headshot.png';
import joseImg from '../../assets/team/Jose-Tirado-Headshot.jpeg';
import carlosImg from '../../assets/team/Carlos-Luna-Headshot.jpeg';

const teamMembers = [
  {
    name: 'Nicanor Garza-Zazueta',
    role: 'CEO & Co-founder',
    bio: 'An Industrial Distribution Engineering student at Texas A&M focused on building ventures that create measurable, lasting impact. Known for assembling high-performing teams and driving growth.',
    email: 'nicanor14gz@tamu.edu',
    image: nicanorImg,
    initials: 'NG'
  },
  {
    name: 'Jose Tirado',
    role: 'CTO & Co-founder',
    bio: 'An Industrial Engineering student at Texas A&M who enjoys solving problems and improving how systems operate. Driven by analytical thinking to create practical, measurable impact.',
    email: 'jmtirador@tamu.edu',
    image: joseImg,
    initials: 'JT'
  },
  {
    name: 'Carlos Luna Pena',
    role: 'CTO & Co-founder',
    bio: 'A junior Computer Science student spanning Python, LangChain, LaTeX resume generation, LinkedIn scraping, and automated outreach systems. Placed 2nd in the Accenture Case Competition.',
    email: 'carlunpen@tamu.edu',
    image: carlosImg,
    initials: 'CLP'
  }
];

const Team = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section id="about" className="team-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header text-center">
          <h2 className="title-lg">Meet The <span className="gradient-text">Team</span></h2>
          <p className="text-lead">The Aggies behind Finch, turning frustration into an intentional strategy.</p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div 
              className="team-card glass" 
              key={index}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(60px)',
                transition: `all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.2}s`
              }}
            >
              <div className="member-avatar">
                {member.image ? (
                  <img src={member.image} alt={`${member.name} headshot`} className="team-headshot" />
                ) : (
                  <div className="avatar-placeholder">{member.initials}</div>
                )}
              </div>
              <div className="member-info">
                <h3>{member.name}</h3>
                <div className="member-role">{member.role}</div>
                <p className="member-bio">{member.bio}</p>
                <a href={`mailto:${member.email}`} className="member-email">{member.email}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
