import React from 'react';
import '../App.css';
import {
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub
} from 'react-icons/fa';

export default function Contact() {
  return (
    <div className='Contact'>
      <h2>Contact Me</h2>
      <p>Feel free to reach out!!</p>

      <div className="contact-cards">

        <div className="contact-card">
          <span className="icon"><FaEnvelope /></span>
          <h3>Email</h3>
          <p>nilangaranasinghe@gmail.com</p>
        </div>

        <div className="contact-card">
          <span className="icon"><FaWhatsapp /></span>
          <h3>Phone</h3>
          <p>+94 78 802 2736</p>
        </div>

        <div className="contact-card">
          <span className="icon"><FaGithub /></span>
          <h3>GitHub</h3>
          <a href="https://github.com/Nilanga7" target="_blank">
            github.com/Nilanga7
          </a>
        </div>

        <div className="contact-card">
          <span className="icon"><FaMapMarkerAlt /></span>
          <h3>Location</h3>
          <p>Kurunegala, Sri Lanka</p>
        </div>

      </div>
    </div>
  );
}