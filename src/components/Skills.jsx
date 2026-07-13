function Skills({ skillList }) {
  return (
    <section style={{ padding: "20px", backgroundColor: "#f4f4f4" }}>
      <h2>My Skills</h2>
      <ul>
        {skillList.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}
export default Skills;