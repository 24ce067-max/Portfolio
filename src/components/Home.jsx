import About from './About';
import Skills from './Skills';

function Home() {
  const mySkills = ["React", "JavaScript", "CSS", "HTML"];
  return (
    <div>
      <About />
      <Skills skillList={mySkills} />
    </div>
  );
}
export default Home;