const projects = [
  { title: 'Portfolio Page', description: 'A personal page built using React components.' },
  { title: 'To-Do List', description: 'A simple layout for organizing daily tasks.' },
  { title: 'College Event', description: 'A responsive event information webpage.' },
]

function Projects() {
  return <section id="projects" className="content-section"><h2>Practice Projects</h2><div className="project-grid">{projects.map((project) => <article className="project-card" key={project.title}><h3>{project.title}</h3><p>{project.description}</p></article>)}</div></section>
}

export default Projects
