import React from "react";
import "./App.css";
import { FaGithub, FaEnvelope } from "react-icons/fa";

export default function App() {
  const projects = [
    {
      title: "Construction Materials E-Commerce Website",
      desc: "Developed a Java-based online store using JSP/Servlet and SQL Server. Implemented core modules such as product management, shopping cart, and order system under MVC architecture.",
      tech: "Java, JSP, Servlet, SQL Server",
      link: "https://github.com/khanhdc2901/ecommerce-project",
    },
    {
      title: "Blog Platform Website",
      desc: "Created a Medium-like blog using ReactJS and Node.js. Built RESTful APIs for content management and integrated features like article publishing, commenting, and user authentication.",
      tech: "ReactJS, Node.js, RESTful API",
      link: "https://github.com/khanhdc2901/blog-platform",
    },
    {
      title: "IoT Environment Monitoring System",
      desc: "Built an IoT system with ESP32, Firebase, and sensors to monitor temperature, gas, and motion. Implemented real-time updates and automatic door control via web dashboard.",
      tech: "ESP32, Firebase, Sensors, IoT",
      link: "https://github.com/khanhdc2901/iot-system",
    },
  ];

  return (
    <div className="container">
      <header>
        <h1>Le Duy Khanh</h1>
        <p>Web Developer</p>
        <div className="links">
          <a href="mailto:khanhld.ce190235@gmail.com">
            <FaEnvelope /> Email
          </a>
          <a href="https://github.com/khanhdc2901" target="_blank">
            <FaGithub /> GitHub
          </a>
        </div>
      </header>

      <section className="about">
        <p>
          I am a third-year Information Technology student passionate about
          Full-Stack Development. My goal is to apply my skills in real-world
          projects and continuously improve my coding and problem-solving
          abilities.
        </p>
      </section>

      <section className="projects">
        {projects.map((p, i) => (
          <div key={i} className="card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <p>
              <strong>Tech Stack:</strong> {p.tech}
            </p>
            <a href={p.link} target="_blank" rel="noreferrer">
              View Project
            </a>
          </div>
        ))}
      </section>

      <footer>© {new Date().getFullYear()} Le Duy Khanh</footer>
    </div>
  );
}
