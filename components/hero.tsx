import {
  Compass,
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Mouse,
  Code2,
} from "lucide-react"

export default function Hero() {
  return (
    <section id="home">
      <div className="frame intro" id="hero">
        <div className="copy">
          <div className="availability">
            <i />
            Available for work
          </div>
          <h1>
            Prithvi
            <br />
            <span>Singh Tanwar</span>
          </h1>
          <h2>Full Stack Developer</h2>
          <p>
            I build web apps from interface to infrastructure, with React,
            Node.js and cloud services.
          </p>
          <div className="actions">
            <a href="#about">
              <Compass size={22} /> Start my journey
            </a>
          </div>
          <div className="resources">
            <a href="#projects">
              View projects <ArrowDownRight size={19} />
            </a>
            <a href="/Prithvi_Resume.pdf" download>
              Resume <Download size={17} />
            </a>
          </div>
          <Socials />
        </div>
      </div>
      <a className="scrollcue" href="#about">
        <Mouse size={19} /> Scroll to walk
      </a>
    </section>
  )
}

export function Socials() {
  return (
    <div className="socials">
      <a aria-label="GitHub" href="https://github.com/Keys-3">
        <Github />
      </a>
      <a
        aria-label="LinkedIn"
        href="https://www.linkedin.com/in/prithvi-singh-533a21293/"
      >
        <Linkedin />
      </a>
      <a aria-label="LeetCode" href="https://leetcode.com/u/Prithvi_singh3/">
        <Code2 />
      </a>
      <a aria-label="Email" href="mailto:prithvis3804@gmail.com">
        <Mail />
      </a>
    </div>
  )
}
