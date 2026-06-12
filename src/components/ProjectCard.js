export default function ProjectCard({ title, description, technologies, image, githubLink }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <span><br /></span>
      <p font ="14px">{description}</p>
      <p><strong>Technologies:</strong> {technologies}</p>
      <img src={image} className="project-image" />
      <a href={githubLink} target="_blank" >
        View on GitHub
      </a>
    </div>
  );
}