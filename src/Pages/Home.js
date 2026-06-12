import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

export default function Home() {
  return (
    <main className="home">
      <img src="/photo.jpeg"  className="photo" />
      <h1>Hi, I'm Nilanga Indusara Ranasinghe. </h1>
      <p className="tagline">
        Student at Institute of Technology, University of Moratuwa. | Aspiring DevOps Engineer.
      </p>
      <Link to="/projects" className="button">View My Projects</Link>
    </main>
  );
}