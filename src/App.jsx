import { motion } from "framer-motion";

import {
  GitBranch,
  ExternalLink,
  ArrowDown,
  Code2,
  BrainCircuit,
  Box,
  Gamepad2,
  Mail,
  MapPin,
  GraduationCap,
} from "lucide-react";

import "./App.css";
import nandiniPhoto from "./assets/nandini.jpeg";

const socials = [
  {
    name: "GitHub",
    icon: GitBranch,
    link: "https://github.com/nandinimahto65",
  },
  {
    name: "LinkedIn",
    icon: ExternalLink,
    link: "https://www.linkedin.com/in/nandini-mahto-kahar/",
  },
  {
    name: "Instagram",
    icon: ExternalLink,
    link: "https://www.instagram.com/nan_aur_tumm",
  },
  {
    name: "Devfolio",
    icon: ExternalLink,
    link: "https://devfolio.co/@Nan03",
  },
];

const skills = [
  {
    icon: Code2,
    title: "Backend Development",
    text: "Node.js, Express, MongoDB, PostgreSQL and scalable APIs.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    text: "Python, intelligent systems and machine learning experiments.",
  },
  {
    icon: Box,
    title: "AR / VR",
    text: "Exploring immersive experiences with Unity and VFX.",
  },
  {
    icon: Gamepad2,
    title: "Game Development",
    text: "Building interactive worlds, mechanics and digital experiences.",
  },
];

const projects = [
  {
    number: "01",
    title: "ResQ AI",
    category: "AI • Disaster Management",
    text: "An intelligent disaster management platform with emergency response, smart ambulance tracking and blockchain verification.",
  },
  {
    number: "02",
    title: "Shield Phish",
    category: "AI • Cybersecurity",
    text: "A phishing detection system designed to identify suspicious links and protect users from malicious websites.",
  },
  {
    number: "03",
    title: "AXI-CHAIN",
    category: "Blockchain",
    text: "A blockchain-focused project exploring secure, transparent and decentralized digital systems.",
  },
  {
    number: "04",
    title: "Weather Kool",
    category: "Web Development",
    text: "A clean weather application built to deliver useful weather information through an intuitive interface.",
  },
];

function App() {
  return (
    <main>
      <div className="noise"></div>

      <nav className="navbar">
        <a href="#home" className="logo">
          N<span>.</span>
        </a>

        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="heroGlow glowOne"></div>
        <div className="heroGlow glowTwo"></div>

        <motion.div
          className="heroContent"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <p className="eyebrow">HELLO, I’M</p>

          <h1>
            NANDINI
            <br />
            <span>MAHTO KAHAR</span>
          </h1>

          <p className="heroText">
            Backend Developer · AI Explorer · AR/VR Enthusiast
            <br />
            building ideas where technology meets imagination.
          </p>

          <div className="heroButtons">
            <a href="#projects" className="primaryBtn">
              Explore my work
            </a>

            <a href="#about" className="textBtn">
              Meet Nandini <ArrowDown size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="photoArea"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="orbit orbitOne"></div>
          <div className="orbit orbitTwo"></div>
          <div className="photoGlow"></div>

          <motion.div
            className="photoFrame"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <img
              src={nandiniPhoto}
              alt="Nandini Mahto Kahar"
            />
          </motion.div>

          <div className="floatingTag tagOne">BACKEND</div>
          <div className="floatingTag tagTwo">AI / VR</div>
        </motion.div>

        <div className="scrollText">
          <span></span>
          SCROLL TO DISCOVER
        </div>
      </section>

      <section className="about section" id="about">
        <motion.div
          className="sectionNumber"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          01
        </motion.div>

        <motion.div
          className="aboutGrid"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <p className="sectionLabel">ABOUT ME</p>

            <h2>
              I build.
              <br />
              I explore.
              <br />
              <span>I create.</span>
            </h2>
          </div>

          <div className="aboutText">
            <p>
              I’m Nandini, a B.Tech Information Technology student who loves
              turning ambitious ideas into real digital experiences.
            </p>

            <p>
              My world moves between backend systems, artificial intelligence,
              blockchain, AR/VR, game development and tech communities. I’m
              curious about almost everything—and I like building things that
              actually mean something.
            </p>

            <div className="educationCard">
              <GraduationCap />

              <div>
                <small>CURRENTLY STUDYING</small>
                <h3>B.Tech in Information Technology</h3>
                <p>Asansol Engineering College</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="skills section" id="skills">
        <div className="sectionHeading">
          <div>
            <p className="sectionLabel">WHAT I DO</p>
            <h2>My playground.</h2>
          </div>

          <span className="sectionNumber">02</span>
        </div>

        <div className="skillsGrid">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.article
                className="skillCard"
                key={skill.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
              >
                <span>0{index + 1}</span>

                <Icon size={32} />

                <h3>{skill.title}</h3>

                <p>{skill.text}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="sectionHeading">
          <div>
            <p className="sectionLabel">SELECTED WORK</p>
            <h2>Things I’ve built.</h2>
          </div>

          <span className="sectionNumber">03</span>
        </div>

        <div className="projectList">
          {projects.map((project) => (
            <motion.article
              className="projectCard"
              key={project.title}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ x: 12 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <span className="projectNumber">
                {project.number}
              </span>

              <div className="projectInfo">
                <p>{project.category}</p>

                <h3>{project.title}</h3>

                <span>{project.text}</span>
              </div>

              <div className="projectArrow">↗</div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="contact section" id="contact">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="sectionLabel">LET’S CONNECT</p>

          <h2>
            Have an idea?
            <br />
            <span>Let’s build it.</span>
          </h2>

          <div className="contactDetails">
            <p>
              <MapPin size={18} />
              West Bengal, India
            </p>

            <a href="mailto:nandinikahar.udl@gmail.com">
              <Mail size={18} />
              nandinikahar.udl@gmail.com
            </a>
          </div>

          <div className="socials">
            {socials.map(({ name, icon: Icon, link }) => (
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                key={name}
                aria-label={name}
              >
                <Icon size={21} />
                <span>{name}</span>
              </a>
            ))}
          </div>
        </motion.div>

        <footer>
          <p>Designed & built by Nandini Mahto Kahar.</p>
          <p>© 2026</p>
        </footer>
      </section>
    </main>
  );
}

export default App;