function Projects() {
  const projectList = [
    { id: 1, title: "E-Commerce Site", desc: "Built with React and Tailwind" },
    { id: 2, title: "Weather App", desc: "Uses fetch API and JavaScript" },
    { id: 3, title: "Task Manager", desc: "A simple CRUD application" }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Projects</h2>
      {projectList.map((proj) => (
        <div key={proj.id} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
          <h3>{proj.title}</h3>
          <p>{proj.desc}</p>
        </div>
      ))}
    </div>
  );
}
export default Projects;
