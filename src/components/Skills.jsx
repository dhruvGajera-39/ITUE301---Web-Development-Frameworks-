function Skills({ skillList }) {
  return <section id="skills" className="content-section"><h2>My Skills</h2><ul className="skill-list">{skillList.map((skill) => <li key={skill}>{skill}</li>)}</ul></section>
}

export default Skills
