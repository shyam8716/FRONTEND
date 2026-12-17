import React from 'react'
import './Projects.css'
function Nexora() {
  return (
    <div className="project_links">
      <p>
        HTML, CSS & JavaScript Projects -
        <a href="https://shyam8716.github.io/FRONTEND/" target="_blank">
          Nexora
        </a>
      </p>
      <ul type="square">
        <li>Developed and deployed multiple web development projects using HTML, CSS, and JavaScript.</li>
        <li>Created responsive and interactive web pages covering different real-world scenarios.</li>
        <li>Organized projects into multiple learning stages, including only HTML, HTML + CSS, and HTML + CSS + JavaScript.</li>
        <li>Deployed all projects using GitHub Pages.</li>
      </ul>
      <p className="project_details">
        HTML, CSS, JavaScript
      </p>
    </div>
  );
}
function JobTracker() {
  return (
    <div className="project_links">
      <p>
        Job Application Tracker
        <a href="https://github.com/shyam8716/PYTHON_MINI_PROJECTS/tree/main/FONTEND/my-vite-app">
          Link
        </a>
      </p>
      <ul type="square">
        <li>Developed a full-stack application to track job applications and statuses.</li>
        <li>Designed the frontend using React.js, HTML, CSS, and Tailwind CSS.</li>
        <li>Implemented the backend using Django and Python.</li>
        <li>Used MySQL database for storing and retrieving records.</li>
      </ul>
      <p className="project_details">
        React, Django, Tailwind, MySQL
      </p>
    </div>
  );
}
const Hoobies=()=>{
  return(
  <div className="hoobies">
    <center><b>Hoobies</b></center>
    <ul type="circle">
    <li> Watching content on Instagram, YouTube, and Facebook</li>
    <li>Playing football and Tennis</li>
    <li>Listening to music</li>
    <li>Browsing technology-related content</li>
    <li>Coin collection</li>
  </ul>
  </div>
  )
}
const Footer=()=>{
  return(
    <footer class="footer">
      <i>Copyrights</i>
      <p>
        © 2026 R. Megha Shyam. All Rights Reserved.
      </p>
      <p>
        This website was designed and developed by R. Megha Shyam
        using HTML, CSS, JavaScript, and React.js.
      </p>
    </footer>
  )
  }
const Projects = () => {
  return (
    <div className="projects">
      <p>Projects/Open source</p>
      <div className="project_sources">
        <Nexora />
        <JobTracker />
        <Hoobies/>
        <Footer/>
      </div>
    </div>
  );
}

export default Projects;