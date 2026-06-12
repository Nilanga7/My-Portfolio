import React from 'react'
import '../App.css';

const skills = ['React.js', 'HTML/CSS', 'Java', 'Spring boot', 'Git/GitHub', 'SQL', 'Docker', 'Linux'];

export default function About() {
  return (
    <div className="about">
      <h2>About Me</h2>
      <p>
        I am a 3rd semester IT student studying at the Institute of Technology,
        University of Moratuwa. I am passionate about Web development, DevOps and backend development.
      </p>

      <h2>Education</h2>
      <p>National Diploma in Technology — University of Moratuwa (2026–Present)</p>

      <h2>Technical Skills</h2>
      <ul className='skill-list'>
        {skills.map((skill, index) => (
          <li className='skill' key={index}>{skill}</li>
        ))}
      </ul>

      <h2>Career Aspirations</h2>
      <p>
        I aim to secure a DevOps internship where I can apply
        my Linux knowledge in a professional environment.
      </p>
          
    </div>
  )
}
