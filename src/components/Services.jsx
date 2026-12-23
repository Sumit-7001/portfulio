import { LuBrainCircuit, LuCodeXml, LuDatabase, LuWrench, LuNetwork, LuUsers } from 'react-icons/lu'
import { Heading, Reveal } from './Shared'

const skills = [
  [LuBrainCircuit, 'Generative AI & ML', 'LangChain, LLM applications, prompt engineering and embeddings'],
  [LuCodeXml, 'Programming', 'Python, C and JavaScript'],
  [LuDatabase, 'Web & databases', 'React, Node.js, HTML, CSS, MongoDB and MySQL'],
  [LuWrench, 'Tools & platforms', 'Git, GitHub, VS Code and Jupyter Notebook'],
  [LuNetwork, 'CS fundamentals', 'Data structures, algorithms, object-oriented programming and operating systems'],
  [LuUsers, 'Teamwork', 'Problem solving, analytical thinking, collaboration and communication'],
]
const tools = [['Python', 90], ['LangChain', 85], ['JavaScript', 80], ['Git / GitHub', 80], ['React', 75], ['MongoDB', 70]]

export default function Services() {
  return (
    <section id="services" className="block tinted">
      <div className="wrap">
        <Heading label="Skills">My toolkit</Heading>
        <div className="skill-layout">
          <div className="skill-list">
            {skills.map(([Icon, name, description], index) =>
              <Reveal key={name} order={index % 3}>
                <Icon aria-hidden="true" />
                <h3>{name}</h3>
                <p>{description}</p>
              </Reveal>
            )}
          </div>
          <Reveal className="levels">
            <h3>Proficiency</h3>
            {tools.map(([tool, level], index) =>
              <div key={tool} style={{ '--order': index }}>
                <div className="level-title">{tool}<span>{level}%</span></div>
                <div className="track"><div style={{ width: level + '%' }} /></div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
