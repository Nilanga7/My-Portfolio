import React from 'react';
import ProjectCard from '../components/ProjectCard';



const projects = [
  {
    title: "ERP - Procurement Module",
    description: "The Procurement Module is part of a larger ERP system built collaboratively by multiple groups. It manages the full procurement lifecycle inside an organisation — from a department raising a purchase request through finance approval, supplier bidding, purchase order creation, and final goods receipt.",
    technologies: "Go, Vue",
    image: "/Project1.png",
    githubLink: "https://github.com/Nilanga7/Procurement_Module"
  },
  {
    title: "Student Event Management System",
    description: "The Student Event Management System is a full-stack web application that allows students to browse and register for university events, while administrators can create, manage, and track event registrations. Built with modern web technologies, the system emphasizes security, usability, and responsive design.",
    technologies: "PHP, JavaScript, CSS",
    image: "/Project2.png",
    githubLink: "https://github.com/Nilanga7/Student-Event-Management-System"
  },
  {
    title: "Gym Schedule Generator System",
    description: "The Gym Schedule Manager backend is built using a layered architecture pattern that separates concerns across Data Access Objects (DAO), Services, and Routes. This system generates customized workout plans tailored to individual fitness goals and experience levels.",
    technologies: "JavaScript, CSS, HTML",
    image: "/Project3.png",
    githubLink: "https://github.com/Nilanga7/Gym-Schedule-Generator"
  }
];

export default function Projects() {
  return (
    <div>
      <h2>My Projects</h2>
      <div className="projects">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </div>
  );
}